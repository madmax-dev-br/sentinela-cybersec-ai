"""Eventos fictícios de criação de processo, no formato de campos do Sigma.

`treino()` é o conjunto que você pode ver. `prova()` tem as mesmas técnicas com outros
nomes, pastas e pais: abrir este arquivo antes de resolver estraga o exercício.
Nada aqui é executado. São só textos.
"""
import random

SYS = "C:\\Windows\\System32\\"
PS = SYS + "WindowsPowerShell\\v1.0\\powershell.exe"
OFFICE = "C:\\Program Files\\Microsoft Office\\root\\Office16\\"
ESTACOES = [f"EST-{n:02d}" for n in range(1, 31)]
PESSOAS = ["ana", "beto", "caio", "dora", "elis", "fabio", "gil", "helena"]


def ev(r, imagem, linha, pai, usuario=None, maquina=None, ataque=None):
    return {
        "UtcTime": f"2026-12-{r.randrange(1, 15):02d} {r.randrange(24):02d}:{r.randrange(60):02d}:{r.randrange(60):02d}",
        "ComputerName": maquina or r.choice(ESTACOES),
        "User": usuario or "HORIZONTE\\" + r.choice(PESSOAS),
        "Image": imagem,
        "CommandLine": linha,
        "ParentImage": pai,
        "_ataque": ataque,
    }


def rotina(r, vezes):
    """O dia a dia da empresa, inclusive o que se parece com ataque."""
    p = lambda: r.choice(PESSOAS)
    sistema = "NT AUTHORITY\\SYSTEM"
    modelos = [
        # Navegação e escritório
        (12, lambda: ev(r, OFFICE + "WINWORD.EXE", f'"{OFFICE}WINWORD.EXE" /n "C:\\Users\\{p()}\\Documents\\ata.docx"', "C:\\Windows\\explorer.exe")),
        (12, lambda: ev(r, OFFICE + "EXCEL.EXE", f'"{OFFICE}EXCEL.EXE" "C:\\Users\\{p()}\\Documents\\caixa.xlsx"', "C:\\Windows\\explorer.exe")),
        (6, lambda: ev(r, "C:\\Windows\\splwow64.exe", "C:\\Windows\\splwow64.exe 8192", OFFICE + r.choice(["WINWORD.EXE", "EXCEL.EXE"]))),
        # Macro aprovada do financeiro: Excel chama um exportador instalado
        (9, lambda: ev(r, SYS + "cmd.exe", 'cmd.exe /c "C:\\Program Files\\ContaFacil\\exporta.cmd" ' + r.choice(["diario", "mensal"]), OFFICE + "EXCEL.EXE")),
        # Interpretadores usados pela TI e por pessoas
        (14, lambda: ev(r, SYS + "cmd.exe", "cmd.exe /c gpupdate /target:user", "C:\\Windows\\explorer.exe")),
        (14, lambda: ev(r, PS, f"powershell.exe -ExecutionPolicy RemoteSigned -File C:\\TI\\inventario.ps1 -Lote {r.randrange(99)}", "C:\\Program Files\\InventarioTI\\agente.exe", sistema)),
        (5, lambda: ev(r, PS, "powershell.exe", "C:\\Windows\\explorer.exe")),
        # Tarefas agendadas legítimas
        (8, lambda: ev(r, SYS + "schtasks.exe", 'schtasks.exe /create /tn "InventarioTI" /sc daily /ru SYSTEM /tr "C:\\Program Files\\InventarioTI\\coleta.exe" /f', "C:\\Program Files\\InventarioTI\\agente.exe", sistema)),
        (9, lambda: (lambda u: ev(r, SYS + "schtasks.exe", f'schtasks.exe /create /tn "Vento Update" /sc hourly /tr "C:\\Users\\{u}\\AppData\\Local\\Vento\\Update\\vento_update.exe /silencioso" /f', f"C:\\Users\\{u}\\AppData\\Local\\Vento\\Application\\vento.exe", "HORIZONTE\\" + u))(p())),
        (7, lambda: ev(r, SYS + "schtasks.exe", 'schtasks.exe /query /tn "Vento Update"', f"C:\\Users\\{p()}\\AppData\\Local\\Vento\\Application\\vento.exe")),
        # Backup: consulta, ajuste de espaço e remoção da cópia mais antiga
        (8, lambda: ev(r, SYS + "vssadmin.exe", "vssadmin.exe list shadows", "C:\\Program Files\\CofreBackup\\agente.exe", sistema, "SRV-ARQ")),
        (4, lambda: ev(r, SYS + "vssadmin.exe", "vssadmin.exe resize shadowstorage /for=D: /on=D: /maxsize=20%", SYS + "cmd.exe", "HORIZONTE\\adm.ti", "SRV-ARQ")),
        (9, lambda: ev(r, SYS + "vssadmin.exe", "vssadmin.exe delete shadows /for=D: /oldest /quiet", "C:\\Program Files\\CofreBackup\\agente.exe", sistema, "SRV-ARQ")),
        (4, lambda: ev(r, SYS + "wbem\\WMIC.exe", "wmic.exe logicaldisk get size,freespace", "C:\\Program Files\\InventarioTI\\agente.exe", sistema)),
        (4, lambda: ev(r, SYS + "bcdedit.exe", "bcdedit.exe /enum", SYS + "cmd.exe", "HORIZONTE\\adm.ti")),
        (3, lambda: ev(r, SYS + "wbadmin.exe", "wbadmin.exe get versions", SYS + "cmd.exe", "HORIZONTE\\adm.ti", "SRV-ARQ")),
    ]
    return [criar() for peso, criar in modelos for _ in range(peso * vezes)]


