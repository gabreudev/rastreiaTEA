/**
 * RastreiaTEA - Course Content Data
 * Módulo I: Vigilância do Desenvolvimento Infantil na APS
 */

const COURSE_DATA = {
  id: "rastreia-tea",
  title: "RastreiaTEA: Vigilância do Desenvolvimento Infantil e Rastreio Precoce do TEA",
  targetAudience: "Profissionais de Saúde e Cuidado Infantil",
  
  // Initial Diagnostic Questionnaire (Pre-teste)
  preTest: {
    id: "pre-test-diagnostico",
    title: "Questionário Diagnóstico Inicial",
    subtitle: "Avaliação prévia dos conhecimentos sobre desenvolvimento infantil e rastreio precoce do TEA",
    instructions: "Responda às questões abaixo com base na sua prática e conhecimento atual. Não se preocupe com erros: este questionário servirá de parâmetro inicial para você comparar sua evolução ao final do curso!",
    passingNote: "Suas respostas serão salvas na sua conta. O gabarito e a pontuação detalhada serão apresentados somente ao final de todos os módulos na avaliação comparativa.",
    questions: [
      {
        id: "q1",
        number: 1,
        type: "true_false",
        statement: "A presente afirmação é verdadeira ou falsa:\n\n“Os primeiros 1000 dias corresponde ao período que vai da concepção até o final do segundo ano de vida. As crianças devem receber nutrição adequada, por meio de uma dieta pré-natal apropriada, aleitamento materno exclusivo durante os primeiros 6 meses, introdução de alimentos complementares adequados e aleitamento materno continuado até os 2 anos de idade, somente se a criança não estiver se alimentando bem. Dada a condição de dependência absoluta dos cuidados de um adulto, é crucial estabelecer um ambiente acolhedor e estimulante, necessário para o desenvolvimento de vínculos fortes com os cuidadores, lançando as bases para um desenvolvimento pleno e saudável”?",
        options: [
          { value: "V", label: "Verdadeiro" },
          { value: "F", label: "Falso" }
        ],
        correctAnswer: "F",
        explanation: "Falsa! O aleitamento materno continuado até os dois anos de idade ou mais é uma recomendação universal da OMS e do Ministério da Saúde para todas as crianças, e NÃO 'somente se a criança não estiver se alimentando bem'."
      },
      {
        id: "q2",
        number: 2,
        type: "single_choice",
        statement: "A consulta de puericultura é um dos momentos mais propícios para o acompanhamento do crescimento e desenvolvimento da criança. Desta maneira, dentre as opções abaixo, assinale a alternativa que contemple o máximo de atribuições inerentes ao profissional de saúde realizar durante a consulta de puericultura:",
        options: [
          { value: "a", label: "a) Avaliação do Estado Nutricional, Exame Físico, Sinais Vitais, Aplicação dos Marcos de Desenvolvimento Infantil, Conferência de Calendário Vacinal, Suplementação, Orientações e esclarecimentos de dúvidas, Registro." },
          { value: "b", label: "b) Avaliação do Estado Nutricional, Exame Físico, Sinais Vitais, Aplicação dos Marcos de Desenvolvimento Infantil, Conferência de Calendário Vacinal, Orientações e esclarecimentos de dúvidas, Registro." },
          { value: "c", label: "c) Avaliação do Estado Nutricional, Exame Físico, Sinais Vitais, Conferência de Calendário Vacinal, Suplementação, Orientações e esclarecimentos de dúvidas." },
          { value: "d", label: "d) Avaliação do Estado Nutricional, Exame Físico, Sinais Vitais, Aplicação dos Marcos de Desenvolvimento Infantil, Suplementação, Orientações e esclarecimentos de dúvidas, Registro." }
        ],
        correctAnswer: "a",
        explanation: "A alternativa 'a' é a mais completa, contemplando todas as 8 dimensões obrigatórias da consulta: Nutrição, Exame Físico, Sinais Vitais, Marcos do Desenvolvimento, Vacinas, Suplementação (como Ferro e Vitamina D), Orientações e Registro minucioso."
      },
      {
        id: "q3",
        number: 3,
        type: "single_choice",
        statement: "Assinale a alternativa INCORRETA, no que diz respeito ao preenchimento e interpretação dos marcos de desenvolvimento infantil, presentes na Caderneta de Saúde da Criança:",
        options: [
          { value: "a", label: "a) No ano de 2005, o Cartão da Criança foi convertido em Caderneta de Saúde da Criança, passando a constituir o principal instrumento para acompanhar e registrar a saúde infantil na atenção primária." },
          { value: "b", label: "b) Os registros dos marcos de desenvolvimento precisam transitar pelos demais serviços e níveis de atenção, a fim de servir de subsídio para os cuidados básicos e complementares com a saúde da criança." },
          { value: "c", label: "c) Com o uso do Prontuário Eletrônico, por parte dos profissionais de saúde que integram a rede de atenção primária, não se faz mais necessário o registro na Caderneta de Saúde da Criança impressa, haja vista os dados se fazerem presentes no sistema, não havendo a necessidade do acompanhamento por parte dos familiares da criança." },
          { value: "d", label: "d) No caso do desenvolvimento, os marcos devem ser avaliados e preenchidos em todas as consultas, desde o nascimento até os 3 anos de idade, possibilitando identificar necessidades especiais que demandam abordagem oportuna e pertinente." }
        ],
        correctAnswer: "c",
        explanation: "A alternativa 'c' é a incorreta. A versão impressa da Caderneta de Saúde da Criança é insubstituível na prática clínica compartilhada com a família. Ela é um documento de posse da família e deve ser levada e preenchida em todos os atendimentos, independentemente do prontuário eletrônico."
      },
      {
        id: "q4",
        number: 4,
        type: "single_choice",
        statement: "Segundo o DSM-5 o autismo é um transtorno do neurodesenvolvimento caracterizado por dificuldades de interação social, comunicação e comportamentos repetitivos e restritos. Sendo classificado em três níveis de gravidade: leve, moderado e grave. Correlacione os sinais do TEA ao tipo de dificuldade que possa apresentar e assinale a sequência correta:\n\nA – Interação Social\nB – Comunicação Social\nC – Comportamentos repetitivos e interesses restritos\n\n( ) Apresenta dificuldade em iniciar, manter e concluir uma conversa com devida compreensão e concordância de acordo com os diferentes tipos de ferramentas de comunicação verbal ou não-verbal.\n( ) Apresentam pouco interesse, costumam ficar isoladas, afastando-se da convivência com outras crianças. Esses aspectos ocasionam danos à vida social...\n( ) Apresentam fascínio por coisas que têm o ato de rodar, deslumbramento por estímulos visuais específicos como luzes e elementos de seus interesses...\n( ) Não costumam colocar emoções em suas falas (transparecem frieza, discurso mecânico e protocolar na fala), usam termos copiados de textos, imitam desenhos e personagens...\n( ) Apresentam dificuldades para manter o convívio social, pois não conseguem aceitar pressões e obrigações do cotidiano...",
        options: [
          { value: "a", label: "a) B - A - C - A - A" },
          { value: "b", label: "b) C - B - A - B - C" },
          { value: "c", label: "c) B - A - C - B - A" },
          { value: "d", label: "d) B - A - C - B - C" }
        ],
        correctAnswer: "d",
        explanation: "A correlação correta é B - A - C - B - C (alternativa d). 1º: Comunicação Social (B); 2º: Interação Social (A); 3º: Comportamento repetitivo/interesses restritos (C); 4º: Comunicação Social (B); 5º: Comportamento repetitivo/rigidez de rotina (C)."
      },
      {
        id: "q5",
        number: 5,
        type: "single_choice",
        statement: "A Academia Americana de Pediatria sugere que a triagem de desenvolvimento seja rotina nas consultas infantis. Na atualidade, para realização desta triagem, a Lista de Verificação Modificada para Autismo em Crianças Pequenas, versão validada e revisada (M-CHAT-R/F), tem sido considerada o padrão ouro e encontra-se disponível no Prontuário Eletrônico. Além da sua aplicação e interpretação ser rápida durante a puericultura, ela possui um espectro de faixa etária indicado para crianças dos:",
        options: [
          { value: "a", label: "a) 6 aos 30 meses" },
          { value: "b", label: "b) 12 aos 24 meses" },
          { value: "c", label: "c) 16 aos 30 meses" },
          { value: "d", label: "d) 12 aos 30 meses" }
        ],
        correctAnswer: "c",
        explanation: "O instrumento M-CHAT-R/F é validado e recomendado especificamente para rastreio em crianças entre 16 e 30 meses de idade."
      }
    ]
  },

  // Modules List
  modules: [
    {
      id: "mod-1",
      number: 1,
      title: "Módulo I: Vigilância do Desenvolvimento Infantil na APS",
      subtitle: "Bases da puericultura, marcos neuroevolutivos e sinais de alerta",
      description: "Compreenda a importância dos primeiros anos de vida, a plasticidade cerebral, a aplicação prática dos marcos na Caderneta da Criança e a identificação precoce de desvios do desenvolvimento.",
      badge: "Módulo Ativo",
      status: "unlocked",
      subtopics: [
        {
          id: "sub-1-1",
          number: "1.1",
          title: "Importância dos Primeiros Anos para o Neurodesenvolvimento",
          duration: "15 min",
          hasVideo: true,
          videoIds: ["6GLB1uK-TZ4", "eSAHbDptGh4"],
          summary: "Compreenda o conceito da Primeira Infância, a fundamentação legal brasileira (CF/88, ECA, Marco Legal), a plasticidade cerebral e os Domínios da Atenção Integral."
        },
        {
          id: "sub-1-2",
          number: "1.2",
          title: "Marcos do Desenvolvimento Infantil por Faixa Etária",
          duration: "25 min",
          hasVideo: true,
          videoIds: ["tse23Hfn3sY"],
          summary: "Explore o guia clínico completo dos marcos de 0 a 9 anos, técnicas de estimulação, a brincadeira 'esconde-achou' e recomendações aos cuidadores."
        },
        {
          id: "sub-1-3",
          number: "1.3",
          title: "Desenvolvimento Típico vs. Sinais de Alerta no TEA",
          duration: "20 min",
          hasVideo: false,
          summary: "Simulação de caso na sala de espera da UBS, distinção entre birra e sobrecarga sensorial, e as 4 perguntas estratégicas de rastreio aos pais."
        },
        {
          id: "sub-1-4",
          number: "1.4",
          title: "Caderneta da Criança, Puericultura & Prontuário Eletrônico",
          duration: "15 min",
          hasVideo: true,
          videoIds: ["zPVJCB_CVv8"],
          summary: "Cronograma oficial de consultas da puericultura do Ministério da Saúde, visita domiciliar na 1ª semana e os 7 pontos obrigatórios do exame."
        },
        {
          id: "sub-1-5",
          number: "1.5",
          title: "Cine-Debate: O Começo da Vida & Biblioteca de Apoio",
          duration: "20 min",
          hasVideo: true,
          videoIds: ["Kk4K3XgABQk"],
          summary: "Filme 'O Começo da Vida' da Fundação Maria Cecília Souto Vidigal, reflexões humanizadas e acervo de links institucionais oficiais."
        },
        {
          id: "sub-1-6",
          number: "1.6",
          title: "Avaliação do Módulo I (Quiz de Fixação)",
          duration: "15 min",
          hasVideo: false,
          isAssessment: true,
          passingScore: 70, // 70% required
          summary: "Teste seus conhecimentos com 5 questões práticas. Obtenha no mínimo 70% de acertos para certificar este módulo e avançar na trilha."
        }
      ]
    }
  ],

  // Videos metadata
  videos: {
    "6GLB1uK-TZ4": {
      id: "6GLB1uK-TZ4",
      title: "NOTA 10 - Primeira Infância (Ep. 1): O desenvolvimento do cérebro do bebê",
      author: "Fundação Maria Cecília Souto Vidigal / Canal Futura",
      duration: "04:30 min",
      description: "Descubra como os neurônios formam mais de 1 milhão de novas conexões por segundo nos primeiros anos e por que o ambiente afetuoso é fundamental para a arquitetura cerebral."
    },
    "eSAHbDptGh4": {
      id: "eSAHbDptGh4",
      title: "Conceitos Fundamentais: As experiências moldam a arquitetura do cérebro",
      author: "Center on the Developing Child - Harvard / Fundação Maria Cecília Souto Vidigal",
      duration: "02:15 min",
      description: "Animação didática sobre neuroplasticidade e o impacto biológico de estímulos e interações positivas na infância."
    },
    "tse23Hfn3sY": {
      id: "tse23Hfn3sY",
      title: "NOTA 10 - Primeira Infância (Ep. 4): Brincar é coisa séria",
      author: "Fundação Maria Cecília Souto Vidigal / Canal Futura",
      duration: "04:45 min",
      description: "Como brincadeiras cotidianas como o 'esconde-achou', cantigas e exploração de texturas fortalecem a linguagem, cognição e sociabilidade infantil."
    },
    "zPVJCB_CVv8": {
      id: "zPVJCB_CVv8",
      title: "NOTA 10 - Primeira Infância (Ep. 5): Importância da família",
      author: "Fundação Maria Cecília Souto Vidigal / Canal Futura",
      duration: "05:10 min",
      description: "O papel insubstituível dos cuidadores, o fortalecimento de vínculos seguros e o suporte das equipes de saúde da família na parentalidade."
    },
    "Kk4K3XgABQk": {
      id: "Kk4K3XgABQk",
      title: "O Começo da Vida | Filme Completo Oficial",
      author: "Direção de Estela Renner / Fundação Maria Cecília Souto Vidigal / Maria Farinha Filmes",
      duration: "01h 37min (Trechos didáticos sugeridos)",
      description: "Documentário aclamado internacionalmente que percorre 9 países para investigar como os primeiros anos estruturam o futuro de cada ser humano."
    }
  },

  // Module 1 Quiz (5 Questions V/F directly from doc)
  module1Quiz: {
    id: "quiz-mod-1",
    title: "Questionário Avaliativo do Módulo I",
    instructions: "Para cada afirmação abaixo, selecione Verdadeiro (V) ou Falso (F). É necessário atingir no mínimo 70% de aproveitamento (pelo menos 4 acertos em 5) para obter a certificação deste módulo.",
    passingScorePercentage: 70,
    questions: [
      {
        id: "m1_q1",
        number: 1,
        statement: "Ao assegurar um desenvolvimento infantil adequado desde a tenra infância, não estamos ajudando a romper as desigualdades sociais, o ciclo da pobreza, bem como combater diversas formas de violência e construir uma sociedade mais saudável.",
        options: [
          { value: "V", label: "Verdadeiro (V)" },
          { value: "F", label: "Falso (F)" }
        ],
        correctAnswer: "F",
        feedback: "Falso! A palavra 'não' inverte completamente o sentido da frase. O investimento na primeira infância é o meio mais potente de quebrar o ciclo intergeracional da pobreza e reduzir desigualdades."
      },
      {
        id: "m1_q2",
        number: 2,
        statement: "Para que uma criança tenha um pleno desenvolvimento infantil, várias dimensões da vida dela precisam serem construídas e integradas, por isso que avaliar o desenvolvimento físico, cognitivo, social, emocional e a linguagem se fazem imprescindíveis.",
        options: [
          { value: "V", label: "Verdadeiro (V)" },
          { value: "F", label: "Falso (F)" }
        ],
        correctAnswer: "V",
        feedback: "Verdadeiro! O desenvolvimento é holístico e interdependente. Um comprometimento na motricidade ou no afeto pode gerar reflexos em cadeia na comunicação e aprendizagem global."
      },
      {
        id: "m1_q3",
        number: 3,
        statement: "As consultas de puericultura favoreceram o acompanhamento rotineiro e sistemático das crianças, ampliando as oportunidades de cuidado, permitindo acompanhar de forma mais próxima o crescimento e o desenvolvimento infantil, identificar precocemente possíveis alterações e fortalecendo a promoção da saúde desde os primeiros anos de vida.",
        options: [
          { value: "V", label: "Verdadeiro (V)" },
          { value: "F", label: "Falso (F)" }
        ],
        correctAnswer: "V",
        feedback: "Verdadeiro! A puericultura na APS é a principal ferramenta de vigilância à saúde, garantindo longitudinalidade e acolhimento contínuo da díade mãe-criança e sua família."
      },
      {
        id: "m1_q4",
        number: 4,
        statement: "Ao se identificar algum atraso no desenvolvimento da criança durante a consulta de puericultura, o coerente é orientar e encaminhar para iniciar os estímulos o mais precoce possível, não esperando fechar um diagnóstico, sendo que os estímulos podem ir acontecendo paralelamente.",
        options: [
          { value: "V", label: "Verdadeiro (V)" },
          { value: "F", label: "Falso (F)" }
        ],
        correctAnswer: "V",
        feedback: "Verdadeiro! Jamais devemos postergar a estimulação à espera de laudos definitivos. A neuroplasticidade é máxima nos primeiros anos, e o tempo perdido antes da poda sináptica é irrecuperável."
      },
      {
        id: "m1_q5",
        number: 5,
        statement: "1º mês → 2º mês → 4º mês → 6º mês → 9º mês → 12º mês → 18º mês → 24º mês → 36º mês. Este esquema sintetiza as consultas de puericultura consideradas mínimas, a serem realizadas pela Estratégia de Saúde da Família (eSF).",
        options: [
          { value: "V", label: "Verdadeiro (V)" },
          { value: "F", label: "Falso (F)" }
        ],
        correctAnswer: "F",
        feedback: "Falso! Ficou faltando a primeira e crucial consulta de puericultura: a visita domiciliar realizada na 1ª semana de vida (preferencialmente até o 7º dia pós-parto)."
      }
    ]
  },

  // Developmental milestones detailed timeline by age
  milestones: [
    {
      ageGroup: "0 a 2 meses",
      tag: "Recém-Nascido e Lactente Jovem",
      expectedActions: "Fixa o olhar brevemente, sobressalta-se com ruídos, vira a cabeça em direção à voz materna, reflexos arcaicos presentes.",
      parentTips: [
        "Mostrar objetos contrastantes/coloridos a cerca de 30 cm dos olhos, movendo suavemente para os lados.",
        "Estabelecer contato visual direto e amoroso sempre que estiver conversando ou amamentando.",
        "Cantar canções de ninar suaves. A melodia e a voz dos pais transmitem calma, segurança e estimulam conexões neurais.",
        "Tummy Time diário: Deitar o bebê de barriga para baixo por breves minutos enquanto acordado e vigiado, incentivando o fortalecimento cervical."
      ],
      alert: "Atenção: Sempre supervisionar o bebê quando de bruços. Nunca colocá-lo para dormir de bruços (posição segura para dormir é de barriga para cima)."
    },
    {
      ageGroup: "2 a 4 meses",
      tag: "Sorriso Social e Controle Cervical",
      expectedActions: "Sorri em resposta a estímulos (sorriso social), sustenta a cabeça com mais firmeza, emite sons guturais (arrulhos), começa a levar as mãos à boca.",
      parentTips: [
        "Oferecer brinquedos para que ele toque. Nessa idade ainda não busca ativamente, mas segura objetos colocados em sua mão.",
        "Conversar bastante, repetindo os sons que ele emite com entonação carinhosa ('maternês').",
        "Deixar o bebê em local firme e seguro com braços livres para explorar o próprio corpo.",
        "Cantar cantigas com repetição de rimas e versos."
      ],
      alert: "Ausência de sorriso social aos 3 meses é um sinal precoce de alerta no neurodesenvolvimento."
    },
    {
      ageGroup: "4 a 6 meses",
      tag: "Exploração e Alcance",
      expectedActions: "Alcança e agarra objetos intencionalmente, leva tudo à boca para reconhecimento tátil, vira em direção a sons fora do campo de visão, rola.",
      parentTips: [
        "Oferecer mordedores e brinquedos limpos, macios e sem peças pequenas para que possa explorar oralmente com segurança.",
        "Brincar de imitação facial: colocar a língua para fora, fazer bico, sorrir; o bebê tentará reproduzir.",
        "Fazer barulhos suaves fora do campo visual para que ele vire a cabeça buscando a fonte sonora.",
        "Apontar e nomear objetos cotidianos com voz clara ('Olha a borboleta!', 'Olha a maçã!'). Evitar infantilizar excessivamente as palavras."
      ],
      alert: "Por volta dos 5 meses, estimule o rolar no chão sobre um tapete firme e limpo."
    },
    {
      ageGroup: "6 a 9 meses",
      tag: "Permanência do Objeto e Introdução Alimentar",
      expectedActions: "Senta-se sem apoio, balbucia sílabas repetitivas ('ba-ba', 'da-da'), estranha pessoas desconhecidas, transfere objetos de uma mão para a outra.",
      parentTips: [
        "A brincadeira clássica do 'Esconde-Achou' (Peek-a-boo): Cobrir o rosto com um pano e reaparecer. Isso ensina a permanência do objeto (saber que algo existe mesmo fora de vista).",
        "Aproveitar as refeições da introdução alimentar aos 6 meses para conversar, interagir e estimular novas texturas e cores.",
        "Evitar usar diminutivos desnecessários ('pão' é mais fácil de distinguir do que 'pãozinho').",
        "Estimular engatinhar colocando brinquedos a uma curta distância no colchonete."
      ],
      alert: "O 'Esconde-Achou' é um marco crucial para investigar a atenção compartilhada e o vínculo afetivo."
    },
    {
      ageGroup: "9 meses a 1 ano",
      tag: "Pinça Digital e Atenção Compartilhada",
      expectedActions: "Faz movimento de pinça com polegar e indicador, bate palminhas, dá tchau, atende ao próprio nome, fica em pé com apoio.",
      parentTips: [
        "Estimular o gesto de dar 'tchau', bater palmas e mandar beijo através de imitação lúdica.",
        "Fazer perguntas simples e dar pequenas ordens carinhosas: 'Cadê a bola?', 'Vem cá com a mamãe'.",
        "Oferecer pequenos pedaços de frutas macias para treinar o movimento de pinça fina (sempre sob supervisão atenta contra engasgo).",
        "Apoiar o bebê a se firmar em móveis estáveis para começar a dar os primeiros passos apoiados."
      ],
      alert: "NUNCA RECOMENDAR ANDADOR INFANTIL! Além do alto risco de acidentes graves e traumatismos, o andador atrasa o desenvolvimento motor fisiológico e o equilíbrio da marcha."
    },
    {
      ageGroup: "1 ano a 1 ano e 6 meses (18m)",
      tag: "Primeiros Passos e Primeiras Palavras",
      expectedActions: "Anda sem apoio, fala de 3 a 10 palavras com significado ('água', 'papá', 'bola'), aponta para mostrar algo que deseja ou tem interesse (apontar protoimperativo e protodeclarativo).",
      parentTips: [
        "Criar oportunidades para a criança se alimentar sozinha com colher e copo infantil, desenvolvendo autonomia.",
        "Oferecer potes e caixas para empilhar e encaixar. Brincar de construir e derrubar.",
        "Incentivar o rabisco livre com giz de cera atóxico grosso em papel grande.",
        "Nomear o que a criança aponta: se ela apontar para o gato, valide: 'Sim, você viu o gatinho! Miau!'."
      ],
      alert: "Ausência do gesto de apontar para compartilhar interesse até os 18 meses é um dos mais fortes sinais de alerta para TEA."
    },
    {
      ageGroup: "1 ano e 6 meses a 2 anos (24m)",
      tag: "Expansão de Vocabulário e Jogo Simbólico",
      expectedActions: "Junta 2 palavras ('dá água', 'qué bola'), corre com equilíbrio, sobe degraus com ajuda, inicia o faz-de-conta (dar comida para o ursinho), tira peças de roupa simples.",
      parentTips: [
        "Brincar de 'Eu vejo com meus olhinhos' (adivinhar objetos descritos pelo adulto).",
        "Começar a ambientar o uso do penico/vaso de forma lúdica e sem pressões punitivas ao redor dos 2 anos.",
        "Ler histórias apontando personagens e perguntando: 'Onde está o cachorro? O que ele está fazendo?'",
        "Incentivar a criança a chutar bola, pular e correr em áreas livres seguras."
      ],
      alert: "Aplicação recomendada da escala M-CHAT-R/F entre 16 e 30 meses para todas as crianças atendidas na APS!"
    },
    {
      ageGroup: "2 a 3 anos",
      tag: "Autonomia e Socialização",
      expectedActions: "Constrói frases simples de 3 palavras, expressa vontades próprias ('eu', 'meu'), sobe e desce escadas alternando os pés, desenha linhas verticais e círculos.",
      parentTips: [
        "Estimular hábitos de autocuidado: lavar as mãos, escovar os dentes e calçar os sapatos com auxílio.",
        "Promover brincadeiras com outras crianças para exercitar a partilha, a cooperação e o diálogo.",
        "Evitar comandos negativos agressivos ('não pode!', 'cala a boca'). Substituir por orientações firmes e empáticas explicando o motivo.",
        "Desligar televisores e celulares durante as refeições em família para priorizar a conversa olho no olho."
      ],
      alert: "Não expor a criança a telas digitais de forma solitária ou prolongada. A OMS desaconselha telas para menores de 2 anos e restringe a no máx. 1h/dia dos 2 aos 5 anos."
    },
    {
      ageGroup: "3 a 4 anos",
      tag: "A Idade dos 'Porquês' e Brincar Coletivo",
      expectedActions: "Faz perguntas incessantes ('por quê?', 'onde?', 'como?'), veste-se com pouca ajuda, compreende conceitos espaciais (dentro, fora, em cima, embaixo), anda de triciclo.",
      parentTips: [
        "Acolher a curiosidade com paciência: explicar com exemplos simples e instigar o raciocínio dela.",
        "Brincadeiras que trabalhem equilíbrio: pular num pé só, andar sobre uma fita no chão, brincadeira da estátua.",
        "Incentivar a reconhecer sensações térmicas e corporais: quente, frio, seco, molhado.",
        "Elogiar o esforço e a iniciativa, estimulando a autoestima positiva."
      ],
      alert: "Dificuldade marcante em aceitar mudanças de rotina ou fixação extrema em rituais específicos exigem avaliação aprofundada."
    },
    {
      ageGroup: "4 a 5 anos",
      tag: "Linguagem Estruturada e Fantasia Criativa",
      expectedActions: "Conta histórias com início, meio e fim, usa pronomes corretamente, segura o lápis adequadamente, recorta com tesoura sem ponta, interage ativamente com pares.",
      parentTips: [
        "Estimular brincadeiras de 'faz de conta' (casinha, escolinha, médico): o jogo simbólico desenvolve a empatia e a teoria da mente.",
        "Em vez de repreender erros gramaticais com severidade, repetir a frase com a estrutura correta de modo natural.",
        "Envolver a criança em pequenas tarefas domésticas adequadas: guardar os brinquedos, colocar a roupa suja no cesto.",
        "Promover atividades ao ar livre: correr, pular corda, brincar de amarelinha."
      ],
      alert: "Fala mecânica, ecolalia tardia (repetir falas de vídeos sem intenção comunicativa) ou regressão de linguagem requerem investigação imediata."
    },
    {
      ageGroup: "5 a 6 anos",
      tag: "Prontidão Escolar e Raciocínio Lógico",
      expectedActions: "Distingue realidade de fantasia, conta até 10 ou mais, reconhece letras e números, compreende regras de jogos em grupo, expressa sentimentos com clareza.",
      parentTips: [
        "Estimular classificação de objetos: agrupar por cor, tamanho, forma e categoria (frutas, meios de transporte).",
        "Incentivar o desenho de figuras humanas completas (com cabeça, tronco, braços e pernas).",
        "Trabalhar regras de convivência, espera e respeito à vez do outro em jogos cooperativos.",
        "Estimular a contação de histórias rimadas, trava-línguas e poesias infantis."
      ],
      alert: "Isolamento social persistente ou agressividade desproporcional a estímulos do ambiente devem ser triados pela equipe de saúde mental/APS."
    },
    {
      ageGroup: "6 a 9 anos",
      tag: "Escolarização e Convivência Comunitária",
      expectedActions: "Alfabetização e letramento, raciocínio lógico-matemático, formação de laços de amizade duradouros, coordenação motora refinada.",
      parentTips: [
        "Acompanhar de perto a rotina escolar, mantendo diálogo constante com a equipe de professores.",
        "Incentivar atividades esportivas e artísticas (futebol, natação, dança, música, pintura) de acordo com o interesse da própria criança.",
        "Criar o hábito de conversar diariamente sobre como foi o dia: 'De que você brincou hoje? O que você achou mais legal?'",
        "Estimular a curiosidade científica com perguntas desafiadoras: 'Por que chove?', 'Por que a lua muda de fase?'."
      ],
      alert: "Fique atento ao relato de bullying, isolamento em recreios ou dificuldades de adaptação no ambiente escolar."
    }
  ],

  // Official Health Checkup Schedule (Puericultura)
  puericulturaSchedule: [
    { period: "1ª Semana de Vida", type: "Visita Domiciliar pós-alta", focus: "Aleitamento materno, triagem neonatal (teste do pezinho, orelhinha, olhinho, coraçãozinho), pega, coto umbilical, sinais de perigo e acolhimento puerperal." },
    { period: "1º Mês (30 dias)", type: "Consulta na UBS", focus: "Ganho ponderal, perímetro cefálico, reflexos arcaicos, conferência vacinal (BCG e Hepatite B), orientações de sono e cólicas." },
    { period: "2º Mês", type: "Consulta na UBS", focus: "Vacinação dos 2 meses (Penta, VIP, Pneumo 10, Rotavírus), sorriso social, controle cervical e tônus muscular." },
    { period: "4º Mês", type: "Consulta na UBS", focus: "Vacinas dos 4 meses, preensão voluntária de objetos, rolamento, sustentação firme da cabeça e incentivo à manutenção do aleitamento exclusivo." },
    { period: "6º Mês", type: "Consulta na UBS", focus: "Início da introdução alimentar saudável, vacinas do 6º mês, sentar com apoio, balbucio e início da suplementação profilática de ferro." },
    { period: "9º Mês", type: "Consulta na UBS", focus: "Permanência do objeto ('esconde-achou'), sentar sem apoio, pinça digital, engatinhar, vacina da febre amarela conforme região." },
    { period: "12º Mês (1 ano)", type: "Consulta na UBS", focus: "Vacinas do 1º ano (Tríplice Viral, Pneumo 10 reforço, Meningo C reforço), primeiros passos, primeiras palavras com sentido, transição dietética." },
    { period: "18º Mês (1 ano e meio)", type: "Consulta na UBS", focus: "Vacinas dos 15/18 meses (DTP reforço, VOP, Tetra Viral/Varicela, Hepatite A), rastreio precoce do TEA com M-CHAT-R/F, marcha independente, linguagem." },
    { period: "24º Mês (2 anos)", type: "Consulta na UBS", focus: "Perímetro cefálico até os 2 anos, fala em frases curtas, autonomia motora, desfralde gradual, avaliação odontológica preventiva." },
    { period: "36º Mês (3 anos)", type: "Consulta na UBS", focus: "Socialização na creche/escola, jogo simbólico, acuidade visual subjetiva, pressão arterial se fatores de risco, orientação de hábitos saudáveis." },
    { period: "Consultas Anuais (4 a 9 anos)", type: "Acompanhamento Anual", focus: "Vigilância do crescimento (estatura/peso/IMC), desenvolvimento escolar, acuidade visual e auditiva, postura, vacinas de reforço e prevenção de violências." }
  ]
};

// Make available globally
window.COURSE_DATA = COURSE_DATA;
