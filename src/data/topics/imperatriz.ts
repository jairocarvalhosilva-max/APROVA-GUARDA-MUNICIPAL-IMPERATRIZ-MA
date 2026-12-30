import type { Topic } from "../../types";

export const IMPERATRIZ_TOPICS: Topic[] = [
  {
    id: "imp-historia",
    subjectId: "imperatriz",
    chapter: 1,
    title: "História de Imperatriz",
    durationMinutes: 35,
    priority: "Essencial",
    editalSubtopics: ["Século XIX e isolamento", "Ciclo da navegação fluvial", "Rodovia Belém–Brasília", "Crescimento moderno"],
    explanation: [
      "Passo 1 — Visão geral da história de Imperatriz: segunda maior cidade do Maranhão em população e peso econômico, Imperatriz teve uma trajetória marcada por quatro grandes fases: (1) fundação missionária/colonizadora às margens do Rio Tocantins em meados do século XIX; (2) longo isolamento terrestre em relação à capital São Luís; (3) dependência da navegação fluvial; e (4) explosão populacional e econômica a partir da abertura da Rodovia Belém–Brasília (BR-010).",
      "Passo 2 — A expedição fundadora (1849–1852): a expedição saiu do Pará (Belém) em 1849 sob a liderança do frei carmelita Manoel Procópio do Coração de Maria, subindo o Rio Tocantins com apoio do governo imperial para abrir caminhos, fundar povoação e conter conflitos na região. Em 16 de julho de 1852, fixou-se na margem direita do rio, originando a povoação dedicada a Santa Teresa D'Ávila.",
      "Passo 3 — De povoação a vila e origem do nome (1856): em 27 de agosto de 1856, a Lei Provincial nº 398 elevou o povoado à categoria de vila com o nome de Vila Nova da Imperatriz. Atenção absoluta para a prova: o nome homenageia a Imperatriz TERESA CRISTINA (esposa de Dom Pedro II) — e não a Princesa Isabel ou a Imperatriz Leopoldina!",
      "Passo 4 — A época da 'Sibéria Maranhense': por décadas, chegar de Imperatriz a São Luís por terra era quase impossível; a comunicação era muito mais fácil pelo Rio Tocantins em direção ao Pará e a Goiás/Tocantins. Por causa desse isolamento e da distância da capital, a cidade ficou historicamente apelidada de 'Sibéria Maranhense'.",
      "Passo 5 — Elevação a cidade (1924): em 22 de abril de 1924, pela Lei Estadual nº 1.179, Vila Nova da Imperatriz foi oficialmente elevada à categoria de cidade, consolidando sua autonomia administrativa e judiciária na região tocantina.",
      "Passo 6 — O divisor de águas moderno (BR-010): no final dos anos 1950 (governo Juscelino Kubitschek, obra coordenada pelo engenheiro Bernardo Sayão), a construção da Rodovia Belém–Brasília (BR-010) rompeu definitivamente o isolamento. Migrantes de todo o Nordeste, Norte e Centro-Oeste chegaram em massa, impulsionando ciclos econômicos como o famoso 'ciclo do arroz' (anos 1960–1980), pecuária, comércio e depois serviços e indústria.",
      "Resumo da linha do tempo para memorizar: 1852 (fundação por Frei Manoel Procópio, 16/07) → 1856 (Vila Nova da Imperatriz / Teresa Cristina) → 1924 (elevação a cidade, 22/04) → anos 1950/60 (BR-010 transforma o município em polo regional)."
    ],
    examples: [
      { title: "Linha do tempo de ouro", detail: "1852 (fundação por Frei Manoel Procópio) → 1856 (Vila Nova da Imperatriz, homenagem a Teresa Cristina) → 1924 (elevação a cidade) → final dos anos 1950/60 (boom da BR-010)." },
      { title: "Ciclo do arroz", detail: "Nos anos 1960–1980, Imperatriz destacou-se como um dos maiores produtores de arroz do país, além de pecuária e extrativismo." }
    ],
    summary: [
      "Fundador histórico: Frei Manoel Procópio do Coração de Maria (1852).",
      "Homenagem do nome: Imperatriz Teresa Cristina (esposa de D. Pedro II).",
      "Marco divisor moderno: Rodovia Belém–Brasília (BR-010).",
      "Elevada a cidade em 22 de abril de 1924."
    ],
    examTips: ["As bancas locais (FSADU) adoram cobrar as datas 16 de julho de 1852 (aniversário da cidade), 1856 (criação da vila) e o nome correto da imperatriz homenageada (Teresa Cristina — NÃO Isabel!)."],
    traps: ["Afirmar que o nome da cidade homenageia a Princesa Isabel ou a Imperatriz Leopoldina — o correto é Imperatriz Teresa Cristina!"],
    exercises: [
      {
        question: "O nome da cidade de Imperatriz – MA foi atribuído em homenagem à:",
        options: [
          "Imperatriz Leopoldina.",
          "Princesa Isabel.",
          "Imperatriz Teresa Cristina, esposa de Dom Pedro II.",
          "Rainha Dona Maria I.",
          "Imperatriz Amélia de Leuchtenberg."
        ],
        correctIndex: 2,
        explanation: "A denominação 'Imperatriz' homenageia Teresa Cristina Maria de Bourbon, esposa de Dom Pedro II, registrada desde a elevação à vila em 1856."
      }
    ],
    finalReview: ["Memorizei 16/07/1852 e Frei Manoel Procópio?", "Acerto Teresa Cristina e 1924 (cidade)?", "Sei o papel histórico da BR-010?"],
    mindMap: {
      center: "História de Imperatriz",
      subtitle: "Da margem do Tocantins à capital do sudoeste",
      branches: [
        { label: "Origem", items: ["16/07/1852", "Frei Manoel Procópio", "Expedição vinda do Pará"], color: "#0B1F3A" },
        { label: "Nome & Vila", items: ["1856: Vila Nova da Imperatriz", "Homenagem: Teresa Cristina", "1924: elevada a cidade"], color: "#C99A2E" },
        { label: "Isolamento", items: ["'Sibéria Maranhense'", "Dependência do rio Tocantins", "Baixo acesso terrestre"], color: "#1B3D6B" },
        { label: "Transformação", items: ["BR-010 (Belém–Brasília)", "Migração inter-regional", "Boom comercial e urbano"], color: "#295287" }
      ],
      visualSummary: "1852 (fundação) → 1856 (vila/Teresa Cristina) → 1924 (cidade) → BR-010 (explosão econômica)."
    }
  },
  {
    id: "imp-fundacao",
    subjectId: "imperatriz",
    chapter: 2,
    title: "Fundação e formação da cidade",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Povoação de Santa Teresa", "Conflitos e resistência indígena", "Primeiros núcleos urbanos", "Símbolos oficiais"],
    explanation: [
      "Passo 1 — Como nasceu o primeiro núcleo urbano: a expedição de Frei Manoel Procópio escolheu um ponto estratégico na margem DIREITA do Rio Tocantins (lado maranhense) em 16 de julho de 1852. O primeiro nome do povoado foi Povoação de Santa Teresa do Tocantins, em devoção a Santa Teresa D'Ávila — cuja igreja deu origem à tradicional Igreja Matriz de Santa Teresa, marco histórico central.",
      "Passo 2 — Encontro e conflitos com povos originários: antes da chegada dos expedicionários e migrantes, a região tocantina já era habitada por povos indígenas (com destaque regional para grupos do tronco Jê/Timbira e Guajajara na área de influência). O processo de colonização envolveu tanto trocas e aldeamentos quanto tensões e conflitos pela posse da terra.",
      "Passo 3 — Expansão física da cidade: o crescimento urbano começou na área ribeirinha (atual região da Beira-Rio e Centro antigo), acompanhando o porto fluvial que recebia embarcações vindas de Belém e de cidades goianas/tocantinenses. Com a chegada da BR-010, o eixo de expansão deslocou-se para o leste e nordeste, fazendo nascer bairros amplos e populosos.",
      "Passo 4 — Mistura populacional e identidade de fronteira: a formação da sociedade imperatrizense combinou maranhenses do interior, nordestinos (especialmente cearenses, piauienses e paraibanos fugindo das secas), paraenses e goianos/tocantinenses. Essa miscigenação moldou o sotaque, o comércio empreendedor, a música e as festas da cidade.",
      "Passo 5 — Símbolos oficiais do município: segundo a Lei Orgânica Municipal, são símbolos oficiais de Imperatriz a Bandeira, o Brasão de Armas e o Hino Municipal. O aniversário oficial de fundação é celebrado anualmente em 16 de julho, feriado municipal.",
      "Dica de prova: lembre sempre que Imperatriz está na margem DIREITA do Rio Tocantins (olhando no sentido em que a água corre para o norte, rumo ao Pará). Do lado oposto (margem esquerda) já é o estado do Tocantins."
    ],
    examples: [
      { title: "Padroeira histórica", detail: "Santa Teresa D'Ávila deu o primeiro nome à povoação (Povoação de Santa Teresa do Tocantins)." },
      { title: "Bairro Beira-Rio", detail: "A ocupação urbana nasceu na margem direita do Rio Tocantins e se expandiu em direção à BR-010." }
    ],
    summary: [
      "Primeiro nome: Povoação de Santa Teresa do Tocantins.",
      "Fundada na margem direita do Rio Tocantins em 16 de julho de 1852.",
      "Lei provincial de 1856 criou a vila e transferiu o foco para o nome Imperatriz.",
      "Presença histórica de populações indígenas e migração interestadual."
    ],
    examTips: ["Fique atento à margem do Rio Tocantins: Imperatriz fica na margem DIREITA (lado maranhense), ligada a São Miguel do Tocantins (TO) pela ponte."],
    traps: ["Afirmar que Imperatriz fica na margem esquerda do Rio Tocantins."],
    exercises: [
      {
        question: "Antes de ser denominada Vila Nova da Imperatriz, o núcleo inicial fundado por Frei Manoel Procópio ficou conhecido como:",
        options: [
          "Povoado de São Pedro do Tocantins.",
          "Povoação de Santa Teresa do Tocantins.",
          "Arraial de Nossa Senhora da Graça.",
          "Colônia de Barra do Corda.",
          "Freguesia de Porto Franco."
        ],
        correctIndex: 1,
        explanation: "A povoação inicial fundada em 1852 foi consagrada a Santa Teresa D'Ávila (Povoação de Santa Teresa do Tocantins)."
      }
    ],
    finalReview: ["Lembro do primeiro nome Santa Teresa?", "Sei que Imperatriz está na margem direita do Tocantins?"],
    mindMap: {
      center: "Fundação e Formação",
      subtitle: "Pioneirismo e expansão urbana",
      branches: [
        { label: "Povoação inicial", items: ["Santa Teresa do Tocantins", "16 de julho de 1852", "Igreja Matriz de Santa Teresa"], color: "#0B1F3A" },
        { label: "Margem e rio", items: ["Margem direita", "Rio Tocantins", "Ponte Dom Affonso Felippe Gregory"], color: "#C99A2E" },
        { label: "Formação social", items: ["Povos indígenas originários", "Migrantes do Norte/Nordeste", "Cultura sertaneja e ribeirinha"], color: "#1B3D6B" }
      ],
      visualSummary: "Beira do Tocantins → expansão para o leste com a abertura da BR-010."
    }
  },
  {
    id: "imp-geografia",
    subjectId: "imperatriz",
    chapter: 3,
    title: "Geografia",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Clima tropical", "Relevo e hidrografia", "Rio Tocantins", "Bioma e vegetação"],
    explanation: [
      "Passo 1 — Clima de Imperatriz (duas estações bem marcadas): o município possui clima tropical quente (classificação tropical úmido/subúmido). Ao longo do ano, há dois períodos nítidos: (a) estação CHUVOSA (geralmente de novembro a abril/maio), com chuvas fortes e cheias nos riachos e no Rio Tocantins; e (b) estação SECA/estiagem (de maio/junho a outubro), marcada por muito calor, baixa umidade do ar e risco de queimadas.",
      "Passo 2 — Hidrografia e Bacia Hidrográfica: Imperatriz integra a grande Bacia Hidrográfica do Tocantins–Araguaia. O principal curso d'água é o Rio Tocantins, essencial para abastecimento, pesca, lazer e economia regional. Cortam a malha urbana importantes riachos, como o Riacho Cacau, Riacho Capivara, Riacho Bacuri e Riacho Santa Teresa.",
      "Passo 3 — Praias fluviais sazonais: durante a estiagem (sobretudo entre julho e setembro), a queda no nível do Rio Tocantins faz aparecer extensos bancos de areia branca. Surgem assim as famosas praias fluviais de Imperatriz — como a Praia do Cacau e a Praia do Meio — que movimentam o turismo local e demandam ações integradas de segurança e ordenamento.",
      "Passo 4 — Vegetação e faixa de transição ecológica: Imperatriz está em uma área de transição entre o Cerrado e a Floresta Amazônica (com elementos da Mata dos Cocais, onde se destaca a palmeira de babaçu, além de matas ciliares ao longo dos rios). Não confunda com Caatinga (semiárido do sertão nordestino)!",
      "Passo 5 — Relevo e solo: o relevo do município é predominantemente plano a suavemente ondulado (planaltos sedimentares baixos e planícies fluviais junto ao Tocantins), o que facilitou o traçado urbano retilíneo em diversos bairros e o avanço da agropecuária e da silvicultura.",
      "Dica de prova: questões de geografia local frequentemente conectam o período chuvoso com alagamentos em áreas ribeirinhas e o período seco com baixa umidade e proteção das matas ciliares dos riachos urbanos."
    ],
    examples: [
      { title: "Estiagem e praias", detail: "Entre julho e setembro, com a baixa do nível do Rio Tocantins, surgem bancos de areia usados como praias fluviais — importante ponto turístico." },
      { title: "Cheias periódicas", detail: "No período chuvoso, bairros ribeirinhos exigem atenção da Defesa Civil e atuação integrada de apoio da Guarda Municipal." }
    ],
    summary: [
      "Clima tropical com 2 estações: chuvosa e seca.",
      "Bacia hidrográfica: Tocantins–Araguaia.",
      "Transição Cerrado / Amazônia.",
      "Principais praias fluviais: Cacau e do Meio."
    ],
    examTips: ["Riacho Cacau, Bacuri, Santa Teresa e Capivara são cursos d'água urbanos frequentemente lembrados em provas locais."],
    traps: ["Classificar Imperatriz como clima semiárido ou situada exclusivamente na Caatinga."],
    exercises: [
      {
        question: "Qual importante bacia hidrográfica abrange o município de Imperatriz – MA?",
        options: ["Bacia do São Francisco.", "Bacia do Tocantins–Araguaia.", "Bacia do Parnaíba.", "Bacia do Paraná.", "Bacia do Atlântico Sul."],
        correctIndex: 1,
        explanation: "Imperatriz é banhada pelo Rio Tocantins, integrando a Bacia Hidrográfica do Tocantins–Araguaia."
      }
    ],
    finalReview: ["Sei a bacia hidrográfica e os riachos?", "Acerto clima tropical e bioma de transição?"],
    mindMap: {
      center: "Geografia de Imperatriz",
      subtitle: "Clima, rio, relevo e bioma",
      branches: [
        { label: "Hidrografia", items: ["Rio Tocantins", "Bacia Tocantins–Araguaia", "Riachos: Cacau, Bacuri, Capivara"], color: "#0B1F3A" },
        { label: "Clima", items: ["Tropical quente", "Verão chuvoso (nov–abr)", "Inverno seco (mai–out)"], color: "#C99A2E" },
        { label: "Vegetação", items: ["Transição Cerrado/Amazônia", "Mata dos Cocais (babaçu)"], color: "#1B3D6B" },
        { label: "Relevo", items: ["Suavemente ondulado", "Praias fluviais na seca"], color: "#295287" }
      ],
      visualSummary: "Rio Tocantins + duas estações bem definidas + transição Cerrado/Amazônia."
    }
  },
  {
    id: "imp-localizacao",
    subjectId: "imperatriz",
    chapter: 4,
    title: "Localização",
    durationMinutes: 25,
    priority: "Alta",
    editalSubtopics: ["Sudoeste maranhense", "Fronteira com Tocantins", "Municípios limítrofes", "Entroncamento rodoviário"],
    explanation: [
      "Passo 1 — Posição no mapa do Maranhão e do Brasil: Imperatriz localiza-se na porção Oeste/Sudoeste do estado do Maranhão, na divisa natural com o estado do Tocantins (separados pelo Rio Tocantins). Fica distante cerca de 626 km da capital estadual São Luís por rodovia — o que reforça sua autonomia como polo regional.",
      "Passo 2 — Municípios limítrofes (vizinhos diretos): faça a lista mental dos vizinhos do Maranhão — João Lisboa, Davinópolis, Cidelândia, Senador La Rocque, Governador Edison Lobão e São Francisco do Brejão. Do outro lado do Rio Tocantins, no estado do Tocantins (TO), faz divisa imediata com São Miguel do Tocantins e Praia Norte.",
      "Passo 3 — A ligação MA–TO pela ponte: a Ponte Dom Affonso Felippe Gregory conecta diretamente Imperatriz (MA) a São Miguel do Tocantins (TO), sendo um corredor diário de trabalhadores, estudantes, turistas e cargas entre os dois estados.",
      "Passo 4 — Entroncamento logístico estratégico: a posição de Imperatriz entre Maranhão, Tocantins e Pará é impulsionada por três modais: (1) rodoviário — cortada pela BR-010 (Belém–Brasília) e próxima à BR-222; (2) aéreo — Aeroporto Prefeito Renato Cortez Moreira; (3) ferroviário — proximidade estratégica com os corredores da Ferrovia Norte-Sul e da Estrada de Ferro Carajás (no entorno de Porto Franco e Açailândia).",
      "Passo 5 — Sede metropolitana: Imperatriz é a cidade-sede da Região Metropolitana do Sudoeste Maranhense (RMSM), instituída em 2005, concentrando infraestrutura hospitalar, universitária, bancária e comercial para dezenas de municípios.",
      "Atenção à pegadinha clássica: Imperatriz NÃO faz divisa direta com Piauí, Ceará ou Goiás — a fronteira estadual imediata pelo Rio Tocantins é com o TOCANTINS!"
    ],
    examples: [
      { title: "Região Metropolitana", detail: "Imperatriz lidera a Região Metropolitana do Sudoeste Maranhense (criada em 2005), integrando diversos municípios vizinhos." },
      { title: "Ligação TO-MA", detail: "A ponte Dom Affonso Felippe Gregory interliga Imperatriz (MA) a São Miguel do Tocantins (TO)." }
    ],
    summary: [
      "Mesorregião: Oeste/Sudoeste Maranhense.",
      "Divisa estadual: Rio Tocantins separa MA e TO.",
      "Eixo principal: BR-010 (Belém–Brasília).",
      "Distância aproximada da capital São Luís: ~626 km."
    ],
    examTips: ["Não confunda os municípios vizinhos diretos (João Lisboa, Davinópolis, Cidelândia, Senador La Rocque, Governador Edison Lobão, São Francisco do Brejão) com cidades mais distantes como Balsas."],
    traps: ["Afirmar que Imperatriz faz fronteira direta com o estado do Piauí (a divisa imediata é com Tocantins!)."],
    exercises: [
      {
        question: "Qual estado brasileiro faz divisa imediata com o município de Imperatriz através do Rio Tocantins?",
        options: ["Piauí.", "Goiás.", "Tocantins.", "Ceará.", "Bahia."],
        correctIndex: 2,
        explanation: "A margem esquerda do Rio Tocantins em frente a Imperatriz pertence ao estado do Tocantins (municípios de São Miguel do Tocantins e Praia Norte)."
      }
    ],
    finalReview: ["Sei os municípios vizinhos e o estado limítrofe?", "Memorizei a BR-010 e a ponte?"],
    mindMap: {
      center: "Localização Estratégica",
      subtitle: "Entroncamento MA – TO – PA",
      branches: [
        { label: "Posição", items: ["Sudoeste do Maranhão", "~626 km de São Luís", "Sede da RM Sudoeste"], color: "#0B1F3A" },
        { label: "Limites MA", items: ["João Lisboa / Davinópolis", "Cidelândia / Sen. La Rocque", "Gov. Edison Lobão / S. Fco. Brejão"], color: "#C99A2E" },
        { label: "Divisa estadual", items: ["Tocantins (TO)", "Ponte D. Affonso Gregory"], color: "#1B3D6B" },
        { label: "Logística", items: ["BR-010 (Belém–Brasília)", "Aeroporto Renato C. Moreira"], color: "#295287" }
      ],
      visualSummary: "Coração logístico entre Maranhão, Tocantins e Pará."
    }
  },
  {
    id: "imp-economia",
    subjectId: "imperatriz",
    chapter: 5,
    title: "Economia",
    durationMinutes: 30,
    priority: "Alta",
    editalSubtopics: ["Comércio e serviços", "Polo de celulose (Suzano)", "Agropecuária e Expoimp", "PIB regional"],
    explanation: [
      "Passo 1 — Peso estadual do PIB: Imperatriz consolida-se historicamente como a 2ª maior economia do Maranhão (atrás apenas da capital São Luís), desempenhando papel de capital econômica da Região Tocantina. Seu raio de influência comercial abrange consumidores de dezenas de cidades do sul/sudoeste do MA, norte do TO e sudeste do PA.",
      "Passo 2 — Setor TERCIÁRIO (o grande líder!): o comércio e os serviços respondem pela maior fatia da riqueza e dos empregos do município. O comércio central (com destaque para a Avenida Getúlio Vargas e o Calçadão), shoppings, bancos, hospitais privados, clínicas e universidades transformam Imperatriz em referência regional.",
      "Passo 3 — Setor SECUNDÁRIO (indústria): o maior marco industrial moderno de Imperatriz foi a instalação da unidade produtora de celulose de eucalipto (Suzano Papel e Celulose), que ampliou a arrecadação municipal, as exportações e a geração de empregos qualificados. Também se destacam agroindústrias de alimentos e bebidas, construção civil e fábricas regionais.",
      "Passo 4 — Setor PRIMÁRIO (agropecuária e silvicultura): embora não supere o terciário, o campo permanece relevante com a bovinocultura de corte e leite, cultivo de grãos e forte expansão da silvicultura (florestas plantadas de eucalipto para abastecer a indústria de celulose). Historicamente, a cidade também viveu o famoso 'ciclo do arroz'.",
      "Passo 5 — Expoimp (vitrine econômica): a tradicional Exposição Agropecuária de Imperatriz (Expoimp) movimenta milhões em negócios agropecuários, leilões, tecnologia rural, comércio e turismo de eventos todos os anos.",
      "Dica de prova: não confunda o perfil de Imperatriz (serviços, comércio e celulose) com o de Açailândia (siderurgia e mineração ligada à ferrovia Carajás) ou Balsas (fronteira agrícola da soja no sul maranhense)."
    ],
    examples: [
      { title: "Polo regional de serviços", detail: "Moradores de municípios vizinhos de três estados (MA, TO e PA) procuram Imperatriz para compras, hospitais, universidades e bancos." },
      { title: "Calçadão e comércio central", detail: "A Avenida Getúlio Vargas e o Calçadão formam um dos centros comerciais mais movimentados do interior nordestino." }
    ],
    summary: [
      "Principal setor econômico: Comércio e Serviços (terciário).",
      "Grande destaque industrial: Celulose / Papel (Suzano).",
      "Evento econômico tradicional: Expoimp.",
      "Polariza consumidores de MA, TO e PA."
    ],
    examTips: ["Ao responder qual setor mais gera renda e empregos em Imperatriz, priorize sempre Serviços e Comércio."],
    traps: ["Afirmar que a pesca artesanal ou a mineração de ferro é o maior setor do município (mineração de ferro é destaque de Açailândia/Carajás)."],
    exercises: [
      {
        question: "Qual setor econômico concentra a maior participação na economia e na geração de empregos do município de Imperatriz?",
        options: ["Extrativismo mineral.", "Indústria automobilística.", "Comércio e serviços (setor terciário).", "Pesca industrial oceânica.", "Indústria têxtil exportadora."],
        correctIndex: 2,
        explanation: "Imperatriz atua como grande centro polarizador de comércio, saúde, educação e serviços para o sul do MA, norte do TO e sudeste do PA."
      }
    ],
    finalReview: ["Sei o peso do setor terciário?", "Lembro da celulose e da Expoimp?"],
    mindMap: {
      center: "Economia de Imperatriz",
      subtitle: "2º grande polo econômico do MA",
      branches: [
        { label: "Terciário (líder)", items: ["Comércio forte", "Saúde e educação", "Atende MA / TO / PA"], color: "#0B1F3A" },
        { label: "Indústria", items: ["Celulose (Suzano)", "Alimentos e bebidas", "Construção civil"], color: "#C99A2E" },
        { label: "Agropecuária", items: ["Bovinocultura", "Eucalipto (silvicultura)", "Expoimp"], color: "#1B3D6B" }
      ],
      visualSummary: "Serviços e comércio comandam o PIB; indústria de celulose impulsionou arrecadação e empregos."
    }
  },
  {
    id: "imp-cultura",
    subjectId: "imperatriz",
    chapter: 6,
    title: "Cultura",
    durationMinutes: 25,
    priority: "Média",
    editalSubtopics: ["Manifestações populares", "Festividades", "Gastronomia típica", "Academia Imperatrizense de Letras"],
    explanation: [
      "Passo 1 — Identidade cultural de encruzilhada: por ter sido povoada por maranhenses, nordestinos, paraenses e goianos/tocantinenses, Imperatriz desenvolveu uma cultura plural. Ela mistura o bumba meu boi e as quadrilhas juninas do Maranhão com tradições sertanejas de cavalgada e elementos ribeirinhos amazônicos.",
      "Passo 2 — Salimp (orgulho literário): o Salão do Livro de Imperatriz (Salimp) é um dos maiores eventos literários do Norte e Nordeste do Brasil. Reúne escolas, escritores locais e nacionais, lançamentos, debates e feiras, fortalecendo o hábito da leitura no interior do Maranhão.",
      "Passo 3 — Festividades tradicionais: o calendário cultural movimenta a economia com as festas juninas (arraiais comunitários, bumba meu boi e apresentações de quadrilhas), a Cavalgada que abre oficialmente a Expoimp, o Carnaval popular, as festividades de aniversário da cidade (16 de julho) e a tradicional procissão/festa de Santa Teresa D'Ávila.",
      "Passo 4 — Gastronomia típica imperatrizense: a PANELADA é reconhecida como grande símbolo da culinária popular local (consumida especialmente nas manhãs de fim de semana em pontos tradicionais da cidade). Também têm destaque os peixes de água doce do Rio Tocantins (tucunaré, surubim, tambaqui), chambari, arroz com cuxá e a juçara.",
      "Passo 5 — Instituições e espaços de memória: a Academia Imperatrizense de Letras (AIL) preserva a literatura, a pesquisa histórica e a memória intelectual da região tocantina, somada a praças culturais, centros de artesanato e à orla da Beira-Rio como ponto de convivência.",
      "Dica de prova: em questões de cultura, fique atento para não confundir manifestações típicas e tradicionais de São Luís (como o Tambor de Crioula litorâneo ou o Reggae da capital) com marcos específicos de Imperatriz como Salimp, Expoimp/Cavalgada e Panelada."
    ],
    examples: [
      { title: "Salimp", detail: "O Salão do Livro de Imperatriz promove literatura, autores locais e nacionais, feiras e atividades educativas." },
      { title: "Academia Imperatrizense de Letras", detail: "Preserva a memória histórica, literária e intelectual da região tocantina." }
    ],
    summary: [
      "Cultura híbrida: influência maranhense, nordestina e amazônica.",
      "Eventos: Salimp (literatura), Expoimp e Cavalgada, São João.",
      "Patrimônio gastronômico: panelada, chambari e peixes do Tocantins.",
      "Instituição literária: Academia Imperatrizense de Letras (AIL)."
    ],
    examTips: ["Panelada e Salimp são referências culturais clássicas em questões sobre identidade imperatrizense."],
    traps: ["Confundir festivais exclusivos de São Luís com eventos criados em Imperatriz."],
    exercises: [
      {
        question: "Qual importante evento literário anual consolida a cultura e a leitura em Imperatriz – MA?",
        options: ["Bienal do Livro de São Luís.", "Salão do Livro de Imperatriz (Salimp).", "Feira Literária de Paraty.", "Festa da Juçara da Baixada.", "Encontro de Trovadores de Balsas."],
        correctIndex: 1,
        explanation: "O Salimp (Salão do Livro de Imperatriz) é o principal evento literário do município e referência no interior do Maranhão."
      }
    ],
    finalReview: ["Lembro do Salimp, Expoimp e AIL?", "Sei as influências culturais da cidade?"],
    mindMap: {
      center: "Cultura Imperatrizense",
      subtitle: "Identidade, eventos e gastronomia",
      branches: [
        { label: "Eventos", items: ["Salimp (literatura)", "Cavalgada / Expoimp", "Festas juninas"], color: "#0B1F3A" },
        { label: "Gastronomia", items: ["Panelada", "Peixes do Tocantins", "Chambari e cuxá"], color: "#C99A2E" },
        { label: "Instituições", items: ["AIL (Letras)", "Praças culturais", "Beira-Rio"], color: "#1B3D6B" }
      ],
      visualSummary: "Encontro de culturas maranhense, sertaneja e amazônica."
    }
  },
  {
    id: "imp-populacao",
    subjectId: "imperatriz",
    chapter: 7,
    title: "População",
    durationMinutes: 25,
    priority: "Média",
    editalSubtopics: ["Perfil demográfico (IBGE)", "Urbanização", "Fluxos migratórios", "População flutuante"],
    explanation: [
      "Passo 1 — Números oficiais do IBGE (Censo 2022): Imperatriz é o segundo município mais populoso do Maranhão, com cerca de 273 mil habitantes registrados no Censo 2022 (ficando atrás apenas da capital São Luís). É uma cidade média consolidada que funciona como centro de gravidade de todo o sudoeste estadual.",
      "Passo 2 — Perfil fortemente urbano: mais de 94% dos moradores vivem na zona urbana. O município cresceu rapidamente para além do centro antigo, formando bairros populosos e dinâmicos como Nova Imperatriz, Bacuri, Santa Rita, Parque Anhanguera, Vila Lobão, Entroncamento e Bom Jesus.",
      "Passo 3 — Como as migrações moldaram a demografia: até os anos 1950, Imperatriz era pequena e isolada. A abertura da Rodovia Belém–Brasília (BR-010) provocou um verdadeiro boom demográfico nos anos 1960, 1970 e 1980, atraindo famílias em busca de terra, comércio e trabalho.",
      "Passo 4 — O fenômeno da população flutuante: além dos cerca de 273 mil moradores fixos, Imperatriz recebe diariamente milhares de pessoas vindas de cidades vizinhas do MA, TO e PA para trabalhar, estudar, fazer compras ou buscar atendimento médico. Esse fluxo extra pressiona diretamente o trânsito, a saúde pública e a segurança municipal!",
      "Passo 5 — Impacto para a Guarda Municipal: compreender a distribuição dos bairros, o crescimento urbano acelerado e a grande circulação de pessoas em feiras, praças, hospitais e terminais ajuda o futuro guarda municipal a planejar patrulhamento preventivo com base na realidade da cidade.",
      "Atenção à pegadinha: nunca marque alternativas que tratam Imperatriz como cidade 'predominantemente rural' ou 'com população estagnada'."
    ],
    examples: [
      { title: "Densidade urbana", detail: "O crescimento rápido formou bairros populosos como Nova Imperatriz, Bacuri, Santa Rita, Centro, Parque Anhanguera e Vila Lobão." }
    ],
    summary: [
      "2ª cidade mais populosa do Maranhão (~273 mil hab. no Censo 2022).",
      "Fortemente urbanizada (>94% na área urbana).",
      "Crescimento impulsionado por migrações desde a BR-010.",
      "Alta população flutuante regional."
    ],
    examTips: ["Confira sempre que Imperatriz é a segunda maior cidade do MA em população (atrás apenas de São Luís, à frente de São José de Ribamar em sede municipal tradicional)."],
    traps: ["Classificar Imperatriz como município predominantemente rural."],
    exercises: [
      {
        question: "De acordo com o perfil demográfico recente (Censo IBGE 2022), Imperatriz destaca-se no Maranhão por ser:",
        options: [
          "Um município majoritariamente rural.",
          "A segunda cidade mais populosa do estado, com alta urbanização.",
          "A capital administrativa do estado.",
          "Um município com menos de 100 mil habitantes.",
          "O município com menor densidade urbana da região."
        ],
        correctIndex: 1,
        explanation: "Com cerca de 273 mil habitantes e forte concentração urbana, Imperatriz é o segundo maior município do Maranhão."
      }
    ],
    finalReview: ["Sei a ordem populacional no MA?", "Memorizei urbanização >94% e ~273 mil hab.?"],
    mindMap: {
      center: "População e Demografia",
      subtitle: "Crescimento urbano e polarização",
      branches: [
        { label: "IBGE 2022", items: ["~273 mil habitantes", "2º maior município do MA"], color: "#0B1F3A" },
        { label: "Urbanização", items: [">94% área urbana", "Expansão de bairros"], color: "#C99A2E" },
        { label: "Migração", items: ["Pós-BR-010", "População flutuante"], color: "#1B3D6B" }
      ],
      visualSummary: "Segunda cidade do MA, altamente urbanizada e receptora de migrantes."
    }
  },
  {
    id: "imp-desenvolvimento",
    subjectId: "imperatriz",
    chapter: 8,
    title: "Desenvolvimento regional",
    durationMinutes: 25,
    priority: "Média",
    editalSubtopics: ["Região Metropolitana do Sudoeste", "Integração MA-TO-PA", "Infraestrutura logística", "Desafios urbanos"],
    explanation: [
      "Passo 1 — O papel de cidade-polo regional: na geografia urbana, uma cidade-polo atrai municípios vizinhos por oferecer bens e serviços que cidades menores não têm. Imperatriz cumpre exatamente esse papel para mais de 20 municípios do sul/sudoeste do Maranhão, norte do Tocantins (região do Bico do Papagaio) e sudeste do Pará.",
      "Passo 2 — Região Metropolitana do Sudoeste Maranhense (RMSM): criada pela Lei Complementar Estadual nº 89/2005, essa região metropolitana busca integrar políticas públicas de interesse comum — como transporte intermunicipal, saneamento, uso do solo, saúde e desenvolvimento econômico — entre Imperatriz e municípios vizinhos como João Lisboa, Davinópolis, Senador La Rocque e Governador Edison Lobão.",
      "Passo 3 — Conurbação e movimento pendular: o crescimento urbano aproximou tanto Imperatriz de cidades vizinhas (especialmente João Lisboa e Davinópolis) que o cotidiano delas é interligado. O deslocamento diário de moradores que dormem em uma cidade e trabalham ou estudam em outra chama-se MOVIMENTO PENDULAR.",
      "Passo 4 — Infraestrutura como motor de crescimento: o eixo da BR-010 (Belém–Brasília) corta o coração urbano de Imperatriz, facilitando o escoamento de cargas, mas também exigindo viadutos, travessias seguras e ordenamento viário. Somam-se a isso o Aeroporto Renato Cortez Moreira e a proximidade com os corredores ferroviários regionais.",
      "Passo 5 — Principais desafios do desenvolvimento urbano: o crescimento rápido sem planejamento completo gerou passivos que aparecem com frequência em provas: (a) ampliação do saneamento básico e esgotamento sanitário; (b) drenagem urbana para evitar alagamentos no período chuvoso; (c) proteção e recuperação dos riachos urbanos (Cacau, Bacuri, Capivara); (d) mobilidade urbana e segurança preventiva.",
      "Dica de prova: lembre que a RMSM (Sudoeste Maranhense) NÃO se confunde com a Região Metropolitana da Grande São Luís (no litoral norte do estado)."
    ],
    examples: [
      { title: "Conurbação", detail: "A proximidade com João Lisboa e Davinópolis cria forte integração urbana diária (movimentos pendulares de trabalho e estudo)." }
    ],
    summary: [
      "Cidade-polo da Região Metropolitana do Sudoeste Maranhense.",
      "Influência trinacional estadual: MA, TO e PA.",
      "Eixos logísticos: BR-010, aeroporto e proximidade ferroviária.",
      "Desafios: saneamento, drenagem, mobilidade e segurança."
    ],
    examTips: ["Conhecer o conceito de 'movimento pendular' (trabalhar/estudar em Imperatriz e morar em cidade vizinha) ajuda em questões de geografia urbana."],
    traps: ["Confundir a Região Metropolitana do Sudoeste Maranhense com a Grande São Luís."],
    exercises: [
      {
        question: "A forte integração econômica e urbana de Imperatriz com cidades como João Lisboa, Davinópolis e municípios vizinhos do TO caracteriza seu papel de:",
        options: ["Cidade dormitório isolada.", "Polo regional integrador.", "Área exclusivamente agrária.", "Enclave portuário marítimo.", "Subprefeitura da capital."],
        correctIndex: 1,
        explanation: "Imperatriz exerce centralidade de serviços, comércio, saúde e ensino, atuando como polo regional de três estados."
      }
    ],
    finalReview: ["Sei o papel da RM Sudoeste?", "Domino desafios de drenagem, mobilidade e expansão?"],
    mindMap: {
      center: "Desenvolvimento Regional",
      subtitle: "Polarização e desafios urbanos",
      branches: [
        { label: "RM Sudoeste", items: ["Criada em 2005", "Integração de serviços", "Movimento pendular"], color: "#0B1F3A" },
        { label: "Infraestrutura", items: ["BR-010 corta a cidade", "Aeroporto", "Ligação ferroviária próxima"], color: "#C99A2E" },
        { label: "Desafios", items: ["Saneamento e drenagem", "Trânsito / mobilidade", "Segurança preventiva"], color: "#8B2635" }
      ],
      visualSummary: "Polo de três estados que cresce rápido e exige gestão urbana integrada."
    }
  },
  {
    id: "imp-social-politico",
    subjectId: "imperatriz",
    chapter: 9,
    title: "Aspectos sociais e políticos",
    durationMinutes: 25,
    priority: "Média",
    editalSubtopics: ["Poder Executivo e Legislativo", "Segurança e cidadania", "Saúde e educação superior", "Desigualdades urbanas"],
    explanation: [
      "Passo 1 — Organização política do município (pegadinha clássica!): segundo a Constituição Federal de 1988, os municípios são entes autônomos regidos por sua própria Lei Orgânica. Em Imperatriz existem apenas DOIS Poderes municipais: o Poder EXECUTIVO (Prefeito, Vice-Prefeito e Secretarias Municipais) e o Poder LEGISLATIVO (Câmara Municipal de Vereadores). ATENÇÃO: NÃO existe Poder Judiciário municipal — os juízes atuam nos âmbitos estadual e federal!",
      "Passo 2 — Posição institucional da Guarda Municipal: conforme a Lei Ordinária Municipal nº 1.694/2017, a Guarda Municipal de Imperatriz é um órgão de caráter civil, uniformizado, armado e de natureza permanente, vinculado administrativamente ao Gabinete do Prefeito, voltado à proteção municipal preventiva.",
      "Passo 3 — Imperatriz como polo universitário: o município concentra importantes instituições públicas e privadas de ensino superior e técnico, entre elas a UFMA (Universidade Federal do Maranhão), a UEMA (Universidade Estadual do Maranhão), o IFMA (Instituto Federal do Maranhão) e diversas faculdades privadas, formando profissionais de toda a região.",
      "Passo 4 — Polo regional de saúde: hospitais públicos municipais, estaduais (como o Hospital Macrorregional) e unidades privadas transformam Imperatriz no principal centro de referência médica do sudoeste maranhense e cidades vizinhas de TO e PA.",
      "Passo 5 — Indicadores e desafios sociais: Imperatriz apresenta um dos melhores níveis de desenvolvimento humano (IDHM) do interior do Maranhão, impulsionado por renda, comércio e acesso ao ensino. Contudo, ainda enfrenta desigualdades socioespaciais entre áreas centrais e bairros periféricos, desafios de infraestrutura básica e prevenção à violência urbana.",
      "Dica de prova: lembre que o Prefeito executa leis e administra a cidade; os Vereadores criam leis municipais e fiscalizam as contas e atos do Prefeito (inclusive com apoio técnico do Tribunal de Contas)."
    ],
    examples: [
      { title: "Papel da Guarda Municipal", detail: "Atua diretamente na proteção dos bens, serviços e instalações públicas, além de prevenção da violência e integração comunitária." }
    ],
    summary: [
      "Executivo: Prefeito | Legislativo: Câmara de Vereadores (NÃO existe Poder Judiciário municipal!).",
      "Polo universitário: UFMA, UEMA, IFMA e faculdades privadas.",
      "Alto IDHM em relação ao interior maranhense, mas com desafios de desigualdade.",
      "Guarda Municipal criada pela Lei Ordinária Municipal nº 1.694/2017."
    ],
    examTips: ["Pegadinha clássica: município tem apenas Poder Executivo e Poder Legislativo — NÃO possui Poder Judiciário próprio!"],
    traps: ["Marcar que a Câmara Municipal ou o Município possui juízes municipais/Poder Judiciário municipal."],
    exercises: [
      {
        question: "Em relação à organização político-administrativa do município de Imperatriz, quais poderes atuam na esfera municipal?",
        options: [
          "Executivo, Legislativo e Judiciário municipais.",
          "Apenas Executivo e Judiciário.",
          "Executivo e Legislativo municipais.",
          "Apenas Legislativo.",
          "Conselho estadual e Prefeitura."
        ],
        correctIndex: 2,
        explanation: "Nos termos da Constituição Federal, os municípios dispõem apenas dos Poderes Executivo (Prefeito) e Legislativo (Câmara de Vereadores)."
      }
    ],
    finalReview: ["Lembro que município não tem Poder Judiciário?", "Sei as instituições de ensino superior em Imperatriz?"],
    mindMap: {
      center: "Aspectos Sociais e Políticos",
      subtitle: "Poderes locais, educação e cidadania",
      branches: [
        { label: "Poderes municipais", items: ["Executivo (Prefeito)", "Legislativo (Vereadores)", "Sem Judiciário municipal!"], color: "#0B1F3A" },
        { label: "Educação / Saúde", items: ["UFMA, UEMA, IFMA", "Polo hospitalar regional"], color: "#C99A2E" },
        { label: "Desafios sociais", items: ["Desigualdade intra-urbana", "Saneamento", "Prevenção à violência"], color: "#1B3D6B" }
      ],
      visualSummary: "Autonomia municipal = Executivo + Legislativo + Lei Orgânica própria."
    }
  }
];
