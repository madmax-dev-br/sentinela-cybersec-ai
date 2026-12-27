#!/bin/bash
# Monta o servidor fictício, com anos de atalhos acumulados.
set -eu
for u in marina tecnico backup-pedidos pedidos coletor; do useradd -m -s /bin/bash "$u"; done
printf '%s\n' 'root:troca-ja-2019' 'marina:laboratorio-ficticio' 'tecnico:tecnico123' 'backup-pedidos:backup' | chpasswd
usermod -aG sudo marina

# SSH: o arquivo principal parece certo; um arquivo antigo decide antes dele.
sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin no/; s/^#\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
cat > /etc/ssh/sshd_config.d/10-migracao-2019.conf <<'C'
# Temporário, só até o fim da migração (março de 2019)
PermitRootLogin yes
PasswordAuthentication yes
C

# sudo e backup
cat > /etc/sudoers.d/backup <<'C'
# O backup roda sozinho, de madrugada, com: sudo -n /opt/backup/copiar.sh
backup-pedidos ALL=(ALL) NOPASSWD: ALL
C
chmod 440 /etc/sudoers.d/backup
install -d -m 777 /opt/backup
cat > /opt/backup/copiar.sh <<'C'
#!/bin/bash
set -eu
umask 077
tar -czf /var/backups/pedidos.tar.gz -C /srv/pedidos config.ini dados
echo "copia concluida"
C
chmod 777 /opt/backup/copiar.sh
cp /etc/shadow /var/backups/shadow-antes-da-migracao
chmod 644 /var/backups/shadow-antes-da-migracao

# Aplicação de pedidos
mkdir -p /srv/pedidos/dados /var/log/pedidos /opt/metricas /opt/diagnostico
cp /lab/app/pedidos.py /srv/pedidos/
cp /lab/app/metricas.py /opt/metricas/
cp /lab/app/diagnostico.py /opt/diagnostico/
printf '[banco]\nusuario = pedidos\nsenha = ficticia-Nao-Reutilize\n' > /srv/pedidos/config.ini
printf '{"1024": {"cliente": "Cliente Exemplo", "total": 189.9}}\n' > /srv/pedidos/dados/pedidos.json
touch /var/log/pedidos/acesso.log
chmod -R 777 /srv/pedidos /var/log/pedidos

# Programas com privilégio que vêm da distribuição, para comparar depois
find / -xdev -type f -perm /6000 | sort > /lab/privilegio-original.txt

# Ferramenta que alguém deixou "para facilitar"
install -m 4755 /usr/bin/find /usr/local/bin/localizar

mkdir -p /etc/servicos
serv() { printf '; %s\n[servico]\nativo = sim\nusuario = %s\ncomando = %s\n' "$2" "$3" "$4" > "/etc/servicos/$1.ini"; }
serv ssh 'Administração remota' root '/usr/sbin/sshd -D -e'
serv pedidos 'Pedidos da loja. Os clientes acessam pela porta 8080, de outras máquinas' root '/usr/bin/python3 /srv/pedidos/pedidos.py'
serv metricas 'Medidas de uso, lidas só pelo coletor instalado nesta máquina. Opção: --endereco' coletor '/usr/bin/python3 /opt/metricas/metricas.py --endereco 0.0.0.0'
serv diagnostico 'Usado na migração de 2019. Ninguém usa desde então' root '/usr/bin/python3 /opt/diagnostico/diagnostico.py'
