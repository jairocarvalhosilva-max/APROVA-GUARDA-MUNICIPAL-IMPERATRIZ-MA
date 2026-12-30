import type { Topic } from "../../types";

export const INFORMATICA_TOPICS: Topic[] = [
  {
    id: "inf-windows",
    subjectId: "informatica",
    chapter: 1,
    title: "Windows",
    durationMinutes: 35,
    priority: "Alta",
    editalSubtopics: ["Windows 10/11", "Explorador de arquivos", "Atalhos de teclado", "Painel de Controle e Lixeira"],
    explanation: [
      "Passo 1 — O que é o Windows: o Windows é um sistema operacional proprietário (código fechado, pago) fabricado pela Microsoft, baseado em janelas e interface gráfica. Ele é a ponte entre você e o hardware (memória, disco, teclado, tela). Em provas de concurso municipal, a banca cobra o que você usa no dia a dia: organização de arquivos, Lixeira, arrastar/soltar, extensões e atalhos.",
      "Passo 2 — Como funcionam pastas, arquivos e nomes: todo arquivo tem um nome e uma extensão (ex.: 'relatorio.docx' = arquivo de texto do Word; 'planilha.xlsx' = Excel; 'edital.pdf' = PDF). O Windows NÃO diferencia maiúsculas de minúsculas nos nomes (case-insensitive): você não pode criar 'Prova.txt' e 'prova.txt' na mesma pasta. Atenção aos 9 caracteres PROIBIDOS em nomes: \\ / : * ? \" < > |.",
      "Passo 3 — Regras da Lixeira (cai em quase toda prova): quando você aperta DELETE (ou exclui normalmente) um arquivo salvo no disco local (C:, D:), ele vai para a Lixeira e pode ser restaurado. MAS não passam pela Lixeira: (a) arquivos excluídos com SHIFT + DELETE; (b) arquivos de pendrive, cartão SD, HD externo ou pasta compartilhada na rede; (c) arquivos maiores que o limite configurado da Lixeira; (d) quando a opção 'não mover para a Lixeira' está ativada.",
      "Passo 4 — Arrastar e soltar (decore a lógica): imagine dois casos. No MESMO disco/partição (ex.: pasta A → pasta B dentro de C:), arrastar apenas MOVE o arquivo de lugar. Entre DISCOS/PARTIÇÕES DIFERENTES (ex.: de C: para um pendrive E:), arrastar COPIA o arquivo (mantendo o original). Você pode forçar o comportamento segurando uma tecla: CTRL = copia | SHIFT = move | ALT = cria atalho.",
      "Passo 5 — Atalhos essenciais do Windows 10/11: Win + E abre o Explorador de Arquivos; Win + D mostra/minimiza a Área de Trabalho; Win + L bloqueia a tela imediatamente (essencial em postos públicos); Win + R abre a janela Executar; Win + V abre o Histórico da Área de Transferência; Win + Shift + S tira print de uma área da tela; Alt + Tab alterna entre janelas abertas.",
      "Passo 6 — Gerenciador de Tarefas e Painel de Controle: para abrir DIRETAMENTE o Gerenciador de Tarefas (fechar programas travados e ver uso de CPU/RAM), use Ctrl + Shift + Esc. Não confunda com Ctrl + Alt + Del, que abre uma tela intermediária de opções de segurança! Já as configurações do sistema ficam tanto no app moderno 'Configurações' (Win + I) quanto no clássico 'Painel de Controle'.",
      "Dica de prova: fique atento às palavras 'permite', 'exclusivamente' e 'sempre'. No Windows, a barra que separa pastas é a barra invertida (\\), por exemplo C:\\Usuarios\\Guarda\\Documentos."
    ],
    examples: [
      { title: "Atalhos mais cobrados", detail: "Win+E (Explorador), Win+D (Área de trabalho), Win+L (Bloquear tela), Win+R (Executar), Ctrl+Shift+Esc (Gerenciador de Tarefas)." },
      { title: "Caracteres proibidos em nomes", detail: "Não podem estar no nome de arquivos/pastas: \\ / : * ? \" < > |" }
    ],
    summary: [
      "Shift + Delete = apaga sem passar pela Lixeira.",
      "Mesma partição = MOVE | Partições diferentes = COPIA.",
      "Win + L bloqueia a estação; Alt + Tab alterna janelas.",
      "Ctrl + Shift + Esc abre direto o Gerenciador de Tarefas."
    ],
    examTips: [
      "No Windows, nomes de arquivos NÃO diferenciam maiúsculas de minúsculas (case-insensitive).",
      "Win + V abre o Histórico da Área de Transferência no Windows 10/11."
    ],
    traps: [
      "Afirmar que Ctrl + Alt + Del abre direto o Gerenciador (ele abre uma tela de opções; quem abre direto é Ctrl + Shift + Esc!).",
      "Dizer que arquivo deletado de pendrive vai para a Lixeira do Windows."
    ],
    exercises: [
      {
        question: "No Windows 10/11, qual atalho de teclado abre diretamente o Gerenciador de Tarefas?",
        options: ["Ctrl + Alt + F4", "Ctrl + Shift + Esc", "Win + G", "Alt + Esc", "Ctrl + Win + D"],
        correctIndex: 1,
        explanation: "Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas sem exibir a tela intermediária de segurança."
      }
    ],
    finalReview: ["Memorizei Shift+Delete e Lixeira?", "Domino arrastar mesma × diferente partição?", "Revisei Win+E, D, L, R e Ctrl+Shift+Esc?"],
    mindMap: {
      center: "Windows 10 / 11",
      subtitle: "Sistema proprietário Microsoft",
      branches: [
        { label: "Lixeira", items: ["Delete → Lixeira", "Shift+Delete → permanente", "Pendrive/Rede → não vai"], color: "#0B1F3A" },
        { label: "Arrastar arquivo", items: ["Mesmo disco = MOVE", "Disco diferente = COPIA", "Alt = cria atalho"], color: "#C99A2E" },
        { label: "Atalhos de ouro", items: ["Win+E: Explorador", "Win+L: Bloquear", "Win+D: Desktop", "Ctrl+Shift+Esc: Tarefas"], color: "#1B3D6B" },
        { label: "Nomes", items: ["Case-insensitive", "Proibidos: \\ / : * ? \" < > |"], color: "#295287" }
      ],
      formulaOrArticle: "Regra prática: Ctrl = Copia | Shift = Move | Alt = Atalho.",
      visualSummary: "Lixeira, arrastar/soltar e atalhos respondem a maior parte das questões de Windows."
    }
  },
  {
    id: "inf-linux",
    subjectId: "informatica",
    chapter: 2,
    title: "Linux",
    durationMinutes: 35,
    priority: "Alta",
    editalSubtopics: ["Software livre", "Diretórios padrão", "Comandos de terminal", "Permissões rwx"],
    explanation: [
      "Passo 1 — O que é Linux (começando do zero): tecnicamente, Linux é o kernel (núcleo do sistema) de código aberto criado por Linus Torvalds e distribuído sob a licença GPL (Software Livre). Quando juntamos o kernel Linux com programas gráficos e ferramentas, temos as distribuições (Ubuntu, Debian, Fedora, Mint). Você pode usar, estudar, modificar e redistribuir livremente.",
      "Passo 2 — Duas grandes diferenças frente ao Windows: (1) Linux é CASE-SENSITIVE — diferencia maiúsculas de minúsculas! Assim, 'Edital.txt', 'edital.txt' e 'EDITAL.txt' podem coexistir como 3 arquivos distintos na mesma pasta. (2) Linux usa barra normal ('/') e NÃO usa letras de unidade (C:, D:); tudo nasce em uma única árvore a partir da raiz '/'.",
      "Passo 3 — Principais diretórios (memorize todos): / (raiz do sistema); /home (pastas pessoais dos usuários comuns, ex.: /home/joao); /root (pasta exclusiva do superusuário administrador); /etc (arquivos de configuração do sistema); /bin (comandos executáveis essenciais); /dev (arquivos de dispositivos como teclado/disco); /tmp (arquivos temporários); /var (logs e dados que mudam constantemente); /boot (arquivos de inicialização).",
      "Passo 4 — Usuário comum × Superusuário (root): no terminal, o usuário comum vê o símbolo '$' (cifrão) e tem poderes limitados para não quebrar o sistema. O administrador absoluto chama-se 'root' e vê o símbolo '#' (cerquilha/jogo da velha). Para rodar um comando isolado como administrador sem trocar de conta, usamos o prefixo 'sudo' antes do comando.",
      "Passo 5 — Comandos básicos de terminal que mais caem: ls (lista arquivos e pastas; ls -la mostra ocultos e permissões); cd (entra em diretório; cd .. volta um nível); pwd (mostra o caminho completo da pasta atual); mkdir (cria pasta); rmdir (apaga pasta vazia); rm (remove arquivo; rm -r apaga pasta com conteúdo); cp (copia); mv (move OU renomeia arquivos!); cat (exibe conteúdo de arquivo texto); clear (limpa a tela).",
      "Passo 6 — Entenda as permissões rwx e chmod (fácil!): todo arquivo no Linux define permissões para 3 públicos, nessa ordem: DONO (user) | GRUPO (group) | OUTROS (others). Cada ação tem um peso numérico: r (leitura/read) = 4 | w (escrita/write) = 2 | x (execução/execute) = 1. Sem permissão = 0. Basta somar!",
      "Exemplo prático de chmod: 'chmod 755 arquivo.sh' significa: dono = 7 (4+2+1 = rwx, faz tudo), grupo = 5 (4+0+1 = r-x, lê e executa), outros = 5 (4+0+1 = r-x, lê e executa). Já 'chmod 644 texto.txt' dá leitura+escrita para o dono (6) e apenas leitura para grupo e outros (4)."
    ],
    examples: [
      { title: "Permissões numéricas (chmod)", detail: "r (leitura) = 4 | w (escrita) = 2 | x (execução) = 1. Logo chmod 755 = dono rwx (7), grupo r-x (5), outros r-x (5)." },
      { title: "Usuário administrador", detail: "O superusuário no Linux chama-se 'root' e seu prompt costuma terminar com '#' (usuário comum usa '$')." }
    ],
    summary: [
      "Case-sensitive (diferencia maiúsculas/minúsculas).",
      "/home = usuário comum | /root = superusuário | /etc = configurações.",
      "ls lista, cd entra, pwd mostra onde estou, mv move ou renomeia.",
      "Permissões: r=4, w=2, x=1 (dono / grupo / outros)."
    ],
    examTips: [
      "Para renomear um arquivo no Linux usa-se o comando 'mv arquivo_antigo arquivo_novo'.",
      "A barra no Linux é normal ('/'), nunca invertida ('\\') como no Windows."
    ],
    traps: [
      "Dizer que o Linux usa letras de unidade como C:\\ (ele usa árvore única a partir da raiz '/').",
      "Confundir /bin (executáveis) com /etc (configurações)."
    ],
    exercises: [
      {
        question: "No Linux, qual comando exibe o caminho completo do diretório em que o usuário se encontra no momento?",
        options: ["ls -la", "cd ..", "pwd", "cat", "chmod"],
        correctIndex: 2,
        explanation: "'pwd' (Print Working Directory) exibe o caminho absoluto do diretório atual."
      }
    ],
    finalReview: ["Sei os diretórios /, /home, /root, /etc, /bin?", "Memorizei ls, cd, pwd, cp, mv, rm?", "Sei somar r=4, w=2, x=1?"],
    mindMap: {
      center: "Linux",
      subtitle: "Kernel livre e case-sensitive",
      branches: [
        { label: "Diretórios", items: ["/ = raiz", "/home = usuários", "/root = admin", "/etc = config"], color: "#0B1F3A" },
        { label: "Comandos", items: ["ls (listar) / pwd (caminho)", "cd (entrar) / mkdir (pasta)", "cp / mv / rm / cat"], color: "#C99A2E" },
        { label: "Permissões", items: ["r (read) = 4", "w (write) = 2", "x (execute) = 1"], color: "#1B3D6B" },
        { label: "Diferenças p/ Win", items: ["Case-sensitive", "Barra normal /", "Prompt # (root) / $"], color: "#295287" }
      ],
      formulaOrArticle: "chmod 755 = dono (4+2+1=7), grupo (4+1=5), outros (4+1=5).",
      visualSummary: "Domine raiz '/', diretórios essenciais, comandos curtos e cálculo numérico de permissões."
    }
  },
  {
    id: "inf-word",
    subjectId: "informatica",
    chapter: 3,
    title: "Word",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Extensões .docx/.dotx", "Atalhos em português", "Pincel de formatação", "Quebras e Mala Direta"],
    explanation: [
      "Passo 1 — Conhecendo o Microsoft Word e suas extensões: o Word é o editor de textos do pacote Microsoft Office. Grave as extensões oficiais desde a versão 2007+: .docx (documento padrão), .dotx (modelo de documento), .docm (documento que contém macros — atenção: mais sensível a vírus!), .doc (versões antigas 97–2003) e .rtf (formato simples compatível com outros editores). O Word também exporta diretamente para .pdf.",
      "Passo 2 — A pegadinha eterna dos atalhos em PORTUGUÊS: muitas pessoas erram porque lembram de atalhos em inglês (Ctrl+S salvar). No Word em PORTUGUÊS, os atalhos mudam! Decore: Ctrl+B = SALVAR | Ctrl+S = Sublinhado | Ctrl+N = Negrito | Ctrl+I = Itálico | Ctrl+A = ABRIR arquivo | Ctrl+O = NOVO documento | Ctrl+T = Selecionar TUDO | Ctrl+P = Imprimir | Ctrl+L = Localizar | Ctrl+U = Substituir.",
      "Passo 3 — Alinhamento e cliques rápidos de seleção: alinhamentos: Ctrl+E (Centralizar), Ctrl+J (Justificar — muito usado em ofícios), Ctrl+Q (Esquerda), Ctrl+G (Direita). Cliques do mouse no texto: 1 clique posiciona o cursor; 2 cliques seleciona a palavra; 3 cliques (no texto) seleciona o parágrafo inteiro. Na margem esquerda: 1 clique = linha; 2 cliques = parágrafo; 3 cliques = documento inteiro.",
      "Passo 4 — Pincel de Formatação (muito cobrado): ele copia APENAS a aparência visual (tipo de letra, tamanho, cor, negrito, borda), e NUNCA copia o texto escrito. Com 1 clique no ícone do pincel, você aplica a formatação uma única vez e ele desativa. Com 2 cliques (duplo clique), ele fica 'travado' para aplicar em vários trechos até você apertar ESC ou clicar novamente.",
      "Passo 5 — Quebra de página × Quebra de seção: Ctrl+Enter insere quebra de página simples (apenas empurra o restante do texto para a próxima folha). Já a QUEBRA DE SEÇÃO divide o documento em partes independentes — é obrigatória se você quiser deixar uma página em paisagem (deitada) e outra em retrato (em pé), ou colocar cabeçalhos e numerações diferentes no mesmo arquivo.",
      "Passo 6 — Recursos avançados que caem em concursos: Mala Direta (aba Correspondências) junta um texto modelo com uma lista de nomes/endereços (Excel) para gerar automaticamente centenas de cartas, ofícios ou etiquetas personalizadas. Controlar Alterações (aba Revisão) marca em cor tudo o que foi inserido, apagado ou alterado por cada revisor antes da versão final.",
      "Dica de prova: fique atento à diferença entre Ctrl+C (copia para a Área de Transferência), Ctrl+X (recorta/remove da origem) e Ctrl+Z (desfaz) / Ctrl+R (refaz no Word em PT-BR)."
    ],
    examples: [
      { title: "Quebra de seção × Quebra de página", detail: "Quebra de página só joga o texto para a próxima folha. Quebra de seção permite cabeçalhos, margens ou orientação (retrato/paisagem) diferentes no mesmo arquivo." },
      { title: "Cliques de seleção", detail: "1 clique posiciona; 2 cliques seleciona palavra; 3 cliques seleciona parágrafo." }
    ],
    summary: [
      "Salvar = Ctrl + B | Negrito = Ctrl + N | Sublinhado = Ctrl + S.",
      "Extensão padrão: .docx | Modelo: .dotx | Macro: .docm.",
      "Pincel: 2 cliques trava o recurso para uso múltiplo.",
      "Mala Direta gera cartas/etiquetas personalizadas a partir de lista."
    ],
    examTips: [
      "Controlar Alterações (aba Revisão) destaca em cor quem inseriu, excluiu ou formatou trechos.",
      "Ctrl + Enter insere uma quebra de página rápida."
    ],
    traps: [
      "Achar que Ctrl + S salva no Word em português (Ctrl+S SUBLINHA; quem salva é Ctrl+B!).",
      "Achar que Ctrl + A seleciona tudo (Ctrl+A ABRE arquivo; quem seleciona tudo é Ctrl+T!)."
    ],
    exercises: [
      {
        question: "No Microsoft Word em português, qual combinação de teclas é utilizada para SALVAR o documento atual?",
        options: ["Ctrl + S", "Ctrl + B", "Ctrl + A", "Ctrl + N", "Ctrl + O"],
        correctIndex: 1,
        explanation: "No Word em português, Ctrl + B salva o arquivo, pois Ctrl + S aplica sublinhado."
      }
    ],
    finalReview: ["Acerto Ctrl+B, Ctrl+S, Ctrl+A, Ctrl+O?", "Sei diferenciar quebra de página e de seção?", "Revisei extensões .docx/.dotx/.docm?"],
    mindMap: {
      center: "Microsoft Word",
      subtitle: "Atalhos em PT-BR e recursos de prova",
      branches: [
        { label: "Extensões", items: [".docx (padrão)", ".dotx (modelo)", ".docm (macro)"], color: "#0B1F3A" },
        { label: "Atalhos pegadinha", items: ["Ctrl+B = Salvar", "Ctrl+S = Sublinhar", "Ctrl+O = Novo", "Ctrl+T = Selecionar tudo"], color: "#C99A2E" },
        { label: "Formatação", items: ["Pincel: 2 cliques trava", "Ctrl+J = Justificar", "Ctrl+E = Centralizar"], color: "#1B3D6B" },
        { label: "Layout", items: ["Ctrl+Enter = quebra página", "Seção = orientação mista", "Mala Direta"], color: "#295287" }
      ],
      formulaOrArticle: "Clássica de prova: Word PT-BR → Ctrl+B salva | LibreOffice Writer → Ctrl+S salva.",
      visualSummary: "Memorize a diferença de atalhos entre Word e Writer e o comportamento do Pincel e das quebras."
    }
  },
  {
    id: "inf-excel",
    subjectId: "informatica",
    chapter: 4,
    title: "Excel",
    durationMinutes: 45,
    priority: "Essencial",
    editalSubtopics: ["Referência relativa/absoluta ($)", "Funções SOMA, MÉDIA, SE, CONT.SE", "PROCV", "Operadores e erros"],
    explanation: [
      "Passo 1 — Como o Excel se organiza (do zero): uma pasta de trabalho (.xlsx) contém planilhas formadas por COLUNAS (letras A, B, C...) e LINHAS (números 1, 2, 3...). O cruzamento de uma coluna com uma linha é a CÉLULA (ex.: B3). Toda fórmula ou função SEMPRE começa com o sinal de igual ('='). Sem o '=', o Excel entende apenas como texto.",
      "Passo 2 — Os dois operadores de intervalo que decidem questões: DOIS-PONTOS (:) significa ATÉ (intervalo contínuo). Ex.: A1:A5 pega A1, A2, A3, A4 e A5. PONTO E VÍRGULA (;) significa E (células separadas). Ex.: A1;A5 pega APENAS A1 e A5! Em B1:C2, pegam-se as 4 células do retângulo (B1, B2, C1, C2).",
      "Passo 3 — Ordem de cálculo (precedência matemática): antes de resolver qualquer fórmula, siga sempre esta ordem: (1) Parênteses ( ); (2) Potência ^ ; (3) Multiplicação * e Divisão / (da esquerda para a direita); (4) Soma + e Subtração - . Exemplo clássico: '=2+3*4' resulta em 14 (multiplica primeiro!), e não em 20.",
      "Passo 4 — Referência relativa, absoluta e mista (o cifrão $): relativa (A1) se ajusta automaticamente quando você copia ou arrasta a fórmula. Absoluta ($A$1) trava tanto a coluna A quanto a linha 1. Mista trava apenas uma parte ($A1 trava a coluna; A$1 trava a linha). Regra fácil: o '$' congela apenas o que vem IMEDIATAMENTE depois dele. A tecla F4 alterna entre os 4 tipos.",
      "Passo 5 — Funções numéricas e de contagem: SOMA(intervalo) soma valores; MÉDIA(intervalo) calcula a média aritmética (CUIDADO: ignora células vazias e textos, mas o número ZERO entra na divisão!); MÁXIMO e MÍNIMO trazem os extremos; MAIOR(intervalo; k) e MENOR(intervalo; k) trazem o k-ésimo maior/menor valor; CONT.NÚM conta apenas células com números; CONT.VALORES conta toda célula não vazia (inclui texto).",
      "Passo 6 — Funções lógicas, condicionais e de busca: SE(teste_lógico; se_verdadeiro; se_falso) escolhe um resultado conforme uma condição (ex.: '=SE(A1>=7;\"Aprovado\";\"Revisar\")'). CONT.SE(intervalo; critério) conta quantas células atendem à regra. SOMASE(intervalo; critério; intervalo_soma) soma apenas as que atendem. PROCV(valor_procurado; tabela; coluna; 0) busca um valor na 1ª coluna da tabela e traz o correspondente (o '0' ou FALSO exige correspondência exata).",
      "Passo 7 — Principais códigos de erro do Excel: '###' não é erro de fórmula — apenas a coluna está estreita demais para mostrar o número! '#DIV/0!' = tentativa de dividir por zero. '#NOME?' = nome de função digitado errado ou texto sem aspas. '#VALOR!' = tipo de dado incompatível (ex.: somar texto com número). '#REF!' = célula referenciada foi excluída. '#N/D' = valor não encontrado (comum no PROCV)."
    ],
    examples: [
      { title: "Diferença de : e ;", detail: "Se A1=10, A2=20, A3=30 → =SOMA(A1:A3) dá 60; =SOMA(A1;A3) dá 40." },
      { title: "Precedência matemática", detail: "Ordem: ( ) → ^ (potência) → * e / → + e -. Ex.: =2+3*4 resulta em 14 (e não 20)." }
    ],
    summary: [
      "':' = ATÉ (intervalo contínuo) | ';' = E (células separadas).",
      "$ trava o que vier logo depois (F4 alterna).",
      "CONT.NÚM conta só números; CONT.VALORES conta tudo preenchido.",
      "### significa coluna estreita demais; #DIV/0! divisão por zero; #NOME? erro no nome da função."
    ],
    examTips: [
      "Na função PROCV(valor; tabela; num_coluna; 0), o último argumento '0' ou FALSO exige correspondência EXATA.",
      "Cuidado com MÉDIA: células vazias são IGNORADAS na divisão, mas células com '0' ENTRAM na conta!"
    ],
    traps: [
      "Somar texto ou confundir MAIOR(A1:A5;2) (segundo maior valor) com MÁXIMO.",
      "Confundir a ordem dos argumentos em CONT.SE(intervalo; critério) e SOMASE(intervalo; critério; intervalo_soma)."
    ],
    exercises: [
      {
        question: "Se A1=4, A2=6, A3=10 e A4 estiver vazia, qual será o resultado de =MÉDIA(A1:A4)?",
        options: ["5", "6,67", "20", "4", "Erro #VALOR!"],
        correctIndex: 1,
        explanation: "A função MÉDIA ignora células vazias: soma 4+6+10 = 20 e divide por 3 células preenchidas, resultando em 6,666... (≈ 6,67)."
      }
    ],
    finalReview: ["Sei diferenciar : de ;?", "Domino $, F4 e precedência?", "Revisei CONT.NÚM, CONT.VALORES, SE e PROCV?"],
    mindMap: {
      center: "Microsoft Excel",
      subtitle: "Fórmulas, referências e funções",
      branches: [
        { label: "Operadores", items: [": = ATÉ (contínuo)", "; = E (específicos)", "^ antes de * / antes de + -"], color: "#0B1F3A" },
        { label: "Referências", items: ["A1 (relativa)", "$A$1 (absoluta)", "$A1 / A$1 (mistas)"], color: "#C99A2E" },
        { label: "Funções-chave", items: ["SOMA / MÉDIA / SE", "CONT.NÚM / CONT.VALORES", "CONT.SE / PROCV"], color: "#1B3D6B" },
        { label: "Erros comuns", items: ["### (largura)", "#DIV/0! (div. por zero)", "#NOME? (função errada)"], color: "#8B2635" }
      ],
      formulaOrArticle: "=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)",
      visualSummary: "Sempre cheque se há ':', ';', '$' e células vazias antes de calcular."
    }
  },
  {
    id: "inf-libreoffice",
    subjectId: "informatica",
    chapter: 5,
    title: "LibreOffice",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Writer (.odt)", "Calc (.ods)", "Impress (.odp)", "Comparação com MS Office"],
    explanation: [
      "Passo 1 — Por que concursos municipais cobram LibreOffice: o LibreOffice é uma suíte de escritório gratuita, multiplataforma (funciona em Windows e Linux) e de código aberto. Ela utiliza o padrão aberto OpenDocument Format (ODF), muito adotado por prefeituras e órgãos públicos para economizar em licenças e garantir independência tecnológica.",
      "Passo 2 — Conheça todos os aplicativos e suas extensões (decore o macete): Writer = editor de texto (.odt — T de Texto; modelo .ott), equivalente ao Word. Calc = planilhas (.ods — S de Spreadsheet; modelo .ots), equivalente ao Excel. Impress = apresentações (.odp — P de Presentation), equivalente ao PowerPoint. Base = banco de dados (.odb — B de Base), equivalente ao Access. Draw = desenhos vetoriais (.odg).",
      "Passo 3 — Compatibilidade real: muita gente cai na pegadinha de dizer que o LibreOffice não abre arquivos da Microsoft. ERRADO! Ele abre, edita e salva arquivos nos formatos .docx, .xlsx e .pptx, além de exportar nativamente para PDF mantendo a aparência do documento.",
      "Passo 4 — A inversão clássica de atalhos (Writer × Word): preste muita atenção! No LibreOffice Writer (em português): Ctrl+S = SALVAR | Ctrl+N = NOVO documento | Ctrl+B = NEGRITO | Ctrl+U = SUBLINHADO | Ctrl+A = SELECIONAR TUDO | Ctrl+O = ABRIR. Compare com o Word em PT-BR (Ctrl+B salva, Ctrl+N negrito, Ctrl+S sublinha, Ctrl+O novo). Bancas amam trocar os dois!",
      "Passo 5 — Diferenças do Calc frente ao Excel: a maior parte das fórmulas e funções funciona igual (SOMA, MÉDIA, SE, CONT.SE, PROCV), sempre começando com '=' e separando argumentos por ';'. Atenção aos operadores especiais: no Calc, a união usa '~' (no Excel é ';') e a interseção usa '!' (no Excel é o espaço em branco).",
      "Passo 6 — Referências e formatação no Calc: assim como no Excel, o cifrão '$' trava linha ou coluna (ex.: $A$1), mas para alternar os cifrões no Calc usa-se Shift+F4 (ou F4 em versões recentes compatíveis). Também é possível gerar gráficos, tabelas dinâmicas e aplicar validação de dados.",
      "Dica de revisão rápida: antes da prova, desenhe uma mini-tabela com duas colunas (Word × Writer) contendo apenas Salvar, Novo, Negrito, Sublinhado, Abrir e Selecionar Tudo. Esse único quadro costuma valer 1 questão garantida."
    ],
    examples: [
      { title: "Atalhos Writer × Word", detail: "Salvar: Writer Ctrl+S × Word Ctrl+B. Novo: Writer Ctrl+N × Word Ctrl+O. Negrito: Writer Ctrl+B × Word Ctrl+N." },
      { title: "Exportar para PDF", detail: "Tanto o LibreOffice quanto o MS Office exportam nativamente para PDF mantendo a formatação." }
    ],
    summary: [
      "Writer (.odt) ↔ Word (.docx).",
      "Calc (.ods) ↔ Excel (.xlsx).",
      "Impress (.odp) ↔ PowerPoint (.pptx).",
      "Base (.odb) ↔ Access (.accdb)."
    ],
    examTips: [
      "Decore o 'S' de ODF: odT = Texto, odS = Spreadsheet (planilha), odP = Presentation, odB = Base.",
      "No Calc, o operador '~' une intervalos e '!' faz interseção de células (no Excel a interseção é o espaço!)."
    ],
    traps: [
      "Trocar atalho Ctrl+N do Writer (NOVO documento) pelo do Word (negrito).",
      "Dizer que o LibreOffice não abre arquivos .docx ou .xlsx (ele abre e salva nesses formatos)."
    ],
    exercises: [
      {
        question: "Qual é a extensão padrão de arquivos salvos no LibreOffice Calc?",
        options: [".odt", ".odp", ".ods", ".xlsx", ".odb"],
        correctIndex: 2,
        explanation: "A extensão nativa de planilhas do LibreOffice Calc é .ods (OpenDocument Spreadsheet)."
      }
    ],
    finalReview: ["Sei todas as extensões .odt, .ods, .odp, .odb?", "Decorei inversão de Ctrl+N, B e S?"],
    mindMap: {
      center: "LibreOffice (ODF)",
      subtitle: "Suíte livre para órgãos públicos",
      branches: [
        { label: "Aplicativos", items: ["Writer → Texto (.odt)", "Calc → Planilha (.ods)", "Impress → Slide (.odp)"], color: "#0B1F3A" },
        { label: "Atalhos Writer", items: ["Ctrl+S = Salvar", "Ctrl+N = Novo", "Ctrl+B = Negrito"], color: "#C99A2E" },
        { label: "Calc vs Excel", items: ["Mesma lógica de funções", "Interseção Calc = !", "Interseção Excel = espaço"], color: "#1B3D6B" },
        { label: "Compatibilidade", items: ["Código aberto", "Abre .docx/.xlsx/.pptx", "Exporta PDF nativo"], color: "#295287" }
      ],
      formulaOrArticle: "ODT = Texto | ODS = Spreadsheet | ODP = Presentation | ODB = Banco",
      visualSummary: "Compare sempre extensões e a inversão clássica de atalhos com o MS Office."
    }
  },
  {
    id: "inf-internet",
    subjectId: "informatica",
    chapter: 6,
    title: "Internet",
    durationMinutes: 30,
    priority: "Média",
    editalSubtopics: ["Protocolos HTTP/HTTPS/FTP", "URL e DNS", "Internet × Intranet × Extranet", "Nuvem"],
    explanation: [
      "Passo 1 — Internet, Intranet e Extranet (cai sempre!): Internet é a rede mundial PÚBLICA de computadores conectada pela pilha de protocolos TCP/IP. Intranet é uma rede PRIVADA interna de uma instituição (ex.: sistema interno da Prefeitura/Guarda), acessível apenas por funcionários autorizados — atenção: ela usa as MESMAS tecnologias e protocolos da Internet (HTTP, navegador, e-mail). Extranet é a extensão controlada da intranet para pessoas EXTERNAS autorizadas (ex.: fornecedor, parceiro ou agente em campo acessando via login/VPN).",
      "Passo 2 — Entenda uma URL (endereço da web): em 'https://www.imperatriz.ma.gov.br:443/noticias?id=10', temos: protocolo (https), subdomínio/domínio (www.imperatriz.ma.gov.br — onde '.gov.br' indica governo federal/estadual/municipal no Brasil), porta (443, opcional quando é padrão), caminho/recurso (/noticias) e parâmetros (?id=10).",
      "Passo 3 — Protocolos essenciais e portas padrão: HTTP (porta 80) transfere páginas web em texto aberto (sem criptografia). HTTPS (porta 443) é o HTTP sobre TLS/SSL — cria canal criptografado que protege os dados em trânsito contra interceptação. FTP (portas 20/21) transfere arquivos entre cliente e servidor. SSH (porta 22) faz acesso remoto seguro em linha de comando.",
      "Passo 4 — DNS × DHCP (não confunda nunca!): o DNS (porta 53) funciona como a 'lista telefônica da internet' — converte nomes fáceis (imperatriz.ma.gov.br) em endereços IP numéricos (ex.: 177.x.x.x) para o computador achar o servidor. Já o DHCP entrega automaticamente configurações de rede (IP, máscara, gateway e DNS) para os dispositivos que se conectam à rede.",
      "Passo 5 — O que o cadeado do HTTPS realmente garante (pegadinha famosa): o cadeado ao lado do endereço indica que a comunicação entre seu navegador e o servidor está CRIPTOGRAFADA (confidencialidade e integridade no trajeto). Ele NÃO garante que o site ou loja seja honesto ou livre de golpe — golpistas também criam sites falsos com HTTPS!",
      "Passo 6 — Computação em Nuvem (Cloud Computing): é o uso de recursos computacionais sob demanda pela internet, pagando pelo uso. Os 3 modelos clássicos de serviço: IaaS (Infraestrutura como Serviço — servidores virtuais, discos, rede); PaaS (Plataforma como Serviço — ambiente pronto para programadores publicarem sistemas); SaaS (Software como Serviço — aplicativo pronto para o usuário final, como Gmail, Google Docs e Microsoft 365).",
      "Passo 7 — Modelos de implantação na nuvem: Pública (compartilhada pela internet, ex.: AWS/Google Cloud), Privada (exclusiva de uma organização), Comunitária (compartilhada por órgãos com mesma finalidade, ex.: segurança pública) e Híbrida (combina nuvem privada com pública)."
    ],
    examples: [
      { title: "HTTP × HTTPS", detail: "O 'S' de HTTPS indica comunicação criptografada (TLS/SSL), garantindo confidencialidade e integridade — mas não impede golpes em sites falsos!" },
      { title: "DNS na prática", detail: "Quando você digita 'imperatriz.ma.gov.br', o DNS converte o nome em um endereço IP numérico para localizar o servidor." }
    ],
    summary: [
      "Internet (pública) × Intranet (privada interna) × Extranet (acesso externo restrito).",
      "DNS traduz nome ↔ IP.",
      "HTTPS (porta 443) = HTTP + criptografia TLS.",
      "Nuvem: SaaS (app pronto), PaaS (plataforma), IaaS (infraestrutura)."
    ],
    examTips: [
      "Cuidado: cadeado do HTTPS NÃO garante que a loja/site seja idôneo — apenas que a conexão até ele está criptografada!",
      "URL contém protocolo + domínio + caminho + parâmetros."
    ],
    traps: [
      "Dizer que a Intranet só funciona sem internet ou que usa protocolos diferentes da Internet.",
      "Confundir DHCP (distribui IP automático) com DNS (resolve nome em IP)."
    ],
    exercises: [
      {
        question: "Qual serviço/protocolo é responsável por traduzir nomes de domínio (ex.: www.imperatriz.ma.gov.br) em endereços IP?",
        options: ["FTP", "SMTP", "DNS", "DHCP", "POP3"],
        correctIndex: 2,
        explanation: "O DNS (Domain Name System) funciona como uma 'lista telefônica' da internet, convertendo nomes amigáveis em endereços IP."
      }
    ],
    finalReview: ["Diferencio Internet/Intranet/Extranet?", "Decorei portas 80, 443, 53, 21?", "Entendi SaaS × PaaS × IaaS?"],
    mindMap: {
      center: "Internet e Protocolos",
      subtitle: "Web, nuvem e redes corporativas",
      branches: [
        { label: "Tipos de rede", items: ["Internet: pública", "Intranet: privada interna", "Extranet: externo restrito"], color: "#0B1F3A" },
        { label: "Protocolos web", items: ["HTTP (80) / HTTPS (443)", "DNS (53): nome ↔ IP", "FTP (20/21) / SSH (22)"], color: "#C99A2E" },
        { label: "Nuvem", items: ["SaaS: software pronto", "PaaS: plataforma dev", "IaaS: infra/servidores"], color: "#1B3D6B" },
        { label: "URL", items: ["protocolo://domínio/caminho", "HTTPS usa TLS"], color: "#295287" }
      ],
      formulaOrArticle: "DNS = Nome ↔ IP | DHCP = Entrega IP automático",
      visualSummary: "Domine os 3 escopos de rede, a função dos protocolos e o que o cadeado HTTPS realmente garante."
    }
  },
  {
    id: "inf-navegadores",
    subjectId: "informatica",
    chapter: 7,
    title: "Navegadores",
    durationMinutes: 25,
    priority: "Média",
    editalSubtopics: ["Chrome, Edge e Firefox", "Navegação anônima", "Cookies e cache", "Atalhos de abas"],
    explanation: [
      "Passo 1 — O que é um navegador (browser): é o programa que interpreta código da web (HTML, CSS, JavaScript) e exibe sites para você. Os mais cobrados em provas são Google Chrome, Mozilla Firefox e Microsoft Edge. Não confunda navegador (programa local) com mecanismo de busca (site como Google ou Bing que indexa páginas).",
      "Passo 2 — Atalhos universais de navegação (funcionam nos 3 navegadores): Ctrl + T = abre nova aba; Ctrl + N = abre nova janela; Ctrl + W ou Ctrl + F4 = fecha a aba atual; Ctrl + Shift + T = reabre a última aba fechada (salva vidas!); Ctrl + D = adiciona aos Favoritos; Ctrl + H = abre o Histórico; Ctrl + J = abre Downloads; Ctrl + F = busca palavra na página; F5 = recarrega (Ctrl + F5 recarrega ignorando o cache).",
      "Passo 3 — Atalho da janela anônima/privada (diferença importante): no Google Chrome e no Microsoft Edge, usa-se Ctrl + Shift + N. Já no Mozilla Firefox, usa-se Ctrl + Shift + P (pois Ctrl+Shift+N no Firefox reabre uma janela fechada!).",
      "Passo 4 — O que a navegação anônima FAZ e NÃO FAZ: ao fechar todas as janelas anônimas, o navegador APAGA os rastros LOCAIS daquela sessão: histórico de sites visitados, cookies, cache e dados digitados em formulários. MAS ela NÃO esconde sua navegação do seu provedor de internet, do administrador da rede da empresa/prefeitura nem dos sites que você acessa! Aba anônima NÃO é VPN e NÃO protege contra vírus.",
      "Passo 5 — O que PERMANECE após fechar a aba anônima (questão campeã!): arquivos que você baixou (Downloads) e endereços salvos nos Favoritos CONTINUAM gravados no computador após fechar a janela anônima.",
      "Passo 6 — Cookies × Cache (não confunda): Cookies são pequenos arquivos de texto gravados pelo site no seu computador para lembrar quem você é (login ativo, idioma, carrinho de compras, preferências). Cache guarda cópias temporárias de imagens e arquivos estáticos do site para que a página carregue mais rápido da próxima vez que você visitá-la.",
      "Dica de prova: extensões/complementos ficam desativados por padrão na janela anônima, mas podem ser autorizados manualmente nas configurações do navegador."
    ],
    examples: [
      { title: "Atalho de aba anônima", detail: "Chrome e Edge: Ctrl + Shift + N. Firefox: Ctrl + Shift + P." },
      { title: "Favoritos vs Histórico", detail: "Ctrl + D adiciona aos Favoritos; Ctrl + H abre o Histórico; Ctrl + J abre Downloads." }
    ],
    summary: [
      "Ctrl+T nova aba | Ctrl+Shift+T reabre última fechada.",
      "Anônima não deixa rastro LOCAL após fechar, mas não torna você invisível na rede.",
      "Downloads feitos em aba anônima PERMANECEM no computador.",
      "Cookies guardam sessão/preferências; cache acelera carregamento."
    ],
    examTips: [
      "Questões sempre cobram: 'favoritos criados na janela anônima permanecem salvos?' → SIM! Favoritos e downloads ficam salvos."
    ],
    traps: [
      "Afirmar que a navegação anônima substitui uma VPN ou impede monitoramento do firewall corporativo.",
      "Dizer que Ctrl+Shift+N abre anônima no Firefox (no Firefox abre com Ctrl+Shift+P!)."
    ],
    exercises: [
      {
        question: "Ao utilizar a janela anônima do Google Chrome, qual informação é efetivamente preservada no computador após fechar todas as janelas anônimas?",
        options: ["Histórico de sites visitados.", "Cookies da sessão anônima.", "Arquivos baixados (downloads) e favoritos salvos.", "Dados digitados em formulários web.", "Cache de imagens da sessão."],
        correctIndex: 2,
        explanation: "A navegação anônima apaga histórico, cookies, cache e formulários locais ao fechar, mas mantém favoritos adicionados e arquivos baixados."
      }
    ],
    finalReview: ["Sei os atalhos Ctrl+T, Shift+T, D, H, J?", "Domino o que a aba anônima faz e NÃO faz?"],
    mindMap: {
      center: "Navegadores Web",
      subtitle: "Chrome, Firefox e Edge",
      branches: [
        { label: "Atalhos comuns", items: ["Ctrl+T: nova aba", "Ctrl+Shift+T: reabrir", "Ctrl+D: favorito", "Ctrl+H / J: hist./down."], color: "#0B1F3A" },
        { label: "Janela Anônima", items: ["Chrome/Edge: Ctrl+Shift+N", "Firefox: Ctrl+Shift+P", "Não oculta do provedor!"], color: "#C99A2E" },
        { label: "Armazenamento", items: ["Cookies: sessão/preferência", "Cache: acelera páginas", "Downloads ficam salvos"], color: "#1B3D6B" },
        { label: "Dica de prova", items: ["Anônima ≠ VPN", "Favoritos permanecem"], color: "#8B2635" }
      ],
      visualSummary: "Lembre: aba anônima protege só o computador local, nunca a rede externa."
    }
  },
  {
    id: "inf-email",
    subjectId: "informatica",
    chapter: 8,
    title: "E-mail",
    durationMinutes: 25,
    priority: "Média",
    editalSubtopics: ["SMTP, POP3 e IMAP", "Campos Para, Cc e Cco", "Webmail vs Cliente", "Anexos e spam"],
    explanation: [
      "Passo 1 — Como o e-mail funciona (analogia simples): pense no correio eletrônico como uma agência de correios digital. Você escreve a carta, usa um protocolo para ENVIAR até o servidor, e o destinatário usa outro protocolo para RECEBER/LER no computador ou celular dele. Há duas formas de acesso: Webmail (pelo navegador, como Gmail) e Cliente de e-mail (programa instalado, como Outlook ou Thunderbird).",
      "Passo 2 — Os 3 protocolos obrigatórios (decore o macete): SMTP = ENVIA e-mails ('Sua Mensagem Tá Partindo!'; portas seguras 465/587). POP3 = RECEBE mensagens e, por padrão, baixa para o computador e APAGA do servidor — ideal para quem lê em apenas 1 computador (porta segura 995). IMAP = RECEBE e MANTÉM tudo sincronizado no servidor — se você lê no celular, já aparece como lido no computador (porta segura 993).",
      "Passo 3 — Campos de destinatários (Para, Cc e Cco): 'Para' = destinatário principal (visível para todos). 'Cc' (Cópia carbono) = pessoas que recebem cópia apenas para ciência (TAMBÉM visíveis para todos!). 'Cco' (Cópia carbono oculta) = destinatários sigilosos: ninguém vê quem está no Cco, nem mesmo outra pessoa que também está no campo Cco!",
      "Passo 4 — Cenário real de 'Responder a todos' com Cco: imagine que Ana enviou um e-mail com Bruno em 'Para', Carla em 'Cc' e Diego/Eva em 'Cco'. Se Bruno clicar em 'Responder a todos', a resposta vai apenas para Ana e Carla (ele nem sabe que Diego e Eva receberam!). Se Diego (que está oculto) responder apenas a Ana, Eva continua sem saber de Diego.",
      "Passo 5 — Estrutura de um endereço de e-mail e regras: sempre segue 'usuario@dominio' (ex.: 'ouvidoria@imperatriz.ma.gov.br'). O símbolo '@' (arroba) separa o nome da conta (antes) do domínio/servidor (depois). Não pode conter espaços nem dois '@' no mesmo endereço.",
      "Passo 6 — Anexos, spam e segurança no e-mail: cuidado ao abrir anexos executáveis (.exe, .bat, .scr, .js) ou documentos com macros (.docm) de remetentes desconhecidos — são portas clássicas para malwares e ransomware. Spam é o envio em massa de mensagens não solicitadas; phishing usa e-mails falsos fingindo ser bancos ou órgãos públicos para roubar senhas.",
      "Dica de prova: lembre que enviar uma mensagem usando POP3 ou IMAP é impossível — eles servem apenas para recebimento/leitura; o envio sempre passa pelo SMTP."
    ],
    examples: [
      { title: "SMTP / POP3 / IMAP", detail: "Portas típicas seguras: SMTP (465/587), IMAP (993), POP3 (995)." },
      { title: "Caso clássico de Cco", detail: "Ana envia para Bruno (Para), Carla (Cc) e Diego/Eva (Cco). Diego NÃO vê Eva; Bruno e Carla não veem Diego nem Eva." }
    ],
    summary: [
      "SMTP = ENVIA | POP3 e IMAP = RECEBEM.",
      "POP3 baixa para o PC (pode apagar no servidor) | IMAP sincroniza no servidor.",
      "Cco oculta quem está lá de todos os demais (inclusive de outros Cco).",
      "Webmail usa navegador; cliente de e-mail é programa instalado (Thunderbird, Outlook)."
    ],
    examTips: [
      "O campo 'Cc' é totalmente visível ao destinatário em 'Para'. Não confunda com sigilo!"
    ],
    traps: [
      "Afirmar que pessoas listadas no campo Cco conseguem ver umas às outras.",
      "Trocar a função do SMTP (envio) com POP3/IMAP (recebimento)."
    ],
    exercises: [
      {
        question: "Qual protocolo de correio eletrônico permite acessar e manter os e-mails sincronizados diretamente no servidor a partir de múltiplos dispositivos?",
        options: ["SMTP", "POP3", "IMAP", "FTP", "HTTP"],
        correctIndex: 2,
        explanation: "O IMAP mantém as mensagens e pastas no servidor, sincronizando leitura/exclusão entre celular, tablet e computador."
      }
    ],
    finalReview: ["SMTP envia, POP3/IMAP recebem?", "Domino regras de visibilidade do Cco?"],
    mindMap: {
      center: "E-mail",
      subtitle: "Protocolos e destinatários",
      branches: [
        { label: "Protocolos", items: ["SMTP = Enviar", "POP3 = Receber/Baixar", "IMAP = Sincronizar"], color: "#0B1F3A" },
        { label: "Campos", items: ["Para: visível", "Cc: cópia visível", "Cco: totalmente oculto"], color: "#C99A2E" },
        { label: "Formas de acesso", items: ["Webmail (navegador)", "Cliente (Outlook/Thunderbird)"], color: "#1B3D6B" },
        { label: "Regra do Cco", items: ["Cco não vê outro Cco", "Responder a todos não expõe Cco"], color: "#8B2635" }
      ],
      formulaOrArticle: "SMTP = Sua Mensagem Tá Partindo | IMAP = Mantém no servidor",
      visualSummary: "Envio = SMTP; recebimento sincronizado = IMAP; sigilo de destinatário = Cco."
    }
  },
  {
    id: "inf-redes",
    subjectId: "informatica",
    chapter: 9,
    title: "Redes de computadores",
    durationMinutes: 30,
    priority: "Média",
    editalSubtopics: ["LAN, MAN e WAN", "Topologias", "Hub, Switch e Roteador", "IP e VPN"],
    explanation: [
      "Passo 1 — Classificação por tamanho geográfico (da menor para a maior): PAN (Personal Area Network — alcance pessoal de poucos metros, ex.: fone Bluetooth ou smartwatch). LAN (Local Area Network — rede local de uma casa, escola, base da Guarda ou prédio). MAN (Metropolitan Area Network — conecta vários prédios dentro de uma mesma cidade/região metropolitana). WAN (Wide Area Network — longa distância entre cidades, estados ou países; a Internet é a maior WAN do mundo).",
      "Passo 2 — Equipamentos ativos de rede (diferença cobrada sempre): HUB (equipamento antigo/burro — recebe um dado e retransmite em broadcast para TODAS as portas, gerando lentidão e colisões). SWITCH (comutador inteligente — analisa o endereço físico MAC e entrega o quadro SOMENTE na porta do destinatário correto; opera na camada 2 – Enlace). ROTEADOR (interliga redes diferentes e escolhe a melhor rota usando o endereço lógico IP; opera na camada 3 – Rede).",
      "Passo 3 — Endereço IP × Endereço MAC: o MAC é o endereço físico gravado de fábrica na placa de rede (48 bits, formato hexadecimal, ex.: 00:1A:2B:3C:4D:5E). O IP é o endereço lógico usado para localizar o dispositivo na rede/internet. IPv4 usa 32 bits (ex.: 192.168.0.10, cerca de 4,3 bilhões de endereços, já esgotado). IPv6 usa 128 bits (representado em hexadecimal), criado para resolver o esgotamento do IPv4.",
      "Passo 4 — Topologias físicas mais cobradas: Barramento (todos ligados em um único cabo central — se ele romper, a rede inteira para). Anel (dados circulam em ciclo fechado). Estrela (mais usada hoje: todos os PCs ligam-se a um ponto central, normalmente um Switch — se um cabo de estação quebrar, só aquela estação para!). Malha (vários caminhos redundantes, alta tolerância a falhas).",
      "Passo 5 — Meios de transmissão: par trançado (cabo de rede comum, ex.: Cat5e/Cat6, sofre menos interferência por ter fios trançados), fibra óptica (transmite pulsos de luz, altíssima velocidade, imune a interferência eletromagnética e ideal para longas distâncias) e sem fio/Wi-Fi (ondas de rádio, exige criptografia forte como WPA2/WPA3).",
      "Passo 6 — O que é VPN (muito cobrada em Segurança Pública): VPN (Virtual Private Network / Rede Privada Virtual) cria um 'túnel criptografado' por dentro da internet pública. Isso permite que um servidor público ou agente em campo acesse a rede interna da corporação com segurança, como se estivesse fisicamente conectado lá dentro.",
      "Dica de prova: sempre que ler 'interliga redes diferentes' ou 'endereço IP', pense em Roteador. Se ler 'entrega seletiva por endereço físico/MAC', pense em Switch. Se ler 'retransmite para todos', pense em Hub."
    ],
    examples: [
      { title: "Topologia Estrela", detail: "Todos os computadores ligam-se a um ponto central (Switch). Se um cabo de estação romper, o resto da rede continua funcionando." },
      { title: "IPv4 × IPv6", detail: "IPv4 tem 32 bits (ex.: 192.168.0.1); IPv6 tem 128 bits em hexadecimal para suprir o esgotamento de endereços." }
    ],
    summary: [
      "PAN < LAN < MAN < WAN.",
      "Hub = broadcast (todas as portas) | Switch = MAC | Roteador = IP.",
      "VPN = túnel seguro criptografado sobre rede pública.",
      "IPv4 (32 bits) × IPv6 (128 bits)."
    ],
    examTips: [
      "Em provas de segurança pública, VPN e firewall caem juntos: firewall filtra tráfego, VPN criptografa o túnel de comunicação."
    ],
    traps: [
      "Dizer que o Switch usa endereço IP por padrão para encaminhar quadros (ele usa MAC!).",
      "Confundir topologia Barramento (falha no cabo central para tudo) com Estrela."
    ],
    exercises: [
      {
        question: "Qual equipamento de rede encaminha dados seletivamente apenas para a porta de destino com base no endereço físico (MAC)?",
        options: ["Hub", "Repetidor", "Switch", "Modem dial-up", "Patch panel"],
        correctIndex: 2,
        explanation: "O Switch opera normalmente na camada 2 (Enlace) e utiliza endereços MAC para entregar os quadros somente ao destinatário."
      }
    ],
    finalReview: ["Diferencio PAN/LAN/MAN/WAN?", "Sei Hub × Switch × Roteador?", "Memorizei IPv4 (32 bits) e IPv6 (128 bits)?"],
    mindMap: {
      center: "Redes de Computadores",
      subtitle: "Escopos, ativos e endereçamento",
      branches: [
        { label: "Abrangência", items: ["PAN: pessoal", "LAN: local/prédio", "MAN: cidade", "WAN: país/Internet"], color: "#0B1F3A" },
        { label: "Equipamentos", items: ["Hub: manda p/ todos", "Switch: usa MAC", "Roteador: usa IP"], color: "#C99A2E" },
        { label: "Endereços", items: ["IPv4: 32 bits", "IPv6: 128 bits", "MAC: físico (48 bits)"], color: "#1B3D6B" },
        { label: "Proteção", items: ["VPN: túnel criptografado", "Estrela: ponto central"], color: "#295287" }
      ],
      visualSummary: "Hub espalha, Switch entrega por MAC, Roteador interliga redes por IP."
    }
  },
  {
    id: "inf-seguranca",
    subjectId: "informatica",
    chapter: 10,
    title: "Segurança da informação",
    durationMinutes: 40,
    priority: "Essencial",
    editalSubtopics: ["Pilares CID", "Criptografia e assinatura digital", "Firewall", "Engenharia social e phishing"],
    explanation: [
      "Passo 1 — Os 5 princípios da Segurança da Informação (C-I-D-A-N): a tríade clássica é CID, mais dois complementares muito cobrados. (1) CONFIDENCIALIDADE: somente pessoas autorizadas leem a informação (garantida por criptografia e controle de acesso). (2) INTEGRIDADE: a informação não foi alterada de forma indevida no trajeto ou armazenamento (garantida por função hash). (3) DISPONIBILIDADE: os dados e sistemas estão acessíveis quando você precisa (garantida por backup, nobreak e redundância). (4) AUTENTICIDADE: garante a identidade real de quem enviou. (5) NÃO REPÚDIO (irretratabilidade): impede o autor de negar depois que foi ele quem assinou ou enviou.",
      "Passo 2 — Criptografia simétrica × assimétrica: na SIMÉTRICA, existe apenas UMA única chave secreta para cifrar e decifrar (é muito rápida, mas tem o desafio de compartilhar a chave em segurança; ex.: AES). Na ASSIMÉTRICA, cada usuário tem um PAR de chaves ligadas matematicamente: uma PÚBLICA (pode divulgar para todos) e uma PRIVADA (segredo absoluto do dono); ex.: RSA.",
      "Passo 3 — Como usar as chaves na prática (não erre nunca!): para enviar uma mensagem SIGILOSA (confidencialidade) para Maria, você cifra usando a CHAVE PÚBLICA DE MARIA — assim, apenas Maria consegue abrir com a chave privada dela! Já para ASSINAR digitalmente um documento seu, você usa a SUA CHAVE PRIVADA — assim, qualquer pessoa confere com a sua chave pública.",
      "Passo 4 — Assinatura digital (questão campeã de banca): é gerada aplicando uma função hash (resumo único do arquivo) + cifrando esse hash com a chave PRIVADA do remetente. Ela garante: Autenticidade, Integridade e Não Repúdio. CUIDADO: a assinatura digital NÃO garante confidencialidade (sigilo) sozinha, pois o texto pode continuar legível!",
      "Passo 5 — Firewall (parede de fogo): é uma barreira de segurança (hardware ou software) que fica entre redes (ex.: rede interna e internet) e filtra o tráfego com base em regras de IPs, portas e protocolos. Atenção: firewall NÃO detecta nem remove vírus que já estejam dentro de um arquivo baixado ou em um pendrive — quem faz isso é o antivírus.",
      "Passo 6 — Autenticação em múltiplos fatores (2FA/MFA): combina ao menos duas categorias diferentes: (a) algo que você sabe (senha/PIN); (b) algo que você tem (celular/token/cartão); (c) algo que você é (biometria digital, facial ou íris). Duas senhas diferentes continuam sendo apenas UM fator!",
      "Passo 7 — Engenharia social: é o ataque que explora o elo mais fraco da segurança — o ser humano! O golpista usa urgência, medo ou falsa autoridade (e-mails de phishing, ligações falsas de suporte técnico, SMS de falso bloqueio) para convencer a própria vítima a entregar a senha ou clicar em um link malicioso."
    ],
    examples: [
      { title: "Assinatura digital", detail: "Usa a chave PRIVADA do remetente para assinar; qualquer um confere com a chave PÚBLICA. Garante autenticidade, integridade e não repúdio (NÃO garante confidencialidade sozinha!)." },
      { title: "Engenharia social", detail: "Golpe baseado na manipulação psicológica da vítima (ex.: ligação falsa do banco ou e-mail urgente de phishing)." }
    ],
    summary: [
      "C-I-D-A-N: Confidencialidade, Integridade, Disponibilidade, Autenticidade, Não repúdio.",
      "Assinatura digital = hash + chave privada (NÃO dá sigilo).",
      "Criptografia simétrica (1 chave) × assimétrica (par pública/privada).",
      "Firewall filtra conexões; antivírus combate malwares."
    ],
    examTips: [
      "Questão clássica: 'a assinatura digital garante confidencialidade?' → NÃO! Só integridade, autenticidade e não repúdio."
    ],
    traps: [
      "Trocar chave pública/privada na assinatura digital (para assinar usa-se a PRIVADA; para cifrar mensagem sigilosa ao destinatário, usa-se a PÚBLICA do destinatário)."
    ],
    exercises: [
      {
        question: "Qual princípio da Segurança da Informação assegura que o autor de uma mensagem assinada digitalmente não possa negar sua autoria posteriormente?",
        options: ["Disponibilidade.", "Confidencialidade.", "Não repúdio (irretratabilidade).", "Elasticidade.", "Redundância."],
        correctIndex: 2,
        explanation: "O não repúdio (irretratabilidade) impede que o remetente negue ter enviado ou assinado determinado documento digital."
      }
    ],
    finalReview: ["Domino C-I-D + A + N?", "Acerto uso das chaves pública e privada?", "Sei o que o firewall faz e não faz?"],
    mindMap: {
      center: "Segurança da Informação",
      subtitle: "Pilares CID, criptografia e defesas",
      branches: [
        { label: "Pilares (C-I-D-A-N)", items: ["Confidencialidade (sigilo)", "Integridade (não alterado)", "Disponibilidade (sempre on)", "Autenticidade / Não repúdio"], color: "#0B1F3A" },
        { label: "Assinatura digital", items: ["Assina: chave PRIVADA", "Confere: chave PÚBLICA", "Sem sigilo próprio"], color: "#C99A2E" },
        { label: "Criptografia", items: ["Simétrica: 1 chave", "Assimétrica: par de chaves", "Hash: resumo p/ integridade"], color: "#1B3D6B" },
        { label: "Controles", items: ["Firewall: filtra rede", "2FA: múltiplos fatores", "Anti-phishing: atenção"], color: "#295287" }
      ],
      formulaOrArticle: "Criptografar p/ Maria = chave pública de Maria | Assinar = minha chave privada.",
      visualSummary: "C=criptografia, I=hash, D=backup, N=assinatura digital."
    }
  },
  {
    id: "inf-malwares",
    subjectId: "informatica",
    chapter: 11,
    title: "Vírus e malwares",
    durationMinutes: 35,
    priority: "Essencial",
    editalSubtopics: ["Vírus × Worm × Trojan", "Ransomware", "Spyware/Keylogger", "Botnet, Rootkit e Phishing"],
    explanation: [
      "Passo 1 — O que é Malware: malware (malicious software) é o termo geral para qualquer programa feito para causar dano, roubar dados, espionar ou invadir sistemas. Muita gente chama tudo de 'vírus', mas na prova de concurso você precisa saber a diferença exata entre cada tipo!",
      "Passo 2 — Os 3 clássicos que mais caem (Vírus × Worm × Trojan): VÍRUS precisa de um arquivo hospedeiro (ex.: .exe, documento com macro) e da ação humana (abrir ou executar) para infectar e se propagar. WORM (verme) é autossuficiente: NÃO precisa de hospedeiro nem de clique humano para se espalhar — replica-se automaticamente pela rede explorando falhas! TROJAN (Cavalo de Troia) vem disfarçado de programa útil/legítimo (jogo, ativador, planilha); quando executado, abre espaço para ações maliciosas — atenção: Trojan NÃO se autorreplica!",
      "Passo 3 — Ransomware (o mais temido hoje): vem de 'ransom' (resgate). Ele invade o computador ou rede, CRIPTOGRAFA os arquivos da vítima deixando tudo inacessível e cobra resgate (geralmente em criptomoedas) para entregar a chave. A melhor defesa NÃO é pagar o resgate — é manter backups desconectados (offline / regra 3-2-1) e sistema atualizado.",
      "Passo 4 — Spywares (os programas espiões): coletam informações sigilosas sem autorização e enviam ao invasor. Subtipos mais cobrados: KEYLOGGER (registra tudo o que é digitado no teclado, como senhas); SCREENLOGGER (captura imagens da tela e a posição do mouse para vencer teclados virtuais de banco); ADWARE (exibe propagandas intrusivas — pode ser legítimo em apps grátis ou malicioso quando rastreia você).",
      "Passo 5 — Bot, Botnet, Backdoor e Rootkit: BOT é o computador infectado transformado em 'zumbi' controlado remotamente; várias máquinas zumbis formam uma BOTNET (usada em ataques de negação de serviço DDoS para derrubar sites). BACKDOOR ('porta dos fundos') permite que o invasor volte a entrar no sistema depois sem passar por senha. ROOTKIT é um conjunto de ferramentas feito para ESCONDER a presença do invasor e dos malwares do sistema operacional e do antivírus.",
      "Passo 6 — Golpes da web (Phishing × Pharming × Sniffer): PHISHING usa isca psicológica (e-mail, SMS ou site falso) para enganar a vítima. PHARMING é mais sofisticado: envenena o DNS ou arquivo 'hosts' para que, mesmo você digitando o endereço certo do banco, seja redirecionado automaticamente para o site falso! SNIFFER é um interceptador que 'fareja' pacotes trafegando na rede (especialmente em Wi-Fi público sem criptografia).",
      "Resumo de bolso para memorizar: hospedeiro = Vírus | sozinho na rede = Worm | disfarce sem replicar = Trojan | sequestro/resgate = Ransomware | teclado = Keylogger | esconde invasão = Rootkit."
    ],
    examples: [
      { title: "Bot e Botnet", detail: "Computador infectado vira 'zumbi' controlado remotamente; uma rede de zumbis forma uma Botnet, usada em ataques DDoS." },
      { title: "Phishing × Pharming", detail: "Phishing = isca/mensagem falsa (e-mail, SMS). Pharming = envenena DNS/arquivo hosts para redirecionar automaticamente ao site falso." }
    ],
    summary: [
      "Vírus = precisa de hospedeiro e execução.",
      "Worm = propaga-se sozinho pela rede.",
      "Trojan = presente enganoso (não se autorreplica).",
      "Ransomware = criptografa e pede resgate (melhor defesa: backup offline!)."
    ],
    examTips: [
      "Contra ransomware, a defesa mais eficaz é manter cópias de backup desconectadas (offline / regra 3-2-1)."
    ],
    traps: [
      "Dizer que o Cavalo de Troia (Trojan) se multiplica sozinho pela rede (quem faz isso é o Worm!).",
      "Confundir Keylogger (teclado) com Screenlogger (tela/cliques)."
    ],
    exercises: [
      {
        question: "Qual tipo de malware criptografa os arquivos do computador da vítima e exige pagamento de resgate para fornecer a chave de recuperação?",
        options: ["Adware.", "Keylogger.", "Ransomware.", "Worm.", "Sniffer."],
        correctIndex: 2,
        explanation: "Ransomware (ransom = resgate) torna os dados inacessíveis via criptografia e cobra resgate para liberá-los."
      }
    ],
    finalReview: ["Diferencio Vírus × Worm × Trojan?", "Sei o que é Ransomware, Spyware e Rootkit?", "Diferencio Phishing de Pharming?"],
    mindMap: {
      center: "Vírus e Malwares",
      subtitle: "Tipos clássicos cobrados em concurso",
      branches: [
        { label: "Propagação", items: ["Vírus: precisa hospedeiro", "Worm: sozinho pela rede", "Trojan: disfarçado, não replica"], color: "#8B2635" },
        { label: "Espionagem", items: ["Spyware (geral)", "Keylogger (teclas)", "Screenlogger (tela/mouse)"], color: "#0B1F3A" },
        { label: "Extorsão e ocultação", items: ["Ransomware: sequestra dados", "Rootkit: esconde invasão", "Backdoor: porta dos fundos"], color: "#C99A2E" },
        { label: "Golpes web", items: ["Phishing: isca falsa", "Pharming: altera DNS", "Botnet: zumbis (DDoS)"], color: "#1B3D6B" }
      ],
      visualSummary: "Hospedeiro = Vírus | Sozinho = Worm | Disfarce = Trojan | Resgate = Ransomware."
    }
  },
  {
    id: "inf-backup",
    subjectId: "informatica",
    chapter: 12,
    title: "Backup",
    durationMinutes: 25,
    priority: "Alta",
    editalSubtopics: ["Completo/Full", "Incremental", "Diferencial", "Regra 3-2-1"],
    explanation: [
      "Passo 1 — Para que serve o backup (do zero): backup é uma cópia de segurança dos seus dados guardada em outro local para permitir a recuperação em caso de falha de disco, exclusão acidental, incêndio ou ataque de ransomware. Entre os pilares da segurança da informação, o backup garante principalmente a DISPONIBILIDADE (e ajuda na restauração da integridade).",
      "Passo 2 — Entenda o 'atributo de arquivo' (o segredo das questões!): todo arquivo no sistema possui uma espécie de etiqueta chamada 'bit/atributo de arquivo modificado' (archive). Quando você cria ou altera um arquivo, essa etiqueta fica MARCADA (dizendo: 'mudei, preciso ser copiado!'). Certos backups LIMPA(M) essa etiqueta depois de copiar; outros NÃO limpam.",
      "Passo 3 — Backup Completo (Full): copia TODOS os arquivos selecionados, tenham mudado ou não, e LIMPA (desmarca) a etiqueta de modificado. Vantagem: restauração super rápida (basta restaurar só o Full). Desvantagem: demora muito para fazer e ocupa muito espaço.",
      "Passo 4 — Backup Incremental: copia apenas os arquivos que mudaram desde o ÚLTIMO backup (seja ele Completo ou outro Incremental) e LIMPA a etiqueta de modificado. Vantagem: é o MAIS RÁPIDO de fazer e ocupa pouquíssimo espaço. Desvantagem: é o MAIS LENTO de restaurar — se houver problema na sexta, você precisa do Full de domingo + Inc. de seg + ter + qua + qui + sex, todos em ordem!",
      "Passo 5 — Backup Diferencial: copia tudo o que mudou desde o último backup COMPLETO (Full) e NÃO limpa a etiqueta de modificado! Por não limpar, cada novo diferencial vai ficando maior ao longo da semana (pois vai acumulando tudo desde domingo). Grande vantagem na hora de restaurar: você precisa apenas do Full de domingo + o ÚLTIMO Diferencial (ex.: sexta)!",
      "Passo 6 — Backup Diário e de Cópia: o backup 'de Cópia' copia todos os arquivos selecionados, mas NÃO altera a etiqueta (útil para fazer cópia extra sem quebrar a rotina oficial). O backup 'Diário' copia apenas os arquivos alterados NAQUELA DATA específica, também SEM mexer na etiqueta.",
      "Passo 7 — A Regra de Ouro 3-2-1: para ficar realmente protegido contra perda total ou ransomware, mantenha pelo menos 3 cópias dos dados importantes (1 original + 2 backups), em 2 tipos diferentes de mídia (ex.: HD externo + nuvem) e com pelo menos 1 cópia fora do local físico (nuvem ou cofre externo/offline)."
    ],
    examples: [
      { title: "Restauração em cenário real", detail: "Full no domingo + Incrementais seg, ter, qua: se perder tudo na quinta, precisa de domingo + seg + ter + qua. Com Diferencial, precisa apenas de domingo + quarta!" },
      { title: "Regra 3-2-1", detail: "3 cópias dos dados, em 2 tipos de mídia diferentes, sendo 1 cópia fora do local físico (nuvem/cofre)." }
    ],
    summary: [
      "Full (Completo): copia tudo, limpa atributo.",
      "Incremental: desde o último (Full ou Inc), limpa atributo. Mais rápido fazer, mais lento restaurar.",
      "Diferencial: desde o último Full, NÃO limpa atributo. Precisa de Full + último Dif.",
      "Backup diário copia só o que mudou na data, sem mexer no atributo."
    ],
    examTips: [
      "Decore a dupla mágica: Incremental = rápido p/ gravar, lento p/ restaurar. Diferencial = restaura só com Full + último."
    ],
    traps: [
      "Afirmar que o backup Diferencial desmarca o bit de arquivo (quem desmarca são Completo e Incremental!)."
    ],
    exercises: [
      {
        question: "Se uma instituição faz backup Completo no domingo e backups Diferenciais de segunda a sexta, quais mídias são necessárias para restaurar os dados perdidos no sábado?",
        options: [
          "Apenas o diferencial de sexta.",
          "Todos os backups de domingo a sexta.",
          "O completo de domingo e o diferencial de sexta.",
          "O completo de domingo e o diferencial de segunda.",
          "Apenas o completo de domingo."
        ],
        correctIndex: 2,
        explanation: "Como o Diferencial não limpa o atributo de arquivo, o backup de sexta contém todas as alterações desde domingo; logo bastam Full de domingo + Diferencial de sexta."
      }
    ],
    finalReview: ["Sei qual limpa e qual não limpa o atributo?", "Acerto restauração Incremental vs. Diferencial?", "Lembro da regra 3-2-1?"],
    mindMap: {
      center: "Estratégias de Backup",
      subtitle: "Pilar da Disponibilidade",
      branches: [
        { label: "Completo (Full)", items: ["Copia TUDO", "Limpa atributo", "Restauração imediata"], color: "#0B1F3A" },
        { label: "Incremental", items: ["Desde último Full/Inc", "Limpa atributo", "Precisa Full + TODOS inc."], color: "#C99A2E" },
        { label: "Diferencial", items: ["Desde último Full", "NÃO limpa atributo", "Precisa Full + ÚLTIMO dif."], color: "#1B3D6B" },
        { label: "Regra 3-2-1", items: ["3 cópias", "2 mídias distintas", "1 cópia externa/offline"], color: "#295287" }
      ],
      visualSummary: "Incremental acumula em cadeia; Diferencial acumula sempre desde o Full."
    }
  }
];
