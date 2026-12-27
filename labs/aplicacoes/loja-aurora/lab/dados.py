"""Banco em memória e sessões da Loja Aurora. Tudo é fictício. Não precisa ser alterado."""
import sqlite3

SESSOES = {
    "ana-demo": {"id": 1, "nome": "Ana", "papel": "cliente"},
    "bruno-demo": {"id": 2, "nome": "Bruno", "papel": "cliente"},
    "carla-demo": {"id": 3, "nome": "Carla", "papel": "atendente"},
    "vitor-demo": {"id": 4, "nome": "Vitor", "papel": "vendedor"},
}


def criar_banco():
    banco = sqlite3.connect(":memory:", check_same_thread=False, isolation_level=None)
    banco.row_factory = sqlite3.Row
    banco.executescript("""
        CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome TEXT, email TEXT);
        CREATE TABLE produtos (id INTEGER PRIMARY KEY, nome TEXT, preco INTEGER, ativo INTEGER, foto BLOB);
        CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente INTEGER, itens TEXT, endereco TEXT, situacao TEXT);
        INSERT INTO clientes VALUES
          (1, 'Ana', 'ana@cliente.example'), (2, 'Bruno', 'bruno@cliente.example');
        INSERT INTO produtos VALUES
          (1, 'Caneca azul', 3900, 1, NULL),
          (2, 'Copo d''água', 2500, 1, NULL),
          (3, 'Prato fundo', 5200, 1, NULL),
          (4, 'Lançamento secreto', 9900, 0, NULL),
          (5, 'Abajur', 12000, 1, NULL);
        INSERT INTO pedidos VALUES
          (101, 1, '1x Caneca azul', 'Rua das Flores, 10', 'pago'),
          (102, 1, '2x Prato fundo', 'Rua das Flores, 10', 'enviado'),
          (103, 1, '1x Abajur', 'Rua das Flores, 10', 'pago'),
          (201, 2, '1x Copo d''água', 'Avenida do Porto, 77', 'pago'),
          (202, 2, '3x Caneca azul', 'Avenida do Porto, 77', 'pago');
    """)
    return banco
