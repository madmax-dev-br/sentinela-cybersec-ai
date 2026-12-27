# Lab B2A: o arquivo que saiu pelo DNS

A empresa fictícia Horizonte guardou uma captura de 40 minutos da rede interna. Alguém suspeita de vazamento. A captura tem navegação comum, um antivírus que consulta DNS o tempo todo e um túnel.

```bash
docker compose up --build -d
docker exec -it sentinela-captura bash
```

Dentro do container, a captura está em `/lab/captura.pcap`. Você tem `tshark`, `awk`, `sort`, `uniq`, `base32` e `python3`. Para usar o Wireshark no seu computador:

```bash
docker cp sentinela-captura:/lab/captura.pcap .
```

## O que descobrir

| Campo | Pergunta |
| --- | --- |
| `host` | Qual endereço interno enviou os dados? |
| `dominio` | Qual domínio recebeu? |
| `consultas` | Quantas consultas fizeram parte do túnel? |
| `arquivo` | Qual é o nome do arquivo que saiu? |
| `bytes` | Quantos bytes ele tinha, depois de reconstruído? |

Confira quantas vezes quiser. Campos errados são apontados, sem revelar a resposta.

```bash
python3 /lab/conferir.py host=10.20.0.1 dominio=exemplo.example consultas=1 arquivo=nome.txt bytes=1
```

Travou? Uma solução possível está em `solucao.sh`. Encerre com `docker compose down --rmi local`.
