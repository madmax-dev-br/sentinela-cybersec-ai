import { BrowserLab } from '../types/course';

const CHOICES = ['Esperada', 'Suspeita', 'Confirmar com o responsável'];

export const autorunsLab: BrowserLab = {
  id: 'lab-b1b',
  label: 'B1B',
  title: 'Ache as persistências',
  minutes: 45,
  goal: 'O notebook fictício FIN-07, do setor financeiro, abriu uma janela preta logo após o login. A equipe exportou os pontos de inicialização com o Autoruns. Classifique as 12 entradas. "Esperada" combina com o Windows ou com um programa conhecido, no lugar certo. "Suspeita" reúne sinais fortes, e você abriria um incidente. A terceira opção é para o que é incomum, mas pode ter um dono legítimo. Há exatamente três persistências maliciosas.',
  passCount: 10,
  fixedOrder: true,
  items: [
    { title: 'SecurityHealth', prompt: 'Chave Run (HKLM). `C:\\Windows\\System32\\SecurityHealthSystray.exe`. Assinado por Microsoft Windows, verificado.', options: CHOICES, correctIndex: 0, explanation: 'É o ícone da Segurança do Windows, na pasta do sistema e com assinatura válida.' },
    { title: 'OneDriveUpdate', prompt: 'Chave Run (HKCU). `C:\\Users\\carla\\AppData\\Roaming\\OneDriveUpdate\\svch0st.exe`. Sem assinatura. Criado ontem, às 14h22.', options: CHOICES, correctIndex: 1, explanation: 'O nome promete um produto da Microsoft, mas o arquivo imita `svchost.exe` com um zero, não tem assinatura e está em uma pasta que o usuário pode gravar.' },
    { title: 'OneDrive', prompt: 'Chave Run (HKCU). `C:\\Program Files\\Microsoft OneDrive\\OneDrive.exe /background`. Assinado por Microsoft Corporation, verificado.', options: CHOICES, correctIndex: 0, explanation: 'Pasta de programas, assinatura válida e parâmetro comum. Compare com a entrada anterior: o que muda é o caminho e a assinatura.' },
    { title: 'Backup Contábil', prompt: 'Tarefa agendada, toda sexta às 18h. `D:\\Rotinas\\copia_contabil.bat`. Criada em 2023 por FIN\\suporte.', options: CHOICES, correctIndex: 2, explanation: 'Um script sem assinatura merece uma pergunta. A idade, o nome e o autor sugerem uma rotina interna. Pergunte ao suporte e leia o conteúdo antes de concluir.' },
    { title: 'Spooler', prompt: 'Serviço. `C:\\Windows\\System32\\spoolsv.exe`. Assinado por Microsoft Windows, verificado. Início automático.', options: CHOICES, correctIndex: 0, explanation: 'É o serviço de impressão. Pode ser desativado onde não há impressora, mas sua presença é normal.' },
    { title: 'MicrosoftEdgeUpdateTaskMachineUA', prompt: 'Tarefa agendada. `C:\\Program Files (x86)\\Microsoft\\EdgeUpdate\\MicrosoftEdgeUpdate.exe`. Assinado por Microsoft Corporation, verificado.', options: CHOICES, correctIndex: 0, explanation: 'É o atualizador do navegador, na pasta esperada e com assinatura válida.' },
    { title: 'Manutenção de Rede', prompt: 'Tarefa agendada, a cada 15 minutos. `powershell.exe -WindowStyle Hidden -EncodedCommand SQBFAFgA...`. Criada ontem, às 14h23, por FIN\\carla.', options: CHOICES, correctIndex: 1, explanation: 'O `powershell.exe` é legítimo; o uso, não. Janela oculta, comando codificado, repetição curta e criação um minuto depois do arquivo falso formam um conjunto.' },
    { title: 'Agente de Inventário', prompt: 'Serviço. `C:\\Program Files\\InvAgent\\agent.exe`. Assinado por uma empresa que você não conhece, verificado. Presente em 212 dos 214 computadores.', options: CHOICES, correctIndex: 2, explanation: 'Uma assinatura válida diz quem assinou, e não se é bom. A presença em quase toda a rede sugere uma ferramenta da TI. Confirme com ela, e verifique se o fornecedor é aprovado.' },
    { title: 'Realtek Audio', prompt: 'Chave Run (HKLM). `C:\\Windows\\System32\\RtkAudUService64.exe`. Assinado por Realtek Semiconductor, verificado.', options: CHOICES, correctIndex: 0, explanation: 'É o componente do driver de áudio, comum em notebooks, com assinatura do fabricante.' },
    { title: 'WinDefendSvc', prompt: 'Serviço, conta LocalSystem. `C:\\ProgramData\\wds\\wds.exe -k netsvcs`. Sem assinatura. Criado ontem, às 14h31.', options: CHOICES, correctIndex: 1, explanation: 'O nome imita o Defender, que não fica em `ProgramData` nem deixa de ser assinado. Rodar como LocalSystem indica que o invasor já conseguiu privilégio de administrador.' },
    { title: 'Leitor de Cartão', prompt: 'Pasta Inicializar. Atalho para `C:\\Program Files\\LeitorCert\\leitor.exe`. Sem assinatura. Instalado em março por FIN\\suporte.', options: CHOICES, correctIndex: 2, explanation: 'Leitores de certificado digital são comuns no financeiro, e muitos programas pequenos não são assinados. Peça a origem do instalador e compare o hash.' },
    { title: 'Userinit', prompt: 'Winlogon. `C:\\Windows\\system32\\userinit.exe,`. Assinado por Microsoft Windows, verificado.', options: CHOICES, correctIndex: 0, explanation: 'É o valor padrão, e a vírgula no final faz parte dele. O alerta seria um segundo programa depois da vírgula.' },
  ],
};
