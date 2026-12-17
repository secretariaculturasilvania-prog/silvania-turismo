/* =====================================================================
   DADOS DO SITE — TURISMO EM SILVÂNIA
   Para adicionar um atrativo, evento, restaurante ou hotel, copie um
   bloco existente, cole logo abaixo (com vírgula) e edite os textos.
   Não precisa mexer em mais nenhum arquivo.
   Fotos: envie o arquivo para a MESMA pasta do index.html (sem subpastas),
   com exatamente o nome indicado em "foto".

   CAMPOS OPCIONAIS de cada atrativo, restaurante e hotel:
     telefone: "(62) 3332-0000"        -> vira o botão "Ligar agora"
     whatsapp: "(62) 99999-9999"       -> vira o botão do WhatsApp
     instagram: "usuario_do_perfil"    -> vira o botão do Instagram (só o nome do perfil, sem @)
     email:    "contato@exemplo.com"   -> só nos atrativos
     lat: "-00.0000", lng: "-00.0000"  -> localização exata no mapa (use a coordenada real)
     mapa: "https://maps.app.goo.gl/..." -> ou cole o link do Google Maps (tem prioridade)

   ATENÇÃO: use sempre aspas retas ("), mantenha a vírgula no fim de cada linha
   e as chaves { } de cada bloco. Aspas curvas ou vírgula faltando quebram o site.
   ===================================================================== */