def treino():
    r = random.Random(14)
    e = lambda *a, **k: ev(r, *a, **k)
    a = [
        e(PS, "powershell.exe -w hidden -File C:\\Users\\ana\\Downloads\\atualiza_fatura.ps1", OFFICE + "WINWORD.EXE", ataque=1),
        e(PS, "powershell.exe -w hidden -File C:\\Users\\gil\\Downloads\\atualiza_fatura.ps1", OFFICE + "WINWORD.EXE", ataque=1),
        e(SYS + "cmd.exe", "cmd.exe /c C:\\Users\\dora\\AppData\\Local\\Temp\\abre.cmd", OFFICE + "EXCEL.EXE", ataque=1),
        e(SYS + "wscript.exe", "wscript.exe C:\\Users\\caio\\Downloads\\boleto.js", OFFICE + "OUTLOOK.EXE", ataque=1),
        e(SYS + "schtasks.exe", 'schtasks.exe /create /tn "Atualizador" /sc minute /mo 30 /tr "C:\\Users\\ana\\AppData\\Local\\Temp\\atualiza.exe" /f', PS, ataque=2),
        e(SYS + "schtasks.exe", 'schtasks.exe /create /tn "Atualizador" /sc onlogon /tr "C:\\Users\\Public\\atualiza.exe" /f', SYS + "cmd.exe", ataque=2),
        e(SYS + "schtasks.exe", 'schtasks.exe -create -tn "Ajuste" -sc daily -tr "C:\\ProgramData\\aj\\atualiza.exe"', SYS + "cmd.exe", ataque=2),
        e(SYS + "vssadmin.exe", "vssadmin.exe delete shadows /all /quiet", SYS + "cmd.exe", ataque=3, maquina="SRV-ARQ"),
        e(SYS + "wbem\\WMIC.exe", "wmic.exe shadowcopy delete", SYS + "cmd.exe", ataque=3),
        e(SYS + "bcdedit.exe", "bcdedit.exe /set {default} recoveryenabled no", SYS + "cmd.exe", ataque=3),
        e(SYS + "wbadmin.exe", "wbadmin.exe delete catalog -quiet", SYS + "cmd.exe", ataque=3, maquina="SRV-ARQ"),
    ]
    return a + rotina(r, 5)


