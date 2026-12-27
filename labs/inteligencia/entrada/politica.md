# Regra da casa: indicadores na Cooperativa Ipê

Hoje é **20/12/2026**.

1. Um indicador só vira detecção se apontar para algo que o adversário controla e que a operação normal não usa.
2. Todo indicador em uso tem data de validade. Conte a partir da **última vez em que foi visto** (objeto `sighting` do pacote):

| Tipo | Validade máxima depois do último avistamento |
| --- | --- |
| Endereço IP | 30 dias |
| URL | 30 dias |
| Domínio | 90 dias |
| Hash de arquivo | 365 dias |

3. Se a fonte informou uma validade menor (`valid_until`), vale a menor.
4. Todo descarte tem motivo:

| Motivo | Use quando |
| --- | --- |
| `vencido` | A validade acabou, ou o último avistamento é antigo demais para a tabela acima |
| `revogado` | A própria fonte retirou o indicador |
| `compartilhado` | O endereço ou a faixa atende muita gente que não tem relação com o ataque |
| `legitimo` | O serviço ou o programa é conhecido e usado na operação normal |
| `interno` | O valor pertence a uma rede privada e não identifica o adversário |