window.SITE_DATA = {

  site: {
    nome: "Turismo em Silvânia",
    portal: "https://silvania.go.gov.br",
    historia: "https://tipref.silvania.go.gov.br/touch/",   // cartão "História de Silvânia" no Acesso rápido
    enderecoPrefeitura: "Praça do Rosário, Centro — Silvânia/GO",
    responsavel: "Preencher: nome da entidade responsável por este site",
    coordenadas: "16°40′S 48°35′O",

    /* Banner da página inicial: as imagens passam sozinhas.
       Tempo de cada imagem: mude o número em "bannerSegundos" logo abaixo (padrão 5).
       Envie as fotos para a MESMA pasta do index.html. Foto que não existir é ignorada.
       Para trocar, acrescentar ou tirar, é só mexer nesta lista (use o nome exato do arquivo).
       "pos" = parte da foto que fica em evidência, no computador (ex.: "70% center").
       "posCel" = o mesmo, para o celular. Os dois são opcionais. */
    bannerSegundos: 5,
    banner: [
      { foto: "hero.jpg", pos: "0% center", posCel: "66% center" },
      { foto: "floresta-nacional.jpg" },
      { foto: "estacao-ferroviaria.jpg" },
      { foto: "igreja-sao-sebastiao.jpg" },
      { foto: "igreja-do-rosario.jpg" },
      { foto: "igreja-do-bonfim.jpg" },
      { foto: "biblioteca-municipal.jpg" },
      { foto: "casa-amarela.jpg" },
      { foto: "cavalhadas-silvania.jpg" },
      { foto: "bloco-do-id.jpg", pos: "center 25%", posCel: "55% center" },
      { foto: "lago-santo-antonio.jpg", pos: "center 55%", posCel: "88% center" }
    ],

    /* Contato do rodapé: só aparece o que estiver preenchido */
    contato: {
      telefone:  "",   // ex.: "(62) 3332-0000"
      whatsapp:  "",   // ex.: "(62) 99999-9999"
      email:     "",   // ex.: "turismo@exemplo.gov.br"
      instagram: "",   // ex.: "https://instagram.com/perfil"
      horario:   ""    // ex.: "Segunda a sexta, 8h às 17h"
    }
  },

  /* Números rápidos mostrados logo abaixo do banner */
  destaques: [
    { valor: "≈ 85 km", rotulo: "de Goiânia" },
    { valor: "1774",    rotulo: "descoberta do ouro no Arraial do Bonfim" },
    { valor: "1930",    rotulo: "inauguração da Estação Ferroviária" },
    { valor: "486 ha",  rotulo: "de Cerrado na Floresta Nacional" }
  ],

  /* Categorias do filtro "O que visitar" */
  categorias: [
    { id: "natureza",   nome: "Natureza",              icone: "folha" },
    { id: "patrimonio", nome: "História e patrimônio", icone: "igreja" },
    { id: "cultura",    nome: "Cultura e tradições",   icone: "estrela" },
    { id: "lazer",      nome: "Lazer",                 icone: "agua" }
  ],

  /* ---------------------------- ATRATIVOS ---------------------------- */
  pontos: [
    {
      id: "floresta-nacional",
      nome: "Floresta Nacional de Silvânia",
      categoria: "natureza",
      resumo: "Cerca de 486 hectares de Cerrado e mata de galeria, com trilhas, lago e observação de aves.",
      descricao: [
        "Unidade de conservação federal administrada pelo ICMBio, a Floresta Nacional de Silvânia protege uma área de Cerrado e matas de galeria — um refúgio para caminhar, descansar e observar a natureza.",
        "A estrutura inclui duas trilhas (de cerca de 1 km e 2,5 km), um pequeno lago artificial com pontes, mesas, bancos e sanitários. Há ainda biblioteca e viveiro de mudas.",
        "Para quem gosta de observação de aves, mais de 240 espécies já foram registradas na região."
      ],
      info: [
        { rotulo: "Onde fica",  valor: "Antiga Estrada Silvânia–Leopoldo de Bulhões, km 7,5 (zona rural)" },
        { rotulo: "Visitação",  valor: "Gratuita, porém controlada: entre em contato com a administração antes de ir" }
      ],
      telefone: "(62) 9221-4407",
      email: "florestasilvania.go@icmbio.gov.br",
      foto: "floresta-nacional.jpg"
    },
    {
      id: "estacao-ferroviaria",
      nome: "Estação Ferroviária (Silvânia)",
      categoria: "patrimonio",
      resumo: "Inaugurada em 1930 com a Estrada de Ferro de Goiás, hoje abriga o acervo histórico e cultural da cidade.",
      descricao: [
        "A chegada dos trilhos, em 1930, levou desenvolvimento e novas oportunidades a Silvânia e a toda a região conhecida hoje como Região Turística da Estrada de Ferro.",
        "Restaurada em 2013, a estação abriga o Acervo Histórico e Cultural do município e uma biblioteca, além de receber festas e eventos da cidade."
      ],
      info: [
        { rotulo: "Onde fica", valor: "Av. Dom Bôsco, bairro Nossa Senhora de Fátima" },
        { rotulo: "Visitação", valor: "De segunda a sexta-feira (confirme os horários antes de ir)" }
      ],
      foto: "estacao-ferroviaria.jpg"
    },
    {
      id: "igreja-sao-sebastiao",
      nome: "Igreja de São Sebastião",
      categoria: "patrimonio",
      resumo: "Construída por volta de 1870 por mãos escravizadas; tombada como patrimônio municipal e estadual.",
      descricao: [
        "Uma das construções mais simbólicas do patrimônio histórico de Silvânia, a igreja foi erguida por pessoas escravizadas por volta de 1870.",
        "É tombada como patrimônio histórico municipal e estadual e faz parte do conjunto que preserva a memória colonial da cidade."
      ],
      info: [
        { rotulo: "Onde fica", valor: "Praça São Sebastião, bairro São Sebastião" }
      ],
      foto: "igreja-sao-sebastiao.jpg"
    },
    {
      id: "igreja-do-rosario",
      nome: "Igreja do Rosário",
      categoria: "patrimonio",
      resumo: "No coração do Centro, junto à praça que dá nome ao largo principal da cidade.",
      descricao: [
        "Localizada no Centro, a Igreja do Rosário faz parte do roteiro de caminhada pelo centro histórico, ao lado da Praça do Rosário.",
        "Texto a completar: acrescente aqui a história da igreja, datas e curiosidades."
      ],
      info: [
        { rotulo: "Onde fica", valor: "Rua Senador Canedo, Centro" }
      ],
      foto: "igreja-do-rosario.jpg"
    },
    {
      id: "igreja-do-bonfim",
      nome: "Igreja do Bonfim",
      categoria: "patrimonio",
      resumo: "Patrimônio ligado ao Arraial do Bonfim, nome original da cidade nascida do ouro.",
      descricao: [
        "Silvânia nasceu como Arraial do Bonfim, a partir da descoberta de ouro em 1774. A Igreja do Bonfim é citada entre os marcos arquitetônicos que testemunharam a história da cidade.",
        "Texto a completar: acrescente aqui endereço, datas e horários de visitação."
      ],
      info: [
        { rotulo: "Onde fica", valor: "Endereço a confirmar" }
      ],
      foto: "igreja-do-bonfim.jpg"
    },
    {
      id: "biblioteca-municipal",
      nome: "Biblioteca Municipal Coronel Pirineus",
      categoria: "patrimonio",
      resumo: "Importante espaço cultural e histórico de Silvânia, na Avenida Dona Luiza, ao lado do Banco Itaú.",
      descricao: [
        "A Biblioteca Municipal Coronel Pirineus é um importante espaço cultural e histórico de Silvânia."
      ],
      info: [
        { rotulo: "Onde fica", valor: "Avenida Dona Luiza, Centro (ao lado do Banco Itaú)" }
      ],
      mapa: "https://maps.app.goo.gl/LFSTt61jDBWqk5yAA",
      foto: "biblioteca-municipal.jpg"
    },
    {
      id: "casa-amarela",
      nome: "Casa Amarela — Galeria Escola de Arte",
      categoria: "cultura",
      resumo: "Galeria Escola de Arte com acervo de artistas locais e de todo o estado de Goiás.",
      descricao: [
        "A Casa Amarela conta com um acervo que valoriza a identidade cultural de Silvânia: obras de artistas locais como Zé Cidadão e Natalino, além de produções de artistas populares da região.",
        "O público pode apreciar pinturas em tela, esculturas em madeira, peças em argila e trabalhos de diversos artistas de Goiás."
      ],
      info: [
        { rotulo: "O que ver", valor: "Pinturas em tela, esculturas em madeira e peças em argila" },
        { rotulo: "Onde fica", valor: "Veja a rota no mapa" }
      ],
      mapa: "https://maps.app.goo.gl/ista1UfTtBbBdPHx9",
      foto: "casa-amarela.jpg"
    },
    {
      id: "cavalhadas-silvania",
      nome: "Cavalhadas de Silvânia",
      categoria: "cultura",
      resumo: "Depois de quase um século, as Cavalhadas voltaram a Silvânia: o embate entre Mouros e Cristãos, em setembro.",
      descricao: [
        "A retomada das Cavalhadas em Silvânia aconteceu em 2024, com uma apresentação simbólica das Cavalhadas de Luziânia.",
        "Silvânia reviveu sua história!",
        "Depois de quase um século, as Cavalhadas retornaram com toda a força da fé, da cultura e da tradição que marcam a identidade do nosso povo. Nos dias 20 e 21 de setembro, o Estádio Caixetão se transformou em um verdadeiro teatro a céu aberto, onde o embate entre Mouros e Cristãos emocionou gerações e uniu toda a cidade.",
        "Foram dias de celebração, dedicação e orgulho silvaniense. As Cavalhadas 2025 mostraram que o passado continua vivo — e que essa tradição voltou para ficar.",
        "Nossa gratidão especial ao Excelentíssimo Prefeito Carlos Mayer, pelo apoio incondicional e visão em prol da cultura silvaniense; ao Excelentíssimo Imperador das Cavalhadas 2025, Ricardo Guerra, pela liderança e dedicação que tornaram este sonho realidade; ao Secretário de Cultura, João Batista (Gargantinha), pela incansável atuação à frente desta grande realização; ao Rei Cristão Rodolfo Brandão e ao Rei Mouro Myke Ribeiro, que encabeçaram com bravura e emoção esse histórico resgate das Cavalhadas de Silvânia.",
        "As Cavalhadas voltaram para ficar. E esse é o nosso presente para Silvânia e para as próximas gerações."
      ],
      info: [
        { rotulo: "Quando",    valor: "Setembro (datas a confirmar a cada ano)" }
      ],
      foto: "cavalhadas-silvania.jpg"
    },
    {
      id: "bloco-do-id",
      nome: "Bloco do ID",
      categoria: "cultura",
      resumo: "Carnaval fora de época de Silvânia, realizado desde 2014, que homenageia pessoas importantes da comunidade.",
      descricao: [
        "O Bloco do ID é um carnaval fora de época, realizado em Silvânia desde 2014. Nasceu em 2013, de uma conversa entre amigos, com o desejo de criar um carnaval diferente: um bloco que desce a avenida principal da cidade cantando e dançando a própria música e a própria história.",
        "O nome é uma homenagem ao ID, querido por todos que o conhecem e lembrado como uma pessoa pura, \"adulta com mente de criança\". Um nome curto, fácil de guardar e ligado a uma causa nobre.",
        "A cada edição o bloco homenageia uma pessoa importante para a comunidade, alternando entre homem e mulher, e cria uma marchinha e um boneco para o homenageado."
      ],
      info: [
        { rotulo: "Quando", valor: "Maio de 2027 (dia a confirmar)" }
      ],
      foto: "bloco-do-id.jpg"
    },
    {
      id: "lago-santo-antonio",
      nome: "Lago Santo Antônio e Pedrinhas",
      categoria: "lazer",
      resumo: "Área de lazer ao ar livre nos bairros Santo Antônio e Pedrinhas.",
      descricao: [
        "Espaço para passeio e lazer junto à água, frequentado pelos moradores da cidade.",
        "Texto a completar: acrescente aqui como chegar, estrutura e melhores horários."
      ],
      info: [
        { rotulo: "Onde fica", valor: "Bairros Santo Antônio e Pedrinhas" }
      ],
      foto: "lago-santo-antonio.jpg"
    }
  ],

  /* ----------------------------- EVENTOS ----------------------------- */
  eventos: [
    { mes: "Março ou abril",   nome: "Semana Santa", nota: "Missas, procissões e os cantos da Verônica e do Perdão" },
    { mes: "Maio",             nome: "Carnaval fora de época — Bloco do ID", nota: "Edição de 2027 em maio; dia a confirmar" },
    { mes: "Junho / julho",    nome: "Pamonhada na Estação" },
    { mes: "Julho",            nome: "Encontro de Folias" },
    { mes: "Agosto",           nome: "Baile dos Anos 60" },
    { mes: "Setembro",         nome: "Festa Literária de Silvânia" },
    { mes: "Setembro",         nome: "Festa das Cavalhadas de Silvânia", nota: "Datas a confirmar" },
    { mes: "Outubro",          nome: "Festival Gastronômico de Silvânia (Caturama)" },
    { mes: "Novembro e dezembro", nome: "Natal Luz" },
    { mes: "Dezembro",         nome: "Cantada de Natal" }
  ],
  outrasFestas: [
    "ExpoAgro", "Folia do Divino Pai Eterno", "Festa de São Sebastião",
    "Aniversário da Cidade", "Cavalgada das Mulheres"
  ],

  /* ------------------------- ONDE COMER ------------------------------ */
  comer: [
    { nome: "Churrascaria O Costelão", tipo: "Self-service por quilo",
      detalhe: "Terça a domingo, 11h às 14h. Quintas à noite (18h–22h): sushi.",
      endereco: "Parque Anchieta", telefone: "(62) 99674-7171" },
    { nome: "Restaurante Familiar", tipo: "Comida variada",
      endereco: "Av. Dom Bôsco, Nossa Sra. de Fátima", telefone: "(62) 3332-3337" },
    { nome: "Galetos", tipo: "Churrasquinho, porções e bebidas diversas",
      telefone: "(62) 99996-6613",
      mapa: "https://maps.app.goo.gl/1mz4FSATUDSui9gi7" },
    { nome: "Churrascaria Moretto", tipo: "Churrasco",
      detalhe: "Almoço de terça a domingo, 11h às 14h. Sábado e domingo: rodízio de costela e picanha.",
      whatsapp: "(66) 99259-2020", instagram: "churrascaria.moretto",
      mapa: "https://maps.app.goo.gl/ysUYL4BBSKoPqz139" },
    { nome: "Recanto do Sabor",
      endereco: "Rua 8, Qd. 17, nº 310, Nossa Sra. de Fátima", telefone: "(62) 99800-3366",
      instagram: "restaurante.recantodo_sabor", mapa: "https://maps.app.goo.gl/HsVCrG6ARHna77BL8" },
    { nome: "NSA Burguer", tipo: "Hambúrguer na brasa",
      detalhe: "Terça a domingo, 18h às 23h30.",
      whatsapp: "(62) 99944-8396", instagram: "nsa_burguer",
      mapa: "https://maps.app.goo.gl/GLYG6vayox2Zq9WB8" },
    { nome: "Restaurante Tradição", tipo: "Comida caseira",
      endereco: "Rua Xavier de Almeida, Centro", telefone: "(62) 3332-3015" },
    { nome: "Simprão Caldos", tipo: "Caldos, hambúrgueres, crepes, tapiocas e sucos",
      detalhe: "Quarta a segunda, 19h às 23h.",
      endereco: "Rua 06, nº 125, Nossa Sra. de Fátima", telefone: "(62) 99996-0371" },
    { nome: "De Paula Sanduicheria", tipo: "Sanduíches feitos na hora",
      endereco: "Praça Celso Silva", telefone: "(62) 99806-5174" },
    { nome: "Fribom Sorvetes e Pizzaria", tipo: "Sorvetes, milk-shakes, açaí e pizzas",
      endereco: "Av. Mário Ferreira", telefone: "(62) 3332-3032" },
    { nome: "LS Pizzaria", tipo: "Pizzas salgadas e doces",
      endereco: "Av. Padre Leandro Caliman", telefone: "(62) 99998-3070" },
    { nome: "Restaurante e Lanchonete Quilombo", tipo: "Salgados, bolos, pamonha e pratos salgados",
      endereco: "GO-010", telefone: "(62) 3332-9017" }
  ],

  /* ------------------------- ONDE FICAR ------------------------------ */
  ficar: [
    { nome: "Astros Hotel", detalhe: "32 leitos, ar-condicionado, Wi-Fi, estacionamento coberto e café da manhã.",
      endereco: "Av. Mário Ferreira, 188, Setor Central", telefone: "(62) 3332-3111", whatsapp: "(62) 99858-8824",
      instagram: "hotelastros" },
    { nome: "Hotel Dom Bosco", detalhe: "26 leitos, quarto adaptado, ar-condicionado, estacionamento e café da manhã.",
      endereco: "Av. Dom Bosco, Residencial Anchieta", telefone: "(62) 3332-1702", whatsapp: "(62) 99841-6557",
      instagram: "hoteldombosco_" },
    { nome: "Hotel Rio Vermelho", detalhe: "25 leitos, ar-condicionado ou ventilador e café da manhã.",
      endereco: "Rua 07, nº 29, Nossa Sra. de Fátima", telefone: "(62) 3332-2318", whatsapp: "(62) 99945-8617",
      instagram: "hotel.riovermelho" },
    { nome: "Pousada Corumbá", detalhe: "10 leitos, acomodações simples, com pão e café da manhã.",
      endereco: "Av. Mário Ferreira, Centro", telefone: "(62) 3332-1403" },
    { nome: "Hotel Bonfim", detalhe: "52 apartamentos, quartos modernos e espaço para eventos. Reservas pelo WhatsApp.",
      endereco: "R. Irmã Teresinha, Setor Sul", telefone: "(62) 3900-0101", whatsapp: "(62) 3900-0101",
      instagram: "reserva.hotelbonfim" }
  ],

  /* ------------------------- COMO CHEGAR ----------------------------- */
  chegar: {
    distancias: [
      { de: "Goiânia",  km: "cerca de 85 km" },
      { de: "Brasília", km: "cerca de 180 km" }
    ],
    rodovias: "GO-139, GO-147, GO-390 e GO-437",
    texto: "Silvânia fica na Região Turística da Estrada de Ferro e é atendida por quatro rodovias estaduais. A cidade também é servida pela Ferrovia Centro-Atlântica.",
    mapa: "https://www.google.com/maps/search/?api=1&query=Silv%C3%A2nia+GO"
  },

  /* --------------------------- GALERIA ------------------------------- */
  /* Exemplo: { src: "galeria-01.jpg", legenda: "Estação Ferroviária ao entardecer" } */
  galeria: [],

  /* ---------------------------- VÍDEOS ------------------------------- */
  /* Hospede o vídeo no YouTube (gratuito) e informe só o código do vídeo.
     Exemplo: { titulo: "Silvânia vista de cima", youtube: "dQw4w9WgXcQ" } */
  videos: []
};
