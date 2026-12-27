# Lab B3A: o analisador pronto

Faça primeiro o laboratório no site, na aula B3.2. Este é o programa completo, com as respostas.

```bash
python3 analisador.py auth-log.txt relatorio.json; echo "saída: $?"
```

O log é fictício e tem 145 linhas de dois servidores, um deles em UTC. O resultado esperado são 101 eventos de login, 5 alertas e saída 3. Troque uma linha por vez pelas alternativas do laboratório e compare o relatório.

Para usar em um log seu, confira antes o formato da data. O programa espera a data completa com fuso, como `2026-12-10T02:10:00-03:00`. Sistemas antigos gravam `Dec 10 02:10:00`, sem ano nem fuso.
