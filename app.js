/**
 * VITÓRIA CAMPIÃO — ARQUIVO 2027–2037
 * Alta Moda Alternativa & Alfaiataria Avant-Garde
 * Interatividade Editorial, Paleta Rosa Vibrante & Síntese de Som Ambiente
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. ARCHIVAL MILESTONES DATA STORE (12 MARCOS COM PALETA ROSA VIBRANTE & DARK)
     ========================================================================== */
  const MILESTONES_DATA = [
    {
      id: 1,
      year: '2027',
      period: '1º Semestre de 2027',
      phase: 'fase1',
      phaseName: 'A Base & Primeiros Passos',
      location: 'São Paulo, SP · Primeiro Emprego',
      title: 'Transição Pós-Ensino Médio & O Batismo no Varejo',
      fullDescription: `
        A conclusão do Ensino Médio em 2026/2027 trouxe a imperativa necessidade de independência financeira imediata. Ao invés de alimentar ilusões descoladas da realidade, o primeiro passo de Vitória Campião foi ingressar diretamente na linha de frente do comércio têxtil como assistente de atendimento e caixa em uma boutique alternativa nos Jardins.
        
        No chão de loja, o aprendizado foi diário e visceral: compreender a anatomia e as inseguranças de clientes reais, decifrar como caimentos e tecidos conversam com diferentes biotipos e lidar com a pressão de faturamento, controle de estoque e reposição de salão. Essa experiência desmistificou o glamour superficial e cimentou uma profunda sensibilidade para a psicologia do vestuário.
      `,
      competencies: [
        'Atendimento Consultivo Personalizado',
        'Psicologia e Antropologia do Consumo',
        'Controle de Estoque e Curadoria de Salão',
        'Gestão de Fluxo de Caixa e Varejo',
        'Independência Financeira & Autonomia'
      ],
      swatches: [
        { name: 'Popeline Preta Ônix', color: '#0A080C', desc: 'Base profunda de camisaria' },
        { name: 'Rosa Vibrante Elétrico', color: '#FF2D87', desc: 'Acento neon de contraste' },
        { name: 'Prata Acetinado', color: '#C8BDCC', desc: 'Estrutura e pespontos' }
      ],
      quote: 'O balcão de uma loja é uma sala de aula impiedosa. Ali compreendi que uma roupa só existe de verdade quando alguém se olha no espelho e se sente maior do que o mundo.',
      audioDuration: '1:12'
    },
    {
      id: 2,
      year: '2027',
      period: '2º Semestre de 2027',
      phase: 'fase1',
      phaseName: 'A Base & Primeiros Passos',
      location: 'Escola de Ofícios Têxteis · Formação Livre Noturna',
      title: 'A Agulha & O Tecido: Introdução à Costura e Modelagem Plana',
      fullDescription: `
        Com os rendimentos dos primeiros meses de trabalho formal, Vitória custeou seus primeiros cursos técnicos rápidos de Corte, Costura e Modelagem Plana Manual. Operando uma máquina mecânica herdada em um pequeno quarto de dormir, iniciou-se a fase de dissecação e reconstrução subversiva.
        
        Peças vintage de brechós eram cuidadosamente descosturadas ponto por ponto para analisar a lógica de entretelas, pences de busto, pespontos de reforço e o comportamento do fio. Esse exercício prático fundou o raciocínio tridimensional fundamental para qualquer aspiração de alta-costura.
      `,
      competencies: [
        'Operação de Máquinas Reta e Overloque',
        'Modelagem Plana Básica (Corpo e Manga)',
        'Classificação de Fibras Naturais vs. Tecnológicas',
        'Montagem de Peças Piloto Desconstruídas',
        'Técnicas de Acabamento com Bainha Invisível'
      ],
      swatches: [
        { name: 'Sarja Escura Pesada', color: '#16111C', desc: 'Tecido base para protótipos' },
        { name: 'Rosa Fúcsia Neon', color: '#FF2D87', desc: 'Linhas de pesponto de treino' },
        { name: 'Couro Sintético Fosco', color: '#1F1826', desc: 'Primeiros detalhes de atitude' }
      ],
      quote: 'Dominar o ponto reto na máquina me deu a mesma sensação que um músico deve ter ao acertar seu primeiro acorde limpo. O tecido parou de ser inimigo.',
      audioDuration: '0:58'
    },
    {
      id: 3,
      year: '2028',
      period: 'Ano de 2028',
      phase: 'fase1',
      phaseName: 'A Base & Primeiros Passos',
      location: 'Rede Multimarcas · Promoção Interna',
      title: 'Visual Merchandising & Sensibilidade Espacial',
      fullDescription: `
        A dedicação ao produto e o olhar diferenciado para harmonia de formas e iluminação dramática resultaram na promoção para Assistente de Visual Merchandising (VM). A responsabilidade passou a envolver a composição cenográfica das vitrines semanais, a distribuição cromática estratégica nas araras e a análise de dados de conversão.
        
        Paralelamente, as noites foram dedicadas ao desenvolvimento de um portfólio artístico consistente: cadernos de croquis desenhados à mão com silhuetas arrojadas, colagens e amostras têxteis preparadas com rigor para os vestibulares das mais conceituadas faculdades de moda do país.
      `,
      competencies: [
        'Cenografia Comercial e Vitrinismo de Alto Impacto',
        'Coordenação Cromática de Araras e Coleções',
        'Croqui e Ilustração de Moda Manual',
        'Montagem de Portfólio Conceitual de Admissão',
        'Storytelling Visual para Ponto de Venda'
      ],
      swatches: [
        { name: 'Rosa Vibrante Couture', color: '#FF2D87', desc: 'Foco de iluminação nas vitrines' },
        { name: 'Grafite Metálico', color: '#2B2333', desc: 'Estruturas cenográficas' },
        { name: 'Rosa Gloss Pastel', color: '#FFA3D2', desc: 'Acento de iluminação suave' }
      ],
      quote: 'A vitrine não é decoração: é uma narrativa em três dimensões que precisa convencer em dois segundos de olhar desatento de quem caminha na calçada.',
      audioDuration: '1:05'
    },
    {
      id: 4,
      year: '2029',
      period: 'Ano de 2029',
      phase: 'fase2',
      phaseName: 'A Academia & Imersão',
      location: 'Centro Universitário de Moda · 1º Ano de Bacharelado',
      title: 'O Portal Acadêmico: Bacharelado em Design de Moda',
      fullDescription: `
        O ingresso no Ensino Superior com aprovação de destaque coroou dois anos de disciplina no mercado de trabalho. A transição para o universo acadêmico formal ofereceu o referencial teórico que faltava: história da arte, sociologia do vestuário, semiótica e métodos sistemáticos de pesquisa projetual.
        
        A vivência prévia de balcão e costura destacou Vitória perante o corpo docente: seus projetos não eram meras fantasias visuais, mas conceitos ancorados na viabilidade, no corte preciso e na consciência do corpo em movimento.
      `,
      competencies: [
        'Metodologia Científica Projetual em Moda',
        'Semiótica e Análise Cultural da Indumentária',
        'Pesquisa de Subculturas Urbanas e Vanguarda',
        'Teoria da Cor e Psicologia Visual Aplicada',
        'Desenho Técnico de Moda com Normas ABNT'
      ],
      swatches: [
        { name: 'Preto Absoluto', color: '#0A080C', desc: 'Base conceitual de pesquisa' },
        { name: 'Rosa Magenta Elétrico', color: '#FF2D87', desc: 'Interferência gráfica contemporânea' },
        { name: 'Cinza Titânio', color: '#453A4D', desc: 'Pranchas técnicas de desenho' }
      ],
      quote: 'A faculdade despedaçou meus preconceitos ingênuos. Descobri que criar roupa é antes de tudo pesquisar história, política e a dor do nosso tempo.',
      audioDuration: '1:24'
    },
    {
      id: 5,
      year: '2030',
      period: 'Ano de 2030',
      phase: 'fase2',
      phaseName: 'A Academia & Imersão',
      location: 'Ateliê de Alfaiataria e Peças Estruturadas · Estágio',
      title: 'Estágio em Ateliê: A Disciplina da Alfaiataria e Moulage',
      fullDescription: `
        Aprovada para estágio em um dos mais refinados ateliês sob medida da capital paulista. No ateliê, sob a tutela de mestres alfaiates, Vitória mergulhou na moulage francesa — a técnica de esculpir o tecido diretamente no manequim tridimensional sem molde prévio.
        
        Aprendeu o valor do entretelamento artesanal com crina animal costurada a mão, os segredos das golas de paletó que abraçam o pescoço sem folgas, corpetes com barbatanas estruturadas e a paciência exigida para alinhavar centenas de pontos invisíveis.
      `,
      competencies: [
        'Moulage Francesa em Manequim Anatômico',
        'Alfaiataria Estruturada Sob Medida',
        'Construção de Corpetes e Barbatanas',
        'Condução de Provas Reais de Ajuste Fino',
        'Acabamentos Manuais de Alta-Costura'
      ],
      swatches: [
        { name: 'Lã Fria Super 120s Escura', color: '#141018', desc: 'Ternos estruturados de alta gama' },
        { name: 'Cetim Rosa Gloss Nobre', color: '#FF5EA5', desc: 'Forros contrastantes luminosos' },
        { name: 'Ferragens Níquel Escovado', color: '#8E8294', desc: 'Fivelas e fechos metálicos' }
      ],
      quote: 'Na alfaiataria clássica, meio centímetro é um abismo. A rigidez dos mestres do ateliê me ensinou que o luxo não grita; ele se assenta perfeitamente sobre os ombros.',
      audioDuration: '1:40'
    },
    {
      id: 6,
      year: '2031',
      period: 'Ano de 2031',
      phase: 'fase2',
      phaseName: 'A Academia & Imersão',
      location: 'Laboratório de Inovação Digital & Têxtil',
      title: 'Simulação Digital 3D (CLO 3D) & Fibras Tecnológicas',
      fullDescription: `
        Percebendo a urgência de alinhar a rebeldia estética às demandas ecológicas e tecnológicas do século XXI, conquistou a certificação profissional em software CLO 3D. A capacidade de criar, simular caimento e validar roupas completas em avatares digitais reduziu a zero o desperdício de matéria-prima durante o processo criativo.
        
        No laboratório universitário, liderou pesquisa sobre couros vegetais sustentáveis, tecidos repelentes e tingimentos de baixo impacto hídrico, fundindo biotecnologia com moda alternativa de ponta.
      `,
      competencies: [
        'Modelagem e Simulação Tridimensional em CLO 3D',
        'Técnicas de Zero-Waste Patternmaking',
        'Pesquisa com Couros Vegetais e Biomateriais',
        'Simulação de Tecidos Líquidos e Vinil Digital',
        'Análise de Ciclo de Vida de Produto Têxtil (LCA)'
      ],
      swatches: [
        { name: 'Couro Vegetal Preto', color: '#120F16', desc: 'Matéria-prima sustentável inovadora' },
        { name: 'Rosa Neon Líquido', color: '#FF2D87', desc: 'Realce visual em render 3D' },
        { name: 'Prata Espelhado', color: '#FAF5FA', desc: 'Superfícies refletivas' }
      ],
      quote: 'O software não afasta o toque manual; ele poupa toneladas de tecido de irem para o lixo antes da primeira costura existir. A alta-costura contemporânea é digital e circular.',
      audioDuration: '1:18'
    },
    {
      id: 7,
      year: '2032',
      period: 'Ano de 2032',
      phase: 'fase2',
      phaseName: 'A Academia & Imersão',
      location: 'Passarela de Novos Talentos · Formatura Universitária',
      title: 'A Coleção de Graduação: “Sombra & Geometria” e a Láurea',
      fullDescription: `
        O encerramento do ciclo universitário culminou com a apresentação do desfile autoral da coleção de formatura: *"Sombra & Geometria"*. Inspirada na desconstrução brutalista e na energia rebelde das subculturas noturnas, a coleção combinou alfaiataria arquitetônica em sarja pesada com forros acetinados em rosa vibrante e ferragens industriais cromadas.
        
        Com 10 looks integrais desenhados, modelados e confeccionados por Vitória, o projeto conquistou a Láurea Acadêmica de Honra e foi ovacionado pela crítica especializada, com ampla repercussão em editoriais de moda de vanguarda.
      `,
      competencies: [
        'Direção Criativa e Concepção de Coleção Completa',
        'Moulage Escultórica Desconstruída',
        'Direção de Desfile, Trilha Sonora e Casting',
        'Elaboração de Fichas Técnicas Industriais Complexas',
        'Assessoria de Imprensa e Relações Públicas de Moda'
      ],
      swatches: [
        { name: 'Sarja Preta Pesada', color: '#0A080C', desc: 'Estrutura dos 10 looks' },
        { name: 'Rosa Vibrante High-Gloss', color: '#FF2D87', desc: 'Forros soltos e pespontos' },
        { name: 'Metais Cromados', color: '#C8BDCC', desc: 'Fivelas e ilhoses industriais' }
      ],
      quote: 'Quando as modelos entraram na passarela com as peças que costurei madrugada adentro, percebi que meu trabalho havia deixado de ser um sonho acadêmico para se tornar uma declaração de mundo.',
      audioDuration: '1:50'
    },
    {
      id: 8,
      year: '2033',
      period: 'Ano de 2033',
      phase: 'fase3',
      phaseName: 'Transição & Especialização',
      location: 'Marca Contemporânea Nacional · Assistente de Estilo',
      title: 'Assistência de Estilo & A Engrenagem da Grande Escala',
      fullDescription: `
        A repercussão da coleção de formatura abriu as portas para contratação imediata na equipe de criação de uma importante marca nacional de moda contemporânea. Se na faculdade o foco era a experimentação sem amarras, na indústria o desafio passou a ser a disciplina de escala, o cumprimento de prazos rígidos e a viabilidade fabril.
        
        Atuando na linha de frente entre as modelistas, facções de costura e o departamento de compras têxteis, Vitória desenvolveu rapidez de raciocínio operacional sem diluir sua assinatura estética autêntica.
      `,
      competencies: [
        'Acompanhamento e Aprovação de Peças-Piloto',
        'Escalonamento de Grades e Tabela de Medidas Industriais',
        'Negociação Técnica com Facções e Fornecedores',
        'Engenharia de Valor e Estruturação de Custo por Peça',
        'Gestão de Cronograma de Lançamento Comercial'
      ],
      swatches: [
        { name: 'Crepe Pesado Noir', color: '#141018', desc: 'Tecido para produção de atacado' },
        { name: 'Fúcsia Intenso', color: '#D6136B', desc: 'Cor-chave de coleção comercial' },
        { name: 'Metal Grafite', color: '#3A2E44', desc: 'Aviamentos personalizados' }
      ],
      quote: 'No papel, o desenho é infinito; na fábrica, cada centavo de aviamento e cada minuto de máquina determinam a viabilidade de uma empresa. O pragmatismo industrial afiou minha poesia.',
      audioDuration: '1:15'
    },
    {
      id: 9,
      year: '2034',
      period: 'Ano de 2034',
      phase: 'fase3',
      phaseName: 'Transição & Especialização',
      location: 'Berlim & Paris · Residência Executiva Internacional',
      title: 'Residência Europeia: Direção de Arte & Subculturas de Luxo',
      fullDescription: `
        Agraciada com bolsa de aperfeiçoamento por mérito profissional, realizou residência de três meses entre os polos de vanguarda de Berlim e Paris. O período combinou imersão em arquivos históricos da alta-costura parisiense com a efervescência do design alternativo berlinense.
        
        O contato direto com os maiores templos da moda internacional reforçou a certeza de que a alfaiataria contemporânea mais pulsante é aquela que abraça a tensão entre a herança técnica impecável e a ousadia transgressora das ruas.
      `,
      competencies: [
        'Direção de Arte e Imagem Editorial Internacional',
        'Brand Equity e Construção de Herança de Marca (*Heritage*)',
        'Curadoria e Pesquisa em Acervos Têxteis de Alta Moda',
        'Estratégias de Comunicação para o Luxo Alternativo',
        'Coordenação de Equipes Multiculturais de Criação'
      ],
      swatches: [
        { name: 'Lã Fria Biella Noir Super 140s', color: '#0A080C', desc: 'Textura nobre italiana' },
        { name: 'Rosa Vibrante Eletrizante', color: '#FF2D87', desc: 'Seda para camisaria avant-garde' },
        { name: 'Prata Titânio', color: '#FAF5FA', desc: 'Aviamentos cromados de luxo' }
      ],
      quote: 'Caminhar pelos arquivos europeus não me fez querer imitá-los; fez-me entender que o luxo autêntico é filho da identidade própria. Nosso rigor e nossa atitude não devem nada a ninguém.',
      audioDuration: '1:32'
    },
    {
      id: 10,
      year: '2035',
      period: 'Ano de 2035',
      phase: 'fase3',
      phaseName: 'Transição & Especialização',
      location: 'Studio de Moda Premium · Coordenação Criativa',
      title: 'Coordenação de Linha & Liderança de Equipe Criativa',
      fullDescription: `
        Ao retornar ao Brasil, Vitória assumiu o cargo de Coordenadora de Estilo da linha nobre de alfaiataria em um prestigiado estúdio de moda paulistano. Gerenciando diretamente quatro designers assistentes, modelistas e pesquisadores têxteis, conduziu uma reformulação estratégica de alto impacto.
        
        Implementou uma matriz de fornecedores 90% sustentável e rastreável digitalmente, transformando o compromisso ético em poderoso ativo de marca e atraindo uma clientela fiel e exigente.
      `,
      competencies: [
        'Liderança e Mentoria de Jovens Designers',
        'Direção Geral de Campanhas Publicitárias e Lookbooks',
        'Rastreabilidade Têxtil e Governança ESG em Moda',
        'Análise de Performance de Vendas e Rentabilidade de Linha',
        'Curadoria de Matérias-Primas Nacionais de Alto Padrão'
      ],
      swatches: [
        { name: 'Gabardine de Algodão Preto', color: '#18131F', desc: 'Trench coats estruturados' },
        { name: 'Rosa Neon Intenso', color: '#FF2D87', desc: 'Cor assinatura da coleção 2035' },
        { name: 'Prata Acetinado', color: '#C8BDCC', desc: 'Detalhes brilhantes de pesponto' }
      ],
      quote: 'A maior habilidade de uma diretora não é ter todas as ideias, mas criar um ambiente onde a visão coletiva ganhe nitidez sem perder o frescor individual.',
      audioDuration: '1:20'
    },
    {
      id: 11,
      year: '2036',
      period: 'Ano de 2036',
      phase: 'fase4',
      phaseName: 'Consolidação Autoral',
      location: 'Ateliê Autoral · Fundação & Direção Executiva',
      title: 'Fundação da Marca Própria: O Ateliê Made-to-Order',
      fullDescription: `
        Nove anos após iniciar como balconista de loja, chegou o momento da maturidade plena: a abertura oficial do ateliê autoral de Vitória Campião em São Paulo. O modelo de negócios rompeu com a produção em massa: operando 100% sob encomenda (*made-to-order*), cada peça é cortada e costurada artesanalmente após a confirmação do cliente.
        
        Unindo provas virtuais em 3D para clientela internacional com o atendimento privê no showroom, a marca conquistou personalidades das artes, música e design que buscam roupas com alma, atitude e durabilidade geracional.
      `,
      competencies: [
        'Empreendedorismo de Luxo Consciente e Alternativo',
        'Modelo Produtivo Made-to-Order (Zero Desperdício de Estoque)',
        'Experiência Privê de Atendimento ao Cliente (*Clienteling*)',
        'Gestão Fiscal, Societária e Financeira de Negócio de Moda',
        'Curadoria Autoral e Registro de Propriedade Intelectual'
      ],
      swatches: [
        { name: 'Lã Pura Noir Regenerativa', color: '#100C14', desc: 'Blazers sem forro estruturados' },
        { name: 'Seda Pura Rosa Vibrante', color: '#FF2D87', desc: 'Camisas e vestidos drapeados' },
        { name: 'Ferragens Pretas Anodizadas', color: '#0A080C', desc: 'Fivelas e botões customizados' }
      ],
      quote: 'Criei minha marca não para participar do carrossel voraz de novidades descartáveis, mas para fazer peças que uma pessoa terá orgulho de vestir daqui a trinta anos.',
      audioDuration: '1:45'
    },
    {
      id: 12,
      year: '2037',
      period: 'Ano de 2037 · Celebração Decenal',
      phase: 'fase4',
      phaseName: 'Consolidação Autoral',
      location: 'Bienal de Design & Exposição Retrospectiva',
      title: 'Uma Década de Legado: Consagração, Autoria & Futuro',
      fullDescription: `
        Ao completar exatos dez anos da formatura no Ensino Médio, a trajetória de Vitória Campião atinge sua consagração pública. Convidada de honra da Bienal de Design, inaugurou a exposição retrospectiva *"A Tensão do Fio: 2027–2037"*, reunindo mais de 30 criações icônicas que documentam a evolução da alta moda alternativa brasileira.
        
        Como retribuição à sua própria origem, instituiu no ateliê o programa permanente de bolsas e mentoria prática em modelagem e costura para alunas de escolas públicas que sonham ingressar na moda com autonomia profissional e voz própria.
      `,
      competencies: [
        'Curadoria Museológica de Acervo Retrospectivo',
        'Mentoria Social e Formação de Novas Gerações Criativas',
        'Direção Executiva e Estratégia de Expansão Internacional',
        'Participação em Conselhos e Políticas Públicas de Moda Ética',
        'Consolidação de Marca Autoral Referência no Brasil e Exterior'
      ],
      swatches: [
        { name: 'Lã Fria Histórica Noir', color: '#0A080C', desc: 'Peças do acervo decenal' },
        { name: 'Rosa Vibrante Decenal', color: '#FF2D87', desc: 'O tom definitivo da trajetória' },
        { name: 'Prata Espelhado Gloss', color: '#FAF5FA', desc: 'Espaço expositivo da Bienal' }
      ],
      quote: 'A garota que em 2027 dobrava roupas no balcão não imaginava que chegaria a 2037 vestindo pensamentos pelo mundo. A moda é o fio que costura quem éramos com quem escolhemos nos tornar.',
      audioDuration: '2:10'
    }
  ];

  /* ==========================================================================
     2. LOOKBOOK DATA STORE (AVANT-GARDE & DARK GLOSS)
     ========================================================================== */
  const LOOKBOOK_DATA = {
    1: {
      year: '2031 — 2032',
      title: 'Sombra & Geometria: Alfaiataria Desconstrutivista',
      tag: 'Coleção de Graduação com Láurea de Honra',
      img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80',
      desc: 'Homenagem monumental à desconstrução arquitetônica e à atitude underground. Sobretudos e capas com ombros estruturados em corte angular, pespontos aparentes em rosa vibrante e forros soltos que revelam as entranhas da alfaiataria bem executada.',
      fabrics: 'Pura sarja escura encorpada (320g/m²), forros acetinados em rosa vibrante e fivelas industriais cromadas.',
      techniques: 'Modelagem tridimensional por moulage direta, costuras inglesas reforçadas e tingimento mineral preto profundo.'
    },
    2: {
      year: '2034',
      title: 'Metal & Seda: O Brilho da Noite Avant-Garde',
      tag: 'Cápsula Experimental de Residência',
      img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80',
      desc: 'Pesquisa e experimentação com drapeados líquidos e texturas brilhantes sobre tecidos fluidos. O contraste magnético entre a fluidez da seda pura e o peso de couros vegetais foscos com iluminação neon.',
      fabrics: 'Seda pura brasileira com certificado sustentável, verniz maleável e musselina de algodão.',
      techniques: 'Tingimento botânico artesanal em caldeirão de cobre, drapeado no viés e bainha enrolada à mão.'
    },
    3: {
      year: '2036 — 2037',
      title: 'A Matriz Rebelde: Alta Alfaiataria Atemporal',
      tag: 'Coleção Inaugural do Ateliê Autoral',
      img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      desc: 'O manifesto da maturidade estética alternativa. Peças criadas sob o conceito de guarda-roupa eterno: blazers unissex de caimento milimétrico, corpetes anatômicos estruturados e calças de cós alto com pregas profundas e fivelas personalizadas.',
      fabrics: 'Lã fria brasileira Super 120s, crepe de seda pura no forro interno e ferragens customizadas em aço inoxidável.',
      techniques: 'Alfaiataria tradicional com entretela de crina flutuante, caseados manuais feitos com linha de seda rosa vibrante.'
    }
  };

  /* ==========================================================================
     3. AMBIENT ATELIER SOUND SYNTHESIZER (WEB AUDIO API - 100% OFFLINE)
     ========================================================================== */
  let audioCtx = null;
  let noiseNode = null;
  let filterNode = null;
  let gainNode = null;
  let isSoundPlaying = false;
  const ambientSoundBtn = document.getElementById('ambientSoundBtn');

  function initAmbientSound() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (!isSoundPlaying) {
      // Create pink noise buffer for warm atelier tape ambiance
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      // Gentle Lowpass filter to simulate quiet, warm atelier room tone
      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.value = 420;

      gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 1.5);

      noiseNode.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      noiseNode.start();
      isSoundPlaying = true;
      ambientSoundBtn.classList.add('active');
    } else {
      if (gainNode) {
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
        setTimeout(() => {
          if (noiseNode) {
            noiseNode.stop();
            noiseNode.disconnect();
          }
          isSoundPlaying = false;
          ambientSoundBtn.classList.remove('active');
        }, 800);
      }
    }
  }

  if (ambientSoundBtn) {
    ambientSoundBtn.addEventListener('click', initAmbientSound);
  }

  /* ==========================================================================
     4. PROTAGONIST NAME CUSTOMIZATION & LOCALSTORAGE (DEFAULT: VITÓRIA CAMPIÃO)
     ========================================================================== */
  const customizerTriggerBtn = document.getElementById('customizerTriggerBtn');
  const customizerModal = document.getElementById('customizerModal');
  const customizerCloseBtn = document.getElementById('customizerCloseBtn');
  const customizerForm = document.getElementById('customizerForm');
  const protagonistNameInput = document.getElementById('protagonistNameInput');
  const presetChips = document.querySelectorAll('.preset-chip');
  const brandMonogramSymbol = document.querySelector('.monogram-symbol');
  const watermarkEl = document.querySelector('.card-watermark');

  function getStoredName() {
    return localStorage.getItem('portfolio_protagonist_name') || 'Vitória Campião';
  }

  function setProtagonistName(name) {
    const trimmed = name.trim();
    if (!trimmed) return;

    localStorage.setItem('portfolio_protagonist_name', trimmed);

    // Update all name occurrences on the page
    document.querySelectorAll('.dynamic-protagonist-name').forEach(el => {
      el.textContent = trimmed;
    });

    // Update Monogram Symbol and Watermark (Initials)
    const parts = trimmed.split(' ');
    const initials = parts.length > 1 
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : trimmed.substring(0, 2).toUpperCase();

    if (brandMonogramSymbol) {
      brandMonogramSymbol.textContent = initials;
    }
    if (watermarkEl) {
      watermarkEl.textContent = initials;
    }

    // Update document title subtly
    document.title = `${trimmed} — Arquivo 2027–2037 · Portfólio Evolutivo & Alta Moda Alternativa`;
  }

  // Initial load of stored name (Vitória Campião)
  setProtagonistName(getStoredName());

  if (customizerTriggerBtn && customizerModal) {
    customizerTriggerBtn.addEventListener('click', () => {
      protagonistNameInput.value = getStoredName();
      customizerModal.classList.add('active');
      customizerModal.setAttribute('aria-hidden', 'false');
      protagonistNameInput.focus();
    });

    customizerCloseBtn.addEventListener('click', () => {
      customizerModal.classList.remove('active');
      customizerModal.setAttribute('aria-hidden', 'true');
    });

    customizerModal.addEventListener('click', (e) => {
      if (e.target === customizerModal) {
        customizerModal.classList.remove('active');
        customizerModal.setAttribute('aria-hidden', 'true');
      }
    });

    presetChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-preset');
        protagonistNameInput.value = val;
      });
    });

    customizerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      setProtagonistName(protagonistNameInput.value);
      customizerModal.classList.remove('active');
      customizerModal.setAttribute('aria-hidden', 'true');
    });
  }

  /* ==========================================================================
     5. READING PROGRESS BAR & STICKY HEADER
     ========================================================================== */
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent}%`;
      scrollProgressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
    }

    if (siteHeader) {
      if (scrollTop > 40) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  /* ==========================================================================
     6. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('mobile-active');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('mobile-active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================================================================
     7. TIMELINE FILTERS
     ========================================================================== */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const timelineCards = document.querySelectorAll('.timeline-card');
  const activeCountLabel = document.getElementById('activeCountLabel');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');
      let visibleCount = 0;

      timelineCards.forEach(card => {
        const cardPhase = card.getAttribute('data-phase');
        if (filterValue === 'all' || cardPhase === filterValue) {
          card.style.display = 'block';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (activeCountLabel) {
        activeCountLabel.textContent = `Mostrando ${visibleCount} de ${timelineCards.length} marcos`;
      }
    });
  });

  document.querySelectorAll('.phase-pillar-card').forEach(pillar => {
    pillar.addEventListener('click', () => {
      const targetPhase = pillar.getAttribute('data-phase-target');
      const matchingTab = document.querySelector(`.filter-tab[data-filter="${targetPhase}"]`);
      if (matchingTab) {
        matchingTab.click();
      }
      const timelineSec = document.getElementById('timeline');
      if (timelineSec) {
        timelineSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ==========================================================================
     8. MILESTONE DETAIL MODAL DRAWER & AUDIO SIMULATOR
     ========================================================================== */
  const milestoneModal = document.getElementById('milestoneModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');

  const modalPhasePill = document.getElementById('modalPhasePill');
  const modalYearStamp = document.getElementById('modalYearStamp');
  const modalMilestoneTitle = document.getElementById('modalMilestoneTitle');
  const modalLocation = document.getElementById('modalLocation');
  const modalFullDescription = document.getElementById('modalFullDescription');
  const modalSwatchesContainer = document.getElementById('modalSwatchesContainer');
  const modalCompetenciesList = document.getElementById('modalCompetenciesList');
  const modalJournalQuote = document.getElementById('modalJournalQuote');
  const audioTimeLabel = document.getElementById('audioTimeLabel');
  const audioPlayerWidget = document.getElementById('audioPlayerWidget');
  const audioPlayToggle = document.getElementById('audioPlayToggle');
  const playIcon = audioPlayToggle ? audioPlayToggle.querySelector('.play-icon') : null;
  const pauseIcon = audioPlayToggle ? audioPlayToggle.querySelector('.pause-icon') : null;

  let currentMilestoneId = 1;
  let isVoicePlaying = false;
  let voiceTimer = null;

  function openMilestoneModal(id) {
    const data = MILESTONES_DATA.find(item => item.id === parseInt(id, 10));
    if (!data) return;

    currentMilestoneId = data.id;

    stopVoiceSimulation();

    modalPhasePill.textContent = data.phaseName;
    modalYearStamp.textContent = data.year;
    modalMilestoneTitle.textContent = data.title;
    modalLocation.textContent = data.location;
    modalFullDescription.innerHTML = data.fullDescription.trim().split('\n\n').map(p => `<p>${p.trim()}</p>`).join('');
    modalJournalQuote.textContent = `“${data.quote}”`;
    audioTimeLabel.textContent = data.audioDuration;

    // Render Swatches
    modalSwatchesContainer.innerHTML = '';
    data.swatches.forEach(swatch => {
      const div = document.createElement('div');
      div.className = 'swatch-item';
      div.innerHTML = `
        <span class="swatch-color-pill" style="background-color: ${swatch.color};"></span>
        <span class="swatch-label"><strong>${swatch.name}</strong> · ${swatch.desc}</span>
      `;
      modalSwatchesContainer.appendChild(div);
    });

    // Render Competencies
    modalCompetenciesList.innerHTML = '';
    data.competencies.forEach(comp => {
      const span = document.createElement('span');
      span.className = 'modal-competency-tag';
      span.textContent = comp;
      modalCompetenciesList.appendChild(span);
    });

    modalPrevBtn.disabled = currentMilestoneId <= 1;
    modalPrevBtn.style.opacity = currentMilestoneId <= 1 ? '0.4' : '1';
    modalNextBtn.disabled = currentMilestoneId >= MILESTONES_DATA.length;
    modalNextBtn.style.opacity = currentMilestoneId >= MILESTONES_DATA.length ? '0.4' : '1';

    milestoneModal.classList.add('active');
    milestoneModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMilestoneModal() {
    milestoneModal.classList.remove('active');
    milestoneModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    stopVoiceSimulation();
  }

  function toggleVoiceSimulation() {
    isVoicePlaying = !isVoicePlaying;
    if (isVoicePlaying) {
      audioPlayerWidget.classList.add('playing');
      if (playIcon) playIcon.style.display = 'none';
      if (pauseIcon) pauseIcon.style.display = 'block';

      let [mins, secs] = audioTimeLabel.textContent.split(':').map(Number);
      let totalSeconds = mins * 60 + secs;

      voiceTimer = setInterval(() => {
        if (totalSeconds > 0) {
          totalSeconds--;
          const m = Math.floor(totalSeconds / 60);
          const s = String(totalSeconds % 60).padStart(2, '0');
          audioTimeLabel.textContent = `${m}:${s}`;
        } else {
          stopVoiceSimulation();
        }
      }, 1000);
    } else {
      stopVoiceSimulation();
    }
  }

  function stopVoiceSimulation() {
    isVoicePlaying = false;
    clearInterval(voiceTimer);
    if (audioPlayerWidget) audioPlayerWidget.classList.remove('playing');
    if (playIcon) playIcon.style.display = 'block';
    if (pauseIcon) pauseIcon.style.display = 'none';
    const data = MILESTONES_DATA.find(item => item.id === currentMilestoneId);
    if (data && audioTimeLabel) {
      audioTimeLabel.textContent = data.audioDuration;
    }
  }

  if (audioPlayToggle) {
    audioPlayToggle.addEventListener('click', toggleVoiceSimulation);
  }

  document.querySelectorAll('[data-open-milestone]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-open-milestone');
      openMilestoneModal(id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeMilestoneModal);
  if (milestoneModal) {
    milestoneModal.addEventListener('click', (e) => {
      if (e.target === milestoneModal) closeMilestoneModal();
    });
  }

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      if (currentMilestoneId > 1) {
        openMilestoneModal(currentMilestoneId - 1);
      }
    });
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      if (currentMilestoneId < MILESTONES_DATA.length) {
        openMilestoneModal(currentMilestoneId + 1);
      }
    });
  }

  /* ==========================================================================
     9. CADERNO DE FORMAÇÃO (FILTER & LIVE TEXT SEARCH)
     ========================================================================== */
  const eduFilterBtns = document.querySelectorAll('.edu-filter-btn');
  const eduSearchInput = document.getElementById('eduSearchInput');
  const eduCards = document.querySelectorAll('.edu-card');

  function filterEduCards() {
    const activeFilter = document.querySelector('.edu-filter-btn.active')?.getAttribute('data-edu-filter') || 'all';
    const searchTerm = (eduSearchInput?.value || '').toLowerCase().trim();

    eduCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const textContent = card.textContent.toLowerCase();

      const matchesFilter = (activeFilter === 'all') || (category === activeFilter);
      const matchesSearch = !searchTerm || textContent.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  eduFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      eduFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterEduCards();
    });
  });

  if (eduSearchInput) {
    eduSearchInput.addEventListener('input', filterEduCards);
  }

  /* ==========================================================================
     10. LOOKBOOK LIGHTBOX
     ========================================================================== */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxYear = document.getElementById('lightboxYear');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxFabrics = document.getElementById('lightboxFabrics');
  const lightboxTechniques = document.getElementById('lightboxTechniques');

  document.querySelectorAll('[data-lightbox]').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-lightbox');
      const item = LOOKBOOK_DATA[id];
      if (!item) return;

      lightboxImg.src = item.img;
      lightboxYear.textContent = item.year;
      lightboxTitle.textContent = item.title;
      lightboxTag.textContent = item.tag;
      lightboxDesc.textContent = item.desc;
      lightboxFabrics.textContent = item.fabrics;
      lightboxTechniques.textContent = item.techniques;

      lightboxModal.classList.add('active');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });
  }

  /* ==========================================================================
     11. PRINT DOSSIER BUTTON
     ========================================================================== */
  const printDossierBtn = document.getElementById('printDossierBtn');
  if (printDossierBtn) {
    printDossierBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* ==========================================================================
     12. SHARE STORY BUTTON (COPIAR LINK)
     ========================================================================== */
  const btnShareStory = document.getElementById('btnShareStory');
  if (btnShareStory) {
    btnShareStory.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(() => {
          const originalText = btnShareStory.innerHTML;
          btnShareStory.innerHTML = `
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>Link Copiado com Sucesso!</span>
          `;
          setTimeout(() => {
            btnShareStory.innerHTML = originalText;
          }, 2400);
        });
      }
    });
  }

  /* ==========================================================================
     13. SCROLL REVEAL & STATS COUNTER ANIMATIONS (INTERSECTION OBSERVER)
     ========================================================================== */
  const elementsToReveal = document.querySelectorAll('.timeline-card, .edu-card, .lookbook-card, .narrative-col-lead, .manifesto-card');
  elementsToReveal.forEach(el => el.classList.add('reveal-init'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elementsToReveal.forEach(el => revealObserver.observe(el));

  // Stats Counter Animation
  const statNumbers = document.querySelectorAll('.meta-number[data-count]');
  let hasAnimatedStats = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimatedStats) {
        hasAnimatedStats = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-count'), 10);
          const duration = 1600;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              clearInterval(timer);
              stat.textContent = target >= 1000 ? `${target.toLocaleString('pt-BR')}+` : target;
            } else {
              stat.textContent = target >= 1000 
                ? `${Math.floor(current).toLocaleString('pt-BR')}+` 
                : Math.floor(current);
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.5 });

  const heroStatsGrid = document.querySelector('.hero-meta-grid');
  if (heroStatsGrid) {
    statsObserver.observe(heroStatsGrid);
  }

  // Keyboard navigation for modals (ESC to close, Arrow keys for prev/next)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (milestoneModal && milestoneModal.classList.contains('active')) closeMilestoneModal();
      if (customizerModal && customizerModal.classList.contains('active')) customizerModal.classList.remove('active');
      if (lightboxModal && lightboxModal.classList.contains('active')) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    } else if (milestoneModal && milestoneModal.classList.contains('active')) {
      if (e.key === 'ArrowLeft' && currentMilestoneId > 1) {
        openMilestoneModal(currentMilestoneId - 1);
      } else if (e.key === 'ArrowRight' && currentMilestoneId < MILESTONES_DATA.length) {
        openMilestoneModal(currentMilestoneId + 1);
      }
    }
  });
});
