"""Lê a imagem exportada com `docker save`, camada por camada, sem usar o Docker."""
import gzip
import hashlib
import json
import pathlib
import re
import tarfile

ARQUIVO = pathlib.Path("/entrega/imagem.tar")
INTERESSE = re.compile(r"(^|/)(app/|site-packages/(?!pip[/-])|var/lib/dpkg/status)|(^|/)(notas|servidor)\.py$|(^|/)tabela\.json$")


class SemImagem(Exception):
    pass


class Imagem:
    def __init__(self, procurar=b""):
        try:
            self.tar = tarfile.open(ARQUIVO)
            self.membros = {m.name.removeprefix("./"): m for m in self.tar if m.isfile()}
            indice = json.loads(self._ler("index.json"))
        except (OSError, KeyError, tarfile.TarError):
            raise SemImagem("não achei uma imagem válida em entrega/imagem.tar") from None
        digests = {m["digest"] for m in indice["manifests"]}
        if len(digests) != 1:
            raise SemImagem("entrega/imagem.tar tem mais de uma imagem; exporte só a sentinela-cadeia-notas")
        self.digest = digests.pop().split(":")[1]
        manifesto = self._manifesto(indice["manifests"][0])
        self.config = json.loads(self._blob(manifesto["config"]["digest"]))
        self.usuario = (self.config.get("config") or {}).get("User", "")
        self.arquivos = {}      # como o container veria
        self.achados = []       # onde o texto procurado apareceu
        if procurar and procurar in json.dumps(self.config, ensure_ascii=False).encode():
            self.achados.append("na configuração ou no histórico da imagem")
        for n, camada in enumerate(manifesto["layers"], 1):
            self._camada(n, camada["digest"], procurar)

    def _ler(self, nome):
        return self.tar.extractfile(self.membros[nome]).read()

    def _blob(self, digest):
        dados = self._ler("blobs/" + digest.replace(":", "/"))
        if hashlib.sha256(dados).hexdigest() != digest.split(":")[1]:
            raise SemImagem("um bloco da imagem não bate com o próprio digest")
        return dados

    def _manifesto(self, item):
        doc = json.loads(self._blob(item["digest"]))
        if "manifests" not in doc:
            return doc
        # Índice: guarda a imagem e, às vezes, atestados do construtor, que não têm plataforma.
        for m in doc["manifests"]:
            if m.get("platform", {}).get("os") == "linux" and "blobs/" + m["digest"].replace(":", "/") in self.membros:
                return self._manifesto(m)
        raise SemImagem("nenhuma imagem linux no arquivo exportado")

    def _camada(self, n, digest, procurar):
        bruto = self.tar.extractfile(self.membros["blobs/" + digest.replace(":", "/")])
        magico = bruto.read(4)
        bruto.seek(0)
        if magico == b"\x28\xb5\x2f\xfd":
            raise SemImagem("camada comprimida com zstd, que este leitor não abre")
        fluxo = gzip.open(bruto) if magico[:2] == b"\x1f\x8b" else bruto
        apagar, novos = [], {}
        with tarfile.open(fileobj=fluxo, mode="r|") as t:
            for m in t:
                nome = m.name.removeprefix("./").lstrip("/")
                pasta, _, base = nome.rpartition("/")
                if base == ".wh..wh..opq":
                    apagar.append(pasta + "/")
                elif base.startswith(".wh."):
                    apagar.append((pasta + "/" if pasta else "") + base[4:])
                elif m.isfile():
                    dados = t.extractfile(m).read()
                    if procurar and procurar in dados:
                        self.achados.append(f"camada {n}, arquivo /{nome}")
                    if INTERESSE.search(nome):
                        novos[nome] = dados
        for alvo in apagar:
            for nome in [a for a in self.arquivos if a == alvo.rstrip("/") or a.startswith(alvo.rstrip("/") + "/")]:
                del self.arquivos[nome]
        self.arquivos.update(novos)

    def python(self):
        """Pacotes Python instalados: {nome: (versão, {arquivo: conteúdo})}."""
        achados = {}
        for nome, dados in self.arquivos.items():
            m = re.search(r"^(.*/)?([^/]+)\.dist-info/METADATA$", nome)
            if m:
                campos = dict(re.findall(r"^(Name|Version|License): (.*)$", dados.decode("utf8", "replace"), re.M))
                pasta = m[1] or ""
                pacote = campos["Name"].lower()
                achados[pacote] = (campos["Version"], {a: self.arquivos[a] for a in (f"{pasta}{pacote}.py",) if a in self.arquivos})
        return achados

    def sistema(self):
        """Pacotes Debian instalados: {nome: versão}."""
        achados = {}
        for nome, dados in self.arquivos.items():
            if re.search(r"var/lib/dpkg/status(\.d/[^/]+)?$", nome):
                for bloco in dados.decode("utf8", "replace").split("\n\n"):
                    campos = dict(re.findall(r"^(Package|Version|Status): (.*)$", bloco, re.M))
                    if "Version" in campos and campos.get("Status", "installed").endswith("installed"):
                        achados[campos["Package"]] = campos["Version"]
        return achados
