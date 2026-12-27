#!/bin/bash
# Uma solução possível. Tente resolver antes de abrir.
# Para testar: docker exec -i sentinela-endpoint bash < solucao.sh
set -eu

# 1 e 2. O arquivo antigo é lido antes do principal, e no sshd vale o primeiro valor.
rm -f /etc/ssh/sshd_config.d/10-migracao-2019.conf
cat > /etc/ssh/sshd_config.d/00-linha-de-base.conf <<'C'
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
AllowUsers marina
C
sshd -t

# 3. Quem saiu perde a conta, e não só a senha.
usermod --lock --expiredate 1 tecnico
rm -f /home/tecnico/.ssh/authorized_keys

# 4 e 5. Um comando, sem argumentos, em uma pasta que só o root altera.
echo 'backup-pedidos ALL=(root) NOPASSWD: /opt/backup/copiar.sh ""' > /etc/sudoers.d/backup
visudo -cq
chown -R root:root /opt/backup
chmod 755 /opt/backup /opt/backup/copiar.sh

# 6 a 10. O código é do root; a aplicação só grava nos dados e no registro.
chown -R root:pedidos /srv/pedidos
chmod 750 /srv/pedidos
chmod 640 /srv/pedidos/pedidos.py /srv/pedidos/config.ini
chown -R pedidos:pedidos /srv/pedidos/dados /var/log/pedidos
chmod 750 /srv/pedidos/dados /var/log/pedidos
chmod 640 /srv/pedidos/dados/pedidos.json /var/log/pedidos/acesso.log
sed -i 's/^usuario = root/usuario = pedidos/' /etc/servicos/pedidos.ini
rm -f /var/backups/shadow-antes-da-migracao

# 11 e 12. Medidas só na própria máquina; o serviço sem uso sai.
sed -i 's/--endereco 0.0.0.0/--endereco 127.0.0.1/' /etc/servicos/metricas.ini
sed -i 's/^ativo = sim/ativo = nao/' /etc/servicos/diagnostico.ini

# 13. A ferramenta continua, sem o privilégio.
chmod u-s /usr/local/bin/localizar

servico aplicar
servico reiniciar ssh
