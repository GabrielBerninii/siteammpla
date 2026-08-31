export const heroContent = {
  title: "A mobilidade de Petrolina num aplicativo só.",
  description:
    "Ônibus em tempo real, transporte escolar, vans e linhas rurais, corrida por app, táxi, moto-táxi, multas, denúncias e avisos oficiais. Um download, um cadastro, nove serviços.",
} as const;

export const campaignHighlights = [
  {
    title: "9 serviços",
    description: "Um app para tudo que é mobilidade em Petrolina",
    colorToken: "--color-amber",
  },
  {
    title: "Órgão gestor",
    description: "Operado pela autarquia de trânsito do município",
    colorToken: "--color-aqua",
  },
  {
    title: "É de Petrolina",
    description: "Feito para a cidade, com atendimento na cidade",
    colorToken: "--color-cyan",
  },
] as const;

export const navItems = [
  { label: "O que muda", href: "#o-que-muda" },
  { label: "Para você", href: "#para-voce" },
  { label: "Segurança", href: "#seguranca" },
  { label: "Como começar", href: "#como-comecar" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Quem faz", href: "#quem-faz" },
  { label: "Dúvidas", href: "#duvidas" },
] as const;

export const beforeAfterContent = {
  title: "Antes era um serviço em cada lugar.",
  titleAccent: "Agora é um só.",
  description:
    "A mobilidade de Petrolina sempre foi responsabilidade de um único órgão. O que faltava era um único lugar para o cidadão resolver tudo isso.",
  before: {
    eyebrow: "Como era até agora",
    title: "Um serviço, um canal, um horário",
    items: [
      "Um aplicativo para ver o horário do ônibus",
      "Um balcão, no horário comercial, para resolver multa",
      "Um telefone para reclamar de buraco ou semáforo apagado",
      "Um aplicativo de fora, sem vínculo com a cidade, para pedir corrida",
      "O ponto de táxi para chamar um táxi",
      "Cada um com seu cadastro, sua senha e seu horário",
    ],
  },
  after: {
    eyebrow: "Com o AMMPLA MOB",
    title: "Tudo no mesmo aplicativo",
    items: [
      "Um download",
      "Um cadastro",
      "Nove serviços de mobilidade",
      "O mesmo mapa para ônibus, van, escolar e corrida",
      "Multa, denúncia e aviso oficial no mesmo lugar",
      "Um único órgão respondendo por tudo isso",
    ],
  },
  closing: {
    lead: "Não é mais um aplicativo na sua tela.",
    accent: "É o fim de precisar de vários.",
  },
} as const;

export type Journey = {
  title: string;
  today: string;
  inApp: string;
  category: string;
  colorToken: string;
};

export const journeys: Journey[] = [
  {
    title: "Você pega ônibus",
    today:
      "Esperar no ponto sem saber se o ônibus já passou, se ainda vem, ou se vem. E chegar atrasado no trabalho por causa disso.",
    inApp:
      "Você vê onde o ônibus está antes de sair de casa, a previsão das próximas chegadas e o itinerário completo da linha, parada por parada. A tarifa aparece na tela.",
    category: "Transporte público",
    colorToken: "--color-cyan",
  },
  {
    title: "Você tem filho no transporte escolar",
    today:
      "Não saber se a criança embarcou, onde o veículo está, nem se já chegou. A ansiedade dura o trajeto inteiro.",
    inApp:
      "Você acompanha o trajeto do embarque até a escola, com aviso de chegada, sem precisar ligar para o condutor no meio da rota.",
    category: "Transporte escolar",
    colorToken: "--color-amber",
  },
  {
    title: "Você depende de van ou linha rural",
    today:
      "Horário que ninguém confirma e informação que só circula no boca a boca. Perder a van significa perder o dia.",
    inApp:
      "As vans e as linhas rurais aparecem no mesmo mapa dos outros modais, com horário e ponto de embarque.",
    category: "Transporte complementar",
    colorToken: "--color-navy-light",
  },
  {
    title: "Você precisa de uma corrida agora",
    today:
      "Preço que sobe sem explicação quando chove ou quando a festa acaba. Motorista que não tem vínculo nenhum com a cidade.",
    inApp:
      "Carro, moto-táxi ou táxi no mesmo app, com preço combinado antes de confirmar e sem tarifa dinâmica. O condutor é cadastrado pela autarquia e a corrida tem botão de emergência.",
    category: "Carro por app · Moto-táxi · Táxi",
    colorToken: "--color-red",
  },
  {
    title: "Você foi multado",
    today:
      "Descobrir a multa tarde demais, perder o prazo de defesa e ter que caçar site, login e senha para consultar algo simples.",
    inApp:
      "A consulta fica no mesmo app da mobilidade, com aviso de prazo antes de vencer — sem depender de carta chegando em casa.",
    category: "Multas e notificações",
    colorToken: "--color-navy",
  },
  {
    title: "Você quer resolver algo na cidade",
    today:
      "Ligar, reclamar, não receber protocolo e nunca saber se alguém olhou. Aí desistir e reclamar no grupo do bairro.",
    inApp:
      "Você registra com foto e localização e recebe protocolo. E passa a receber os avisos oficiais da Prefeitura sobre obra, interdição e mudança de linha.",
    category: "Canal de denúncias · Notificações oficiais",
    colorToken: "--color-aqua",
  },
];

export const services = [
  "Carro por aplicativo",
  "Táxi",
  "Moto-táxi",
  "Transporte público",
  "Transporte escolar",
  "Transporte complementar",
  "Multas e notificações",
  "Canal de denúncias",
  "Avisos da Prefeitura",
] as const;

export type TextCard = { title: string; description: string };

export const driverBenefits: TextCard[] = [
  {
    title: "Cadastro reconhecido pela Prefeitura",
    description:
      "O condutor parceiro é cadastrado e verificado junto à AMMPLA. Um registro oficial do município — que dá confiança a quem embarca e respaldo a quem dirige.",
  },
  {
    title: "Carro, moto ou táxi: tem vaga para o seu volante",
    description:
      "O aplicativo oficial atende a cidade em três modalidades. Você se cadastra na sua — e o táxi de Petrolina também chama por aqui.",
  },
  {
    title: "Tarifa regulada, sem surpresa",
    description:
      "A tarifa é regulada e previsível. O preço é estável na chuva e no horário de pico — o passageiro confia no valor, e você trabalha com regra clara, definida pelo município.",
  },
  {
    title: "Segurança acompanhada pelo município",
    description:
      "Toda corrida fica registrada, com trajeto acompanhado em tempo real e botão de emergência integrado à central de monitoramento da cidade. Proteção para o passageiro e para o condutor.",
  },
  {
    title: "Atendimento presencial no Centro de Mobilidade",
    description:
      "Precisou resolver algo, tem porta para bater: o Centro de Mobilidade AMMPLA MOB fica no Parque Municipal, na Josepha Coelho. Atendimento humanizado, de gente da nossa cidade.",
  },
  {
    title: "Canal oficial no WhatsApp",
    description:
      "Dúvidas e suporte pelo canal oficial da AMMPLA no WhatsApp: (87) 98182-7762. Quem atende conhece a cidade e as suas regras.",
  },
];

export const securityItems: TextCard[] = [
  {
    title: "Central que funciona 24 horas",
    description:
      "A AMMPLA opera o Centro Integrado de Comando e Controle 24 horas por dia, com cerca de 100 câmeras monitorando o trânsito em tempo real. Não é uma central genérica: é a mesma que acompanha a cidade.",
  },
  {
    title: "Botão de emergência na corrida",
    description:
      "Acionável durante a viagem, ligado diretamente à estrutura de monitoramento do município.",
  },
  {
    title: "Condutor cadastrado pela autarquia",
    description:
      "Quem atende pelo aplicativo passou pelo cadastro do órgão gestor de transporte da cidade.",
  },
  {
    title: "Tarifa mais estável",
    description:
      "O preço não sobe porque começou a chover ou porque a festa acabou. É combinado antes de você confirmar.",
  },
  {
    title: "Fiscalização com dado, não com achismo",
    description:
      "O mesmo monitoramento que te mostra o ônibus mostra à AMMPLA atraso, desvio de rota e itinerário não cumprido.",
  },
  {
    title: "Atendimento presencial de verdade",
    description:
      "Pontos físicos na cidade, com gente de Petrolina, para quem não quer ou não consegue resolver pelo celular.",
  },
];

export const startSteps = [
  {
    number: "1",
    title: "Baixe o aplicativo",
    description: "Gratuito, já disponível para Android. Procure por Ammpla Mob na Google Play.",
    colorToken: "--color-amber",
  },
  {
    number: "2",
    title: "Faça seu cadastro",
    description: "Uma vez só. O mesmo cadastro vale para os nove serviços.",
    colorToken: "--color-aqua",
  },
  {
    number: "3",
    title: "Escolha o que precisa",
    description: "A tela inicial pergunta: viagem, transporte público, escolar, complementar ou notícias.",
    colorToken: "--color-cyan",
  },
  {
    number: "4",
    title: "Travou? Vá a um ponto",
    description: "Instalação, cadastro e recuperação de senha são resolvidos presencialmente, sem custo.",
    colorToken: "--color-red",
  },
] as const;

export type ServicePoint = {
  title: string;
  address: string;
  label: string;
  items: readonly string[];
  phone?: { display: string; href: string };
  email?: string;
};

export const servicePoints: ServicePoint[] = [
  {
    title: "Casa do Motorista",
    address: "Parque Municipal Josepha Coelho — Petrolina-PE",
    label: "Serviços disponíveis:",
    items: ["Instalação do aplicativo", "Cadastro de novos usuários", "Recuperação de senha", "Orientações de uso"],
  },
  {
    title: "AMMPLA — Sede principal",
    address: "Rua Félix Pinto, s/n — Centro, em frente ao Estádio Paulo Coelho. CEP 56304-460",
    label: "Atendimento geral:",
    items: ["Serviços de trânsito e transporte", "Ouvidoria e acesso à informação", "Segunda a sexta, das 7h às 13h"],
    phone: { display: "(87) 3983-7124", href: "tel:+558739837124" },
    email: "ammpla.pe@gmail.com",
  },
];

export const legalCards: TextCard[] = [
  {
    title: "Órgão Gestor de Transporte e Executivo de Trânsito",
    description:
      "É essa a designação legal da AMMPLA. O aplicativo é operado por quem já responde pelo trânsito e pelo transporte de Petrolina.",
  },
  {
    title: "Política Nacional de Mobilidade Urbana — Lei nº 12.587/2012",
    description:
      "As diretrizes federais de mobilidade urbana que orientam e sustentam a atuação da autarquia no município.",
  },
  {
    title: "Código de Trânsito Brasileiro — Lei nº 9.503/1997",
    description:
      "A norma federal soberana que define as plenas competências do órgão executivo de trânsito municipal.",
  },
  {
    title: "Emenda Constitucional nº 82/2014",
    description:
      "Dispositivo que elevou a segurança viária à relevante condição de responsabilidade direta dos entes federados.",
  },
];

export type FAQItem = { question: string; answer: string | null };

export const faqItems: FAQItem[] = [
  {
    question: "O aplicativo é pago?",
    answer:
      "Não. Baixar e usar o Ammpla Mob é 100% gratuito. Você paga apenas pela corrida ou pela passagem de transporte público normal, exatamente como já fazia.",
  },
  {
    question: "Já posso baixar?",
    answer:
      "Sim, o aplicativo para passageiros já está disponível na Google Play Store. A disponibilidade para iPhone ainda aguarda confirmação oficial.",
  },
  { question: "E o aplicativo Siga Atlântico?", answer: null },
  {
    question: "Quem é responsável pelo aplicativo?",
    answer:
      "A AMMPLA — Autarquia Municipal de Mobilidade de Petrolina, em parceria direta com a Prefeitura e a desenvolvedora YAALOM.",
  },
  {
    question: "Preciso de internet para usar?",
    answer:
      "Sim, para acompanhar ônibus ao vivo e solicitar corridas. Caso necessite de apoio offline, visite qualquer um de nossos pontos presenciais.",
  },
  { question: "Serve para quem mora em Juazeiro?", answer: null },
  {
    question: "Esqueci minha senha do cadastro.",
    answer:
      "A senha pode ser redefinida no próprio aplicativo. Se preferir, vá pessoalmente à Casa do Motorista para receber auxílio rápido da nossa equipe técnica.",
  },
  {
    question: "Como aciono ajuda em emergências?",
    answer:
      "Use o botão de emergência integrado às corridas no app ou, em caso de extrema urgência, ligue para a PM pelo 190 ou o SAMU pelo 192.",
  },
];

export const footerLinks = navItems;
