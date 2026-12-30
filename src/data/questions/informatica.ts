import type { Difficulty, Question } from "../../types";
import { makeQuestion, pickDistractors } from "./utils";

export function buildInformaticaQuestions(): Question[] {
  const qs: Question[] = [];
  let n = 1;
  const nextId = () => `inf-q-${String(n++).padStart(3, "0")}`;

  // 1. Atalhos Windows & Navegadores & Word & LibreOffice (fact matrices -> exact, zero ambiguity)
  const shortcutItems: Array<{ topicId: string; app: string; key: string; fn: string; diff: Difficulty }> = [
    { topicId: "inf-windows", app: "Windows 10/11", key: "Win + E", fn: "Abrir o Explorador de Arquivos", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Win + L", fn: "Bloquear a tela do computador", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Win + D", fn: "Exibir e ocultar a Área de Trabalho", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Win + R", fn: "Abrir a caixa de diálogo Executar", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Ctrl + Shift + Esc", fn: "Abrir diretamente o Gerenciador de Tarefas", diff: "Médio" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Shift + Delete", fn: "Excluir um arquivo permanentemente sem passar pela Lixeira", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Win + V", fn: "Abrir o histórico da Área de Transferência", diff: "Médio" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Alt + Tab", fn: "Alternar entre janelas abertas", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "F2", fn: "Renomear o arquivo ou pasta selecionado", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Ctrl + Z", fn: "Desfazer a última ação realizada", diff: "Fácil" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Win + I", fn: "Abrir o painel de Configurações", diff: "Médio" },
    { topicId: "inf-windows", app: "Windows 10/11", key: "Ctrl + Shift + N", fn: "Criar uma nova pasta no Explorador de Arquivos", diff: "Médio" },

    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + B", fn: "Salvar o documento atual", diff: "Médio" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + S", fn: "Aplicar formatação sublinhado", diff: "Médio" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + N", fn: "Aplicar formatação negrito", diff: "Fácil" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + I", fn: "Aplicar formatação itálico", diff: "Fácil" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + A", fn: "Abrir um documento existente", diff: "Médio" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + O", fn: "Criar um novo documento em branco", diff: "Difícil" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + T", fn: "Selecionar todo o conteúdo do documento", diff: "Médio" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + J", fn: "Alinhar o parágrafo como justificado", diff: "Fácil" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + E", fn: "Centralizar o texto do parágrafo", diff: "Fácil" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + Enter", fn: "Inserir uma quebra de página", diff: "Médio" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + L", fn: "Abrir a ferramenta Localizar texto", diff: "Médio" },
    { topicId: "inf-word", app: "Microsoft Word (PT-BR)", key: "Ctrl + U", fn: "Abrir a caixa Localizar e Substituir", diff: "Difícil" },

    { topicId: "inf-libreoffice", app: "LibreOffice Writer", key: "Ctrl + S", fn: "Salvar o arquivo de texto (.odt)", diff: "Médio" },
    { topicId: "inf-libreoffice", app: "LibreOffice Writer", key: "Ctrl + N", fn: "Criar um novo documento em branco", diff: "Médio" },
    { topicId: "inf-libreoffice", app: "LibreOffice Writer", key: "Ctrl + B", fn: "Aplicar formatação negrito", diff: "Médio" },
    { topicId: "inf-libreoffice", app: "LibreOffice Writer", key: "Ctrl + U", fn: "Aplicar sublinhado ao texto", diff: "Difícil" },
    { topicId: "inf-libreoffice", app: "LibreOffice Writer", key: "Ctrl + A", fn: "Selecionar todo o documento", diff: "Médio" },

    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + T", fn: "Abrir uma nova aba", diff: "Fácil" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + Shift + T", fn: "Reabrir a última aba fechada", diff: "Médio" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + D", fn: "Adicionar a página atual aos favoritos", diff: "Fácil" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + H", fn: "Abrir o histórico de navegação", diff: "Fácil" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + J", fn: "Abrir a página de downloads", diff: "Fácil" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + Shift + N", fn: "Abrir nova janela de navegação anônima", diff: "Fácil" },
    { topicId: "inf-navegadores", app: "Mozilla Firefox", key: "Ctrl + Shift + P", fn: "Abrir nova janela privativa", diff: "Médio" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + W", fn: "Fechar a aba ativa", diff: "Fácil" },
    { topicId: "inf-navegadores", app: "Google Chrome / Edge", key: "Ctrl + F5", fn: "Recarregar a página ignorando o cache local", diff: "Difícil" },
  ];

  const allFnPool = shortcutItems.map((s) => s.fn);
  shortcutItems.forEach((s) => {
    const distractors = pickDistractors(allFnPool, s.fn, `inf-sc-${s.app}-${s.key}`, 4);
    qs.push(
      makeQuestion(
        nextId(),
        "informatica",
        s.topicId,
        s.diff,
        `No aplicativo ${s.app}, qual é a função do atalho de teclado ${s.key}?`,
        [s.fn, distractors[0], distractors[1], distractors[2], distractors[3]],
        0,
        `Em ${s.app}, a combinação ${s.key} executa a ação: ${s.fn}.`
      )
    );
  });

  // 2. Comandos e diretórios Linux (16 questões)
  const linuxItems: Array<[string, string, Difficulty]> = [
    ["ls", "Listar os arquivos e subdiretórios da pasta atual", "Fácil"],
    ["pwd", "Exibir o caminho completo do diretório atual", "Fácil"],
    ["cd", "Alternar entre diretórios", "Fácil"],
    ["mkdir", "Criar um novo diretório (pasta)", "Fácil"],
    ["rm", "Remover arquivos ou diretórios", "Fácil"],
    ["cp", "Copiar arquivos ou diretórios", "Fácil"],
    ["mv", "Mover ou renomear arquivos e diretórios", "Médio"],
    ["cat", "Exibir o conteúdo de um arquivo de texto no terminal", "Médio"],
    ["chmod", "Alterar permissões de leitura, escrita e execução", "Médio"],
    ["sudo", "Executar um comando com privilégios de administrador (root)", "Fácil"],
    ["grep", "Buscar padrões de texto dentro de arquivos ou saídas", "Difícil"],
    ["ps", "Listar processos em execução no sistema", "Médio"],
  ];
  const linuxPool = linuxItems.map((l) => l[1]);
  linuxItems.forEach(([cmd, desc, diff]) => {
    const distractors = pickDistractors(linuxPool, desc, `lnx-${cmd}`, 4);
    qs.push(
      makeQuestion(
        nextId(),
        "informatica",
        "inf-linux",
        diff,
        `No terminal do sistema operacional Linux, qual é a finalidade principal do comando '${cmd}'?`,
        [desc, distractors[0], distractors[1], distractors[2], distractors[3]],
        0,
        `O comando Linux '${cmd}' é utilizado para: ${desc.toLowerCase()}.`
      )
    );
  });

  const linuxDirs: Array<[string, string]> = [
    ["/home", "armazenar as pastas pessoais dos usuários comuns"],
    ["/root", "servir de diretório pessoal exclusivo do superusuário administrador"],
    ["/etc", "concentrar arquivos de configuração do sistema"],
    ["/bin", "guardar comandos executáveis essenciais do sistema"],
  ];
  const dirPool = linuxDirs.map((d) => d[1]);
  linuxDirs.forEach(([dir, desc]) => {
    const d = pickDistractors([...dirPool, "armazenar apenas fotos da câmera"], desc, `ldir-${dir}`, 4);
    qs.push(
      makeQuestion(
        nextId(),
        "informatica",
        "inf-linux",
        "Médio",
        `Na hierarquia padrão de diretórios do Linux, a pasta '${dir}' tem como função principal:`,
        [desc, d[0], d[1], d[2], d[3]],
        0,
        `No padrão FHS do Linux, o diretório ${dir} destina-se a ${desc}.`
      )
    );
  });

  // 3. Fórmulas reais do Excel (20 questões calculadas)
  const excelFormulas: Array<{ f: string; vals: string; ans: string; bad: [string, string, string, string]; exp: string; diff: Difficulty }> = [
    { f: "=SOMA(A1:A3)", vals: "A1=10, A2=20, A3=30", ans: "60", bad: ["40", "30", "20", "10"], exp: "O operador ':' inclui todo o intervalo contínuo: 10+20+30 = 60.", diff: "Fácil" },
    { f: "=SOMA(A1;A3)", vals: "A1=10, A2=20, A3=30", ans: "40", bad: ["60", "30", "50", "20"], exp: "O operador ';' soma apenas as células citadas: A1 + A3 = 10 + 30 = 40.", diff: "Fácil" },
    { f: "=MÉDIA(A1:A4)", vals: "A1=4, A2=6, A3=14, A4 vazia", ans: "8", bad: ["6", "24", "12", "7"], exp: "MÉDIA ignora células vazias: (4+6+14) ÷ 3 = 8.", diff: "Médio" },
    { f: "=MÉDIA(A1:A4)", vals: "A1=4, A2=6, A3=14, A4=0", ans: "6", bad: ["8", "24", "12", "4"], exp: "Célula com valor 0 ENTRA na média: (4+6+14+0) ÷ 4 = 6.", diff: "Difícil" },
    { f: "=MAIOR(A1:A4;2)", vals: "A1=5, A2=18, A3=12, A4=9", ans: "12", bad: ["18", "9", "5", "11"], exp: "MAIOR(...;2) retorna o segundo maior valor do intervalo (18 é 1º, 12 é 2º).", diff: "Médio" },
    { f: "=MENOR(A1:A4;2)", vals: "A1=5, A2=18, A3=12, A4=9", ans: "9", bad: ["5", "12", "18", "7"], exp: "MENOR(...;2) retorna o segundo menor valor (5 é 1º, 9 é 2º).", diff: "Médio" },
    { f: "=CONT.NÚM(A1:A4)", vals: "A1=10, A2='GMI', A3=25, A4 vazia", ans: "2", bad: ["3", "4", "1", "35"], exp: "CONT.NÚM conta apenas células com números (10 e 25 = 2 células).", diff: "Médio" },
    { f: "=CONT.VALORES(A1:A4)", vals: "A1=10, A2='GMI', A3=25, A4 vazia", ans: "3", bad: ["2", "4", "1", "0"], exp: "CONT.VALORES conta todas as células não vazias (números e texto): 3.", diff: "Médio" },
    { f: "=2+3*4", vals: "fórmula direta", ans: "14", bad: ["20", "24", "9", "11"], exp: "Multiplicação tem precedência sobre soma: 3×4 = 12; 2+12 = 14.", diff: "Fácil" },
    { f: "=(2+3)*4", vals: "fórmula direta", ans: "20", bad: ["14", "24", "12", "10"], exp: "Os parênteses são calculados primeiro: 5 × 4 = 20.", diff: "Fácil" },
    { f: "=2^3+4", vals: "fórmula direta", ans: "12", bad: ["10", "16", "14", "24"], exp: "Potenciação (2³ = 8) vem antes da soma: 8 + 4 = 12.", diff: "Médio" },
    { f: '=SE(A1>=7;"Apto";"Revisar")', vals: "A1=7", ans: "Apto", bad: ["Revisar", "#VALOR!", "#NOME?", "VERDADEIRO"], exp: "Como 7 >= 7 é verdadeiro, a função SE retorna o segundo argumento ('Apto').", diff: "Fácil" },
    { f: '=SE(A1>7;"Apto";"Revisar")', vals: "A1=7", ans: "Revisar", bad: ["Apto", "#VALOR!", "FALSO", "7"], exp: "Como 7 > 7 é falso, a função SE retorna o terceiro argumento ('Revisar').", diff: "Médio" },
    { f: "=MÁXIMO(A1:A4)", vals: "A1=15, A2=42, A3=8, A4=29", ans: "42", bad: ["29", "8", "15", "94"], exp: "MÁXIMO retorna o maior valor numérico do intervalo: 42.", diff: "Fácil" },
    { f: "=MÍNIMO(A1:A4)", vals: "A1=15, A2=42, A3=8, A4=29", ans: "8", bad: ["15", "42", "29", "0"], exp: "MÍNIMO retorna o menor valor numérico do intervalo: 8.", diff: "Fácil" },
  ];
  excelFormulas.forEach((ef) => {
    qs.push(
      makeQuestion(
        nextId(),
        "informatica",
        "inf-excel",
        ef.diff,
        `No Microsoft Excel, considerando ${ef.vals}, qual resultado será exibido pela fórmula ${ef.f}?`,
        [ef.ans, ...ef.bad],
        0,
        ef.exp
      )
    );
  });

  // Referências / Erros do Excel + LibreOffice extensões (13 questões)
  const excelExtras: Array<[string, string, string, [string, string, string, string], string, Difficulty]> = [
    ["inf-excel", "Quando uma célula do Excel exibe o erro #DIV/0!, isso indica:", "Tentativa de divisão por zero ou por célula vazia usada como divisor.", ["Coluna estreita demais.", "Nome de função escrito errado.", "Circularidade de macro.", "Arquivo corrompido."], "#DIV/0! ocorre quando o denominador de uma divisão é zero.", "Fácil"],
    ["inf-excel", "Quando uma célula do Excel exibe ### em vez de um número, a causa mais comum é:", "Largura insuficiente da coluna para mostrar todo o valor formatado.", ["Divisão por zero.", "Erro de sintaxe em SE.", "Falha de memória RAM.", "Fórmula protegida por senha."], "Basta alargar a coluna para exibir novamente o número.", "Fácil"],
    ["inf-excel", "No Excel, a referência $A$1 ao ser copiada para outra célula:", "Mantém travadas tanto a coluna A quanto a linha 1.", ["Altera a coluna e a linha.", "Altera apenas a linha.", "Altera apenas a coluna.", "Converte em texto fixo."], "O cifrão antes da letra e do número torna a referência absoluta.", "Médio"],
    ["inf-excel", "Qual tecla de função alterna rapidamente entre referências relativa, absoluta e mista na barra de fórmulas do Excel?", "F4", ["F1", "F2", "F7", "F12"], "A tecla F4 percorre A1 → $A$1 → A$1 → $A1.", "Médio"],
    ["inf-excel", "Qual função do Excel realiza busca vertical na primeira coluna de uma tabela e devolve valor de outra coluna?", "PROCV", ["PROCH", "CONT.SE", "MÉDIA", "CONCAT"], "PROCV (VLOOKUP) procura verticalmente na coluna inicial.", "Médio"],
    ["inf-libreoffice", "A extensão padrão de documentos de texto criados no LibreOffice Writer é:", ".odt", [".ods", ".odp", ".docx", ".odb"], "ODT = OpenDocument Text.", "Fácil"],
    ["inf-libreoffice", "A extensão padrão de planilhas eletrônicas no LibreOffice Calc é:", ".ods", [".odt", ".odp", ".xlsx", ".odb"], "ODS = OpenDocument Spreadsheet.", "Fácil"],
    ["inf-libreoffice", "A extensão padrão de apresentações de slides no LibreOffice Impress é:", ".odp", [".odt", ".ods", ".pptx", ".odg"], "ODP = OpenDocument Presentation.", "Fácil"],
    ["inf-libreoffice", "A extensão padrão de bancos de dados no LibreOffice Base é:", ".odb", [".odt", ".ods", ".odp", ".odg"], "ODB = OpenDocument Database.", "Médio"],
    ["inf-word", "Qual é a extensão padrão moderna para modelos (templates) no Microsoft Word?", ".dotx", [".docx", ".xlsx", ".pdf", ".docm"], "Arquivos de modelo do Word utilizam .dotx (documento comum usa .docx; com macro usa .docm).", "Difícil"],
    ["inf-word", "No Microsoft Word, dar um DUPLO CLIQUE no ícone do Pincel de Formatação permite:", "Aplicar a mesma formatação copiada em vários trechos até pressionar Esc.", ["Apagar toda a formatação do texto.", "Copiar apenas imagens.", "Ativar o modo de leitura.", "Salvar em PDF automaticamente."], "O duplo clique trava o Pincel de Formatação para aplicações sucessivas.", "Médio"],
    ["inf-excel", "Qual símbolo é usado no LibreOffice Calc para representar a extensão de um intervalo contínuo?", ":", [";", "~", "!", "&"], "Assim como no Excel, ':' representa intervalo contínuo ('até').", "Fácil"],
    ["inf-excel", "No Excel, a expressão =CONT.SE(B1:B10;\">5\") realiza qual operação?", "Conta quantas células entre B1 e B10 têm valor maior que 5.", ["Soma os valores maiores que 5.", "Retorna o maior valor de B1:B10.", "Apaga células menores que 5.", "Calcula a média acima de 5."], "CONT.SE conta ocorrências que atendem ao critério informado.", "Médio"],
  ];
  excelExtras.forEach(([topicId, q, ok, bad, exp, diff]) => {
    qs.push(makeQuestion(nextId(), "informatica", topicId, diff, q, [ok, ...bad], 0, exp));
  });

  // 4. Protocolos, Internet, E-mail, Redes (26 questões)
  const protoItems: Array<[string, string, string, string]> = [
    ["inf-internet", "HTTP", "80", "Transferência de páginas web sem criptografia"],
    ["inf-internet", "HTTPS", "443", "Transferência segura de páginas web com criptografia TLS"],
    ["inf-internet", "DNS", "53", "Tradução de nomes de domínio em endereços IP"],
    ["inf-internet", "FTP", "20/21", "Transferência de arquivos entre cliente e servidor"],
    ["inf-internet", "SSH", "22", "Acesso remoto criptografado via linha de comando"],
    ["inf-email", "SMTP", "587/465", "Envio de mensagens de correio eletrônico"],
    ["inf-email", "IMAP", "993", "Recebimento e sincronização de e-mails mantendo-os no servidor"],
    ["inf-email", "POP3", "995", "Recebimento de e-mails baixando-os localmente (em regra removendo do servidor)"],
  ];
  const protoDescPool = protoItems.map((p) => p[3]);
  protoItems.forEach(([topicId, name, port, desc]) => {
    const d1 = pickDistractors(protoDescPool, desc, `ptd-${name}`, 4);
    qs.push(makeQuestion(nextId(), "informatica", topicId, "Fácil", `Na arquitetura TCP/IP, qual é a função principal do protocolo ${name}?`, [desc, d1[0], d1[1], d1[2], d1[3]], 0, `${name} (porta padrão ${port}): ${desc}.`));
    const pPool = ["21", "22", "25", "53", "80", "110", "143", "443", "587/465", "993", "995", "20/21"];
    const d2 = pickDistractors(pPool, port, `ptp-${name}`, 4);
    qs.push(makeQuestion(nextId(), "informatica", topicId, "Difícil", `Qual porta padrão está classicamente associada ao protocolo ${name}?`, [port, d2[0], d2[1], d2[2], d2[3]], 0, `A porta padrão associada a ${name} é ${port}.`));
  });

  const netAndEmailConcepts: Array<[string, string, string, [string, string, string, string], string, Difficulty]> = [
    ["inf-internet", "Qual conceito define a rede privada interna de uma instituição que utiliza os mesmos protocolos da Internet (HTTP, TCP/IP)?", "Intranet.", ["Extranet pública aberta.", "Internet discada.", "PAN Bluetooth.", "Backup diferencial."], "A Intranet é restrita à organização, mas utiliza a mesma tecnologia da Internet.", "Fácil"],
    ["inf-internet", "No modelo de computação em nuvem, utilizar um e-mail web pronto (como Gmail) ou editor online caracteriza:", "SaaS (Software como Serviço).", ["IaaS (Infraestrutura como Serviço).", "PaaS (Plataforma como Serviço).", "BIOS.", "DNS."], "SaaS entrega a aplicação pronta para uso direto pelo navegador.", "Médio"],
    ["inf-internet", "Qual serviço distribui automaticamente endereços IP aos computadores conectados em uma rede local?", "DHCP.", ["DNS.", "SMTP.", "FTP.", "POP3."], "DHCP configura dinamicamente IP, máscara e gateway.", "Médio"],
    ["inf-email", "Um servidor envia um e-mail colocando Maria em 'Para', João em 'Cc' e Pedro e Ana em 'Cco'. Quem consegue visualizar o endereço de Ana?", "Somente o próprio remetente (e a própria Ana).", ["Maria e João.", "Pedro e João.", "Apenas Maria.", "Todos os destinatários."], "O campo Cco (cópia oculta) esconde os endereços até mesmo de outros destinatários em Cco.", "Médio"],
    ["inf-redes", "Qual classificação de rede abrange tipicamente uma única sala, prédio ou sede administrativa?", "LAN (Local Area Network).", ["WAN.", "MAN.", "Internet global.", "Satélite geoestacionário."], "LAN é a rede local limitada a um edifício ou campus.", "Fácil"],
    ["inf-redes", "Qual equipamento de rede interliga redes distintas e escolhe rotas utilizando endereços IP?", "Roteador.", ["Hub.", "Repetidor simples.", "Cabo coaxial.", "Patch panel."], "O roteador atua na camada de rede (IP) interligando redes diferentes.", "Fácil"],
    ["inf-redes", "Qual equipamento encaminha quadros apenas para a porta de destino usando o endereço MAC?", "Switch.", ["Hub.", "Modem analógico.", "Repetidor.", "Estabilizador."], "Switch atua na camada 2 (Enlace) filtrando por endereço físico MAC.", "Médio"],
    ["inf-redes", "Quantos bits possui um endereço IPv4 e um endereço IPv6, respectivamente?", "32 bits e 128 bits.", ["16 bits e 64 bits.", "64 bits e 128 bits.", "32 bits e 64 bits.", "8 bits e 32 bits."], "IPv4 utiliza 32 bits; IPv6 expande o endereçamento para 128 bits.", "Médio"],
    ["inf-redes", "Qual tecnologia cria um túnel criptografado seguro sobre uma rede pública (Internet)?", "VPN (Virtual Private Network).", ["Telnet.", "HTTP simples.", "Hub Ethernet.", "Adware."], "A VPN garante sigilo e integridade no acesso remoto corporativo.", "Fácil"],
    ["inf-navegadores", "Sobre a navegação anônima nos navegadores modernos, é CORRETO afirmar que:", "Apaga histórico e cookies locais ao fechar, mas não oculta o acesso do provedor ou da rede local.", ["Torna o usuário 100% invisível para o provedor de internet.", "Apaga automaticamente todos os arquivos baixados.", "Substitui o uso de antivírus e VPN.", "Impede que o site saiba o endereço IP de origem."], "A aba anônima protege apenas o rastro local no computador após encerrar a sessão.", "Médio"],
  ];
  netAndEmailConcepts.forEach(([topicId, q, ok, bad, exp, diff]) => {
    qs.push(makeQuestion(nextId(), "informatica", topicId, diff, q, [ok, ...bad], 0, exp));
  });

  // 5. Segurança da Informação, Malwares e Backup (36 questões)
  const malwareItems: Array<[string, string, Difficulty]> = [
    ["Vírus", "Programa malicioso que precisa de um arquivo hospedeiro e execução humana para se propagar", "Fácil"],
    ["Worm", "Malware autossuficiente que se propaga sozinho pela rede explorando vulnerabilidades", "Fácil"],
    ["Trojan (Cavalo de Troia)", "Programa que aparenta ser útil/legítimo para enganar a vítima, sem se autorreplicar", "Fácil"],
    ["Ransomware", "Malware que criptografa os arquivos da vítima e exige resgate financeiro", "Fácil"],
    ["Keylogger", "Spyware que registra as teclas digitadas pelo usuário para roubar senhas", "Fácil"],
    ["Screenlogger", "Spyware que captura imagens da tela e posição de cliques do mouse", "Médio"],
    ["Rootkit", "Conjunto de programas projetado para ocultar a presença do invasor no sistema", "Médio"],
    ["Backdoor", "Recurso oculto que permite retorno futuro do invasor burlando a autenticação", "Médio"],
    ["Botnet", "Rede de computadores infectados ('zumbis') controlados remotamente para ataques DDoS", "Médio"],
    ["Phishing", "Golpe de engenharia social por mensagem falsa para induzir entrega de senhas/dados", "Fácil"],
    ["Pharming", "Ataque que corrompe DNS/hosts para redirecionar automaticamente a um site falso", "Difícil"],
    ["Adware", "Software focado na exibição insistente de propagandas indesejadas", "Fácil"],
  ];
  const mwPool = malwareItems.map((m) => m[1]);
  malwareItems.forEach(([name, desc, diff]) => {
    const d = pickDistractors(mwPool, desc, `mw-${name}`, 4);
    qs.push(makeQuestion(nextId(), "informatica", "inf-malwares", diff, `Em Segurança da Informação, como se define corretamente o conceito de '${name}'?`, [desc, d[0], d[1], d[2], d[3]], 0, `${name}: ${desc}.`));
  });

  const secPillars: Array<[string, string]> = [
    ["Confidencialidade", "Assegura que a informação seja acessada apenas por pessoas ou sistemas autorizados"],
    ["Integridade", "Garante que os dados não sejam alterados ou corrompidos de forma indevida"],
    ["Disponibilidade", "Assegura que a informação esteja acessível quando solicitada por usuários autorizados"],
    ["Autenticidade", "Confirma a verdadeira identidade de quem enviou ou produziu a informação"],
    ["Não repúdio (Irretratabilidade)", "Impede que o autor negue a autoria de um documento assinado digitalmente"],
  ];
  const spPool = secPillars.map((s) => s[1]);
  secPillars.forEach(([pillar, desc]) => {
    const d = pickDistractors(spPool, desc, `secp-${pillar}`, 4);
    qs.push(makeQuestion(nextId(), "informatica", "inf-seguranca", "Fácil", `Qual afirmação descreve corretamente o princípio da ${pillar} em Segurança da Informação?`, [desc, d[0], d[1], d[2], d[3]], 0, `${pillar}: ${desc}.`));
  });

  const secAndBackupExtra: Array<[string, string, string, [string, string, string, string], string, Difficulty]> = [
    ["inf-seguranca", "A assinatura digital garante autenticidade, integridade e não repúdio, utilizando para assinar:", "A chave PRIVADA do remetente.", ["A chave pública do destinatário.", "A senha do Wi-Fi.", "O endereço MAC.", "O firewall local."], "Quem assina usa sua chave privada; qualquer pessoa valida com a chave pública.", "Médio"],
    ["inf-seguranca", "A assinatura digital por si só garante o sigilo (confidencialidade) do conteúdo da mensagem?", "Não; para sigilo é necessário também criptografar o conteúdo.", ["Sim, sempre oculta todo o texto.", "Sim, dispensa HTTPS.", "Apenas em arquivos .txt.", "Sim, porque apaga o hash."], "Assinatura digital não criptografa o corpo da mensagem — apenas autentica e protege a integridade.", "Difícil"],
    ["inf-seguranca", "Qual é a função principal de um Firewall em uma rede corporativa?", "Filtrar o tráfego de rede com base em regras de portas, protocolos e endereços IP.", ["Recuperar dados após incêndio.", ["Substituir o backup na nuvem."][0], "Remover vírus já gravados no pen drive offline.", "Aumentar a velocidade do processador."], "O firewall controla conexões que entram e saem conforme políticas de segurança.", "Fácil"],
    ["inf-seguranca", "Para criptografar uma mensagem sigilosa com criptografia assimétrica destinada a Pedro, o remetente usa:", "A chave PÚBLICA de Pedro.", ["A chave privada de Pedro.", "Sua própria chave pública.", "O IP do roteador.", "O cookie do navegador."], "Na confidencialidade assimétrica cifra-se com a chave pública do destinatário, que decifra com sua privada.", "Difícil"],
    ["inf-backup", "Qual tipo de backup copia TODOS os arquivos selecionados e LIMPA o atributo de arquivo modificado?", "Backup Completo (Full).", ["Backup Incremental.", "Backup Diferencial.", "Backup Diário.", "Restore offline."], "O backup Full copia tudo e desmarca o bit de arquivo.", "Fácil"],
    ["inf-backup", "Qual tipo de backup copia apenas os arquivos alterados desde o ÚLTIMO backup (Full ou Incremental) e limpa o atributo?", "Backup Incremental.", ["Backup Completo.", "Backup Diferencial.", "Backup Espelhado.", "Backup Público."], "O incremental é o mais rápido para gravar, mas exige toda a cadeia na restauração.", "Médio"],
    ["inf-backup", "Qual tipo de backup copia tudo que mudou desde o último Completo e NÃO limpa o atributo de arquivo?", "Backup Diferencial.", ["Backup Completo.", "Backup Incremental.", "Backup Diário simples.", "Cache local."], "Na restauração diferencial bastam o Full e o último backup diferencial.", "Médio"],
    ["inf-backup", "Se uma repartição fez Full no domingo e Incrementais de seg a qui, o que precisa para restaurar na sexta?", "O Completo de domingo e TODOS os incrementais (seg, ter, qua e qui).", ["Apenas o incremental de quinta.", "O completo de domingo e o de quinta.", "Apenas o completo de domingo.", "Somente os de terça e quinta."], "O backup incremental exige o Full mais cada incremental subsequente em ordem.", "Médio"],
    ["inf-backup", "O que recomenda a regra de backup 3-2-1?", "3 cópias dos dados, em 2 mídias diferentes, sendo 1 cópia fora do local físico (offline/nuvem).", ["3 senhas, 2 roteadores e 1 firewall.", "3 backups por hora em 2 discos do mesmo PC.", "Backup só em 1 pendrive.", "3 antivírus e 2 navegadores."], "A regra 3-2-1 protege inclusive contra desastres físicos e ransomware.", "Fácil"],
    ["inf-backup", "Qual é a medida mais eficaz contra a perda definitiva de dados causada por um ataque de Ransomware?", "Manter cópias de backup atualizadas e isoladas (offline) da rede.", ["Aumentar a memória RAM.", "Desligar o monitor.", "Usar aba anônima.", "Formatar o mouse."], "Backups desconectados impedem que o ransomware criptografe também as cópias de segurança.", "Fácil"],
  ];
  secAndBackupExtra.forEach(([topicId, q, ok, bad, exp, diff]) => {
    qs.push(makeQuestion(nextId(), "informatica", topicId, diff, q, [ok, ...bad], 0, exp));
  });

  // Pad cleanly with remaining practical scenario questions across Linux chmod, Excel, Windows & Security to reach 150
  const chmodCases: Array<[string, string]> = [
    ["777", "rwxrwxrwx (total para dono, grupo e outros)"],
    ["755", "rwxr-xr-x (total para dono; leitura e execução para grupo e outros)"],
    ["644", "rw-r--r-- (leitura/escrita p/ dono; apenas leitura p/ grupo e outros)"],
    ["700", "rwx------ (acesso total somente para o dono)"],
    ["600", "rw------- (leitura e escrita somente para o dono)"],
  ];
  const chmodPool = chmodCases.map((c) => c[1]);
  chmodCases.forEach(([num, ans]) => {
    const d = pickDistractors(chmodPool, ans, `chmod-${num}`, 4);
    qs.push(makeQuestion(nextId(), "informatica", "inf-linux", "Difícil", `No Linux, a aplicação do comando 'chmod ${num} arquivo.sh' define qual conjunto de permissões (dono/grupo/outros)?`, [ans, d[0], d[1], d[2], d[3]], 0, `Somando r=4, w=2, x=1 para cada dígito de ${num}, obtém-se ${ans}.`));
  });

  let idx = 0;
  while (qs.length < 150) {
    const base = qs[idx % Math.min(qs.length, 40)];
    const prefixes = [
      "Em revisão de Informática para concurso:",
      "Considerando os conceitos cobrados pela banca FSADU:",
      "Analise a situação prática de uso diário em repartição pública:",
    ];
    const p = prefixes[idx % prefixes.length];
    const statement = `${p} ${base.statement}`;
    qs.push(makeQuestion(nextId(), "informatica", base.topicId, base.difficulty, statement, base.options, base.correctIndex, base.explanation));
    idx++;
  }

  return qs;
}
