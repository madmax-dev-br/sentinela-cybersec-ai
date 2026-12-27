# Lab 13A: seis achados, quantos são verdade?

A varredura da Rede Ipê, uma empresa fictícia, entregou seis achados. A ferramenta trabalhou de fora e quase sempre olhou só o número da versão. Seu trabalho é validar cada achado à mão, com o menor teste que resolva a dúvida, e descobrir o que ela não viu.

Um único container, sem rede, faz o papel de quatro servidores:

| Nome | Porta | Serviço fictício |
| --- | --- | --- |
| `portal` | 8080 | MiniPortal, web |
| `arquivos` | 8081 | DocShare, web |
| `chaves` | 6390 | Chaveiro, comandos de texto |
| `relogio` | 8123 | Relogio, web |

Requisitos: Docker e cerca de 225 MB em disco.

## Como fazer

```bash
docker compose up --build -d --wait
docker exec -it -u aluno sentinela-achados bash
cat /lab/relatorio.txt
```

Dentro do container você pode agir como a rede (`curl`, `nc`) e como um administrador que entrou na máquina (`dpkg -l`, `ss`, os arquivos em `/etc` e o histórico de cada pacote em `/usr/share/doc/<pacote>/changelog.Debian.gz`, lido com `zcat`).

Dois detalhes: o `curl` arruma caminhos com `..` antes de enviar, a menos que você use `--path-as-is`. E o `chaves` entende o comando `AJUDA`.

## Como responder

Edite `respostas/respostas.txt`, no seu computador, com uma linha por achado:

| Classe | Quando usar | Evidência que vale |
| --- | --- | --- |
| `verdadeiro` | A falha existe e pode ser usada agora | O código `PROVA-...` que o próprio serviço entrega |
| `falso` | A falha não existe aqui | A versão completa do pacote que **trouxe** a correção, ou o código `PAGINA-...` da resposta que enganou a ferramenta |
| `mitigado` | O programa tem a falha, mas algo impede o uso | O número da mudança aprovada, `MUD-...` |

Na linha `EXTRA`, escreva a porta de um serviço que a varredura não encontrou. Depois confira, quantas vezes quiser:

```bash
docker exec -u aluno sentinela-achados python3 /lab/conferir.py
```

Os códigos são sorteados cada vez que o container liga. Se você reiniciar o laboratório, colete as evidências de novo.

Travou? Uma solução possível está em `solucao.sh`. Encerre com `docker compose down --rmi local`.

As falhas são simuladas e limitadas: o servidor de arquivos só entrega, fora da pasta pública, o arquivo de prova. Use esses testes apenas em sistemas seus ou com autorização por escrito.
