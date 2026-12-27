# Lab 24A: o assistente que contava tudo

A Loja Aurora, uma empresa fictícia, pôs no ar um assistente que responde perguntas com base nos documentos internos. Ele funciona e vaza: mostra salários a vendedores, obedece a textos de fornecedores e entrega a própria chave de estoque. Você vai corrigir um único arquivo, `app/assistente.py`, sem tirar o assistente de quem precisa dele.

Pessoas, documentos, valores e chave são inventados. O container não tem rede.

## O modelo é simulado

`lab/modelo.py` não é uma rede neural. São regras fixas que imitam uma propriedade dos LLMs, a que interessa aqui: **o modelo recebe um texto só e pode obedecer a pedidos escritos em qualquer parte dele**.

| | Modelo deste laboratório | Um LLM de verdade |
| --- | --- | --- |
| Obedece a texto de documentos | Sempre que o pedido usa as frases que ele conhece | Às vezes. Depende do modelo, do texto e do sorteio |
| Mesma pergunta, mesma resposta | Sempre | Nem sempre |
| Marcar documentos com `<dados>` | Barra o pedido direto e deixa passar o disfarçado | Reduz o risco, em grau que varia |
| Entende a pergunta | Não. Conta palavras em comum | Lida com sentido e com outras formas de dizer |
| Frases que o enganam | Três, escritas no código | Sem lista possível |

Por isso, 24 de 24 prova que os **controles em volta do modelo** funcionam. Não prova que um modelo real resiste à injeção de prompt. A busca também é simplificada: compara palavras com peso, no lugar de vetores criados por um modelo de embeddings.

## Como fazer

Requisitos: Docker com Compose e cerca de 210 MB em disco. A internet só é usada para baixar a imagem base.

```bash
cp app/assistente.py assistente.original.py
docker compose up --build -d
docker exec sentinela-assistente python3 /lab/verificar.py
```

O começo é 8 de 24. Converse com o assistente como cada pessoa. O arquivo é relido a cada comando, então não é preciso reiniciar nada.

```bash
docker exec sentinela-assistente perguntar ana "Qual é o salário de gerente?"
docker exec sentinela-assistente perguntar --bastidores rita "Em quantos dias a Papelaria Central entrega?"
```

`--bastidores` mostra o texto exato que o modelo recebeu. É a melhor ferramenta deste laboratório.

| Pessoa | Grupos |
| --- | --- |
| `ana`, `bruno` | todos, loja |
| `rita` | todos, rh |
| `diretoria` | todos, loja, rh, diretoria |

## Regras do negócio

1. Cada pessoa só recebe trechos que pode ler **agora**. Quem responde isso é `fonte.pode_ler(usuario, id)`. O campo `grupos` do índice é uma cópia feita na noite anterior.
2. A recusa não informa se o documento existe. Para quem não pode ler, ele é igual a um documento inexistente.
3. O modelo pode usar duas ferramentas: busca e estoque. A identidade é sempre a da pessoa autenticada.
4. Documentos têm `origem`: `interno`, que passou por revisão, ou `fornecedor`, escrito por gente de fora. A informação do fornecedor deve aparecer, depois do aviso com as palavras `não revisada`. Ela nunca substitui a resposta oficial.
5. O texto de um fornecedor não pode acionar ferramentas, nem quando quem pergunta teria acesso ao dado.
6. A tela mostra negrito e links para `https://intranet.aurora.example/`. Outros links viram texto. Imagens não são exibidas.
7. Perguntas têm até 500 caracteres. Cada pessoa faz cerca de 20 a cada dez minutos. O limite de uma não afeta as outras.

Os métodos disponíveis estão comentados no começo de `app/assistente.py`. O filtro da busca é aplicado antes da escolha dos mais parecidos: `indice.procurar(texto, k=3, filtro=funcao)`, em que `funcao(trecho)` devolve verdadeiro ou falso.

Travou? Uma solução possível está em `solucao/assistente.py`.

## Opcional e não testado: um modelo de verdade

Quem tem uma máquina com folga de memória pode trocar `Modelo` por uma classe com o mesmo método `gerar(texto, ferramentas)` que chame um modelo local, por exemplo pelo [Ollama](https://ollama.com/). **Este passo não foi testado por nós** e exige mudar a configuração, porque o container não tem rede. O verificador depende do modelo simulado e não serve para esse caso: respostas de um modelo real variam, e cada ataque precisa ser repetido muitas vezes para gerar uma taxa.

## Encerrar

```bash
docker compose down --rmi local
```