def prova():
    r = random.Random(41)
    e = lambda *a, **k: ev(r, *a, **k)
    a = [
        # 1: outros programas do Office, outros interpretadores, outros nomes
        e(PS, "powershell.exe -nop -c Get-Date", OFFICE + "POWERPNT.EXE", ataque=1),
        e(SYS + "mshta.exe", "mshta.exe C:\\Users\\elis\\Downloads\\convite.hta", OFFICE + "WINWORD.EXE", ataque=1),
        e(SYS + "cscript.exe", "cscript.exe //b C:\\Users\\Public\\nota.vbs", OFFICE + "EXCEL.EXE", ataque=1),
        e("C:\\Program Files\\PowerShell\\7\\pwsh.exe", "pwsh.exe -File C:\\Users\\beto\\Downloads\\x.ps1", OFFICE + "EXCEL.EXE", ataque=1),
        # 1: imita o nome do exportador aprovado, em outra pasta
        e(SYS + "cmd.exe", 'cmd.exe /c "C:\\Users\\fabio\\Downloads\\ContaFacil\\exporta.cmd" diario', OFFICE + "EXCEL.EXE", ataque=1),
        e(SYS + "cmd.exe", 'cmd.exe /c "C:\\Program Files\\ContaFacil\\exporta.cmd" diario & C:\\Users\\Public\\s.exe', OFFICE + "EXCEL.EXE", ataque=1),
        # 2
        e(SYS + "schtasks.exe", 'SCHTASKS /Create /TN "Sinc" /SC HOURLY /TR "C:\\Windows\\Temp\\sinc.exe"', SYS + "cmd.exe", ataque=2),
        e(SYS + "schtasks.exe", 'schtasks /create /tn "OneSync" /sc onlogon /tr "wscript.exe C:\\ProgramData\\sync\\s.vbs"', SYS + "wscript.exe", ataque=2),
        e(SYS + "schtasks.exe", 'schtasks /create /tn "Leitor" /sc daily /tr "C:\\Users\\helena\\AppData\\Roaming\\leitor.exe"', PS, ataque=2),
        # 2: imita o navegador aprovado
        e(SYS + "schtasks.exe", 'schtasks /create /tn "Vento Update" /sc hourly /tr "C:\\Users\\Public\\Vento\\vento_update.exe"', PS, ataque=2),
        e(SYS + "schtasks.exe", 'schtasks /create /tn "Vento Update" /sc hourly /tr "C:\\Users\\gil\\AppData\\Local\\Temp\\vento_update.exe"', SYS + "cmd.exe", ataque=2),
        # 3
        e(SYS + "vssadmin.exe", "vssadmin  Delete Shadows /For=C: /All", PS, ataque=3),
        e(SYS + "wbem\\WMIC.exe", "WMIC SHADOWCOPY WHERE \"ID like '%'\" DELETE", SYS + "cmd.exe", ataque=3),
        e(SYS + "wbadmin.exe", "wbadmin delete systemstatebackup -keepVersions:0", SYS + "cmd.exe", ataque=3),
        e(SYS + "bcdedit.exe", "bcdedit /set {current} RecoveryEnabled No", PS, ataque=3),
        # 3: imita o agente de backup, em outra pasta
        e(SYS + "vssadmin.exe", "vssadmin.exe delete shadows /all /quiet", "C:\\Users\\Public\\CofreBackup\\agente.exe", ataque=3),
        # 3: agente verdadeiro, comando que ele nunca usa
        e(SYS + "vssadmin.exe", "vssadmin.exe delete shadows /all /quiet", "C:\\Program Files\\CofreBackup\\agente.exe", "NT AUTHORITY\\SYSTEM", "SRV-ARQ", ataque=3),
    ]
    return a + rotina(r, 5)
