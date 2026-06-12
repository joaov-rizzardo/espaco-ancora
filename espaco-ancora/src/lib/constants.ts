import type { Professional, Service, Testimonial, FaqItem, ContactInfo, NavLink, Step } from '@/types'

export const PROFESSIONAL: Professional = {
  name: 'Dra. Camila Rodrigues',
  crp: 'CRP 06/142857',
  title: 'Psicóloga Clínica',
  specialization: 'Terapia Cognitivo-Comportamental (TCC)',
  bio: 'Acredito que cada pessoa carrega em si a capacidade de transformação. Meu trabalho é criar um espaço seguro para que você possa explorá-la. Com mais de 8 anos de experiência em TCC, acompanho adultos e adolescentes que buscam superar ansiedade, depressão e bloqueios emocionais — seja presencialmente em São Paulo ou online, para onde você estiver.',
  education: [
    { title: 'Graduação em Psicologia', institution: 'Universidade de São Paulo (USP)' },
    { title: 'Especialização em TCC', institution: 'Instituto de Terapia Cognitiva (ITC-SP)' },
    { title: 'Mestranda em Psicologia Clínica', institution: 'UNIFESP' },
  ],
  yearsOfExperience: 8,
  patientsServed: 500,
  satisfactionRate: 98,
  modalityCount: 2,
}

export const SERVICES: Service[] = [
  {
    id: 'individual',
    icon: 'Heart',
    title: 'Psicoterapia Individual',
    description: 'Atendimento focado no autoconhecimento e na superação de bloqueios emocionais. Trabalhamos juntos para identificar padrões de pensamento que limitam o seu bem-estar e desenvolver ferramentas práticas para mudá-los.',
    duration: '50 min',
    modality: 'Presencial ou Online',
  },
  {
    id: 'anxiety',
    icon: 'Wind',
    title: 'Terapia para Ansiedade',
    description: 'Suporte especializado para quem convive com preocupação excessiva, ataques de pânico ou ansiedade generalizada. A TCC oferece técnicas comprovadas para reduzir a intensidade e a frequência dos episódios.',
    duration: '50 min',
    modality: 'Presencial ou Online',
  },
  {
    id: 'depression',
    icon: 'Sun',
    title: 'Acompanhamento para Depressão',
    description: 'Espaço de escuta e cuidado para quem enfrenta tristeza profunda, falta de motivação ou anedonia. O processo terapêutico ajuda a restaurar o sentido e a energia para o dia a dia.',
    duration: '50 min',
    modality: 'Presencial ou Online',
  },
  {
    id: 'personal-growth',
    icon: 'Sprout',
    title: 'Desenvolvimento Pessoal',
    description: 'Para quem busca autoconhecimento, melhora nos relacionamentos ou clareza sobre seus objetivos de vida. Não é preciso estar em crise para se beneficiar da terapia.',
    duration: '50 min',
    modality: 'Presencial ou Online',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ana-paula',
    text: 'A Dra. Camila mudou minha vida. Em 6 meses de terapia consegui superar uma ansiedade que me paralisava há anos. Aprendi a identificar meus gatilhos e hoje tenho ferramentas reais para lidar com situações difíceis. Não sei como seria minha vida sem esse processo.',
    author: 'Ana Paula M.',
    monthsInTherapy: 8,
    rating: 5,
  },
  {
    id: 'ricardo',
    text: 'Cheguei à terapia desacreditado, achando que não ia funcionar para mim. Me enganei. A abordagem da Dra. Camila é ao mesmo tempo acolhedora e prática. Aprendi coisas sobre mim mesmo que nunca imaginei. Hoje me relaciono muito melhor com as pessoas ao meu redor.',
    author: 'Ricardo S.',
    monthsInTherapy: 12,
    rating: 5,
  },
  {
    id: 'fernanda',
    text: 'Faço terapia online e o resultado é incrível. No começo tinha dúvidas sobre o formato, mas a qualidade do atendimento é exatamente a mesma. A Dra. Camila cria um ambiente de segurança mesmo pela tela. Recomendo sem hesitação para qualquer pessoa que esteja considerando dar esse passo.',
    author: 'Fernanda L.',
    monthsInTherapy: 6,
    rating: 5,
  },
  {
    id: 'marcos',
    text: 'Passei por um período muito difícil de depressão e a terapia foi fundamental na minha recuperação. A Dra. Camila nunca me fez sentir julgado. Com paciência e competência, me ajudou a encontrar um caminho. Hoje me sinto capaz de enfrentar os desafios da vida com muito mais leveza.',
    author: 'Marcos T.',
    monthsInTherapy: 4,
    rating: 5,
  },
]

export const FAQ: FaqItem[] = [
  {
    id: 'primeira-consulta',
    question: 'Como funciona a primeira consulta?',
    answer: 'A primeira sessão é uma consulta de acolhimento com duração de 50 minutos, sem custo. Nela, nos conhecemos, você conta um pouco sobre o que te trouxe até aqui e alinhamos expectativas. Não há compromisso — você decide depois se quer iniciar o processo.',
  },
  {
    id: 'frequencia',
    question: 'Com que frequência acontecem as sessões?',
    answer: 'As sessões geralmente têm frequência semanal, especialmente no início do processo. À medida que avançamos, podemos ajustar a frequência para quinzenal de acordo com suas necessidades e evolução. Cada caso é único.',
  },
  {
    id: 'terapia-online',
    question: 'A terapia online tem a mesma eficácia?',
    answer: 'Sim. Diversas pesquisas clínicas confirmam que a TCC online tem eficácia equivalente à presencial para a maioria dos casos. Muitos pacientes, inclusive, relatam que se sentem mais à vontade em casa, o que facilita o processo terapêutico.',
  },
  {
    id: 'sigilo',
    question: 'O sigilo é garantido?',
    answer: 'Absolutamente. O sigilo terapêutico é um dever ético e legal do psicólogo, regulamentado pelo Conselho Federal de Psicologia. Tudo o que é dito nas sessões fica entre nós, salvo situações raríssimas previstas em lei (como risco de vida iminente).',
  },
  {
    id: 'valores',
    question: 'Qual o valor das sessões?',
    answer: 'Os valores são alinhados no primeiro contato, de acordo com o formato e frequência escolhidos. Trabalho com uma tabela de honorários justa e, em alguns casos, posso oferecer valores sociais. Entre em contato para conversarmos.',
  },
  {
    id: 'duracao',
    question: 'Quanto tempo dura o processo terapêutico?',
    answer: 'Não existe um tempo fixo — depende de cada pessoa, do objetivo e da profundidade do trabalho. Processos focados em uma queixa específica podem durar de 3 a 6 meses. Processos de autoconhecimento mais amplos costumam ser mais longos. Avaliamos juntos ao longo do caminho.',
  },
]

export const CONTACT: ContactInfo = {
  phone: '11987654321',
  phoneFormatted: '(11) 98765-4321',
  email: 'contato@espacoancora.com.br',
  address: 'Rua Haddock Lobo, 595 — Sala 112',
  neighborhood: 'Cerqueira César, São Paulo/SP',
  instagram: '@espacoancora.psi',
  hours: {
    weekdays: 'Seg a Sex: 8h às 20h',
    saturday: 'Sáb: 8h às 13h',
  },
  whatsappMessage: 'Olá, gostaria de agendar uma consulta!',
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

export const STEPS: Step[] = [
  {
    number: 1,
    title: 'Entre em contato',
    description: 'Mande uma mensagem pelo WhatsApp ou preencha o formulário. Respondemos em até 24h.',
  },
  {
    number: 2,
    title: 'Consulta de acolhimento',
    description: 'Primeira sessão gratuita de 50 min para nos conhecermos e alinharmos expectativas.',
  },
  {
    number: 3,
    title: 'Início do processo',
    description: 'Definimos a frequência e modalidade das sessões de acordo com suas necessidades.',
  },
  {
    number: 4,
    title: 'Evolução contínua',
    description: 'Acompanhamento semanal com progresso monitorado e ajustes ao longo do processo.',
  },
]

export const SERVICE_OPTIONS = [
  'Psicoterapia Individual',
  'Terapia para Ansiedade',
  'Acompanhamento para Depressão',
  'Desenvolvimento Pessoal',
  'Não sei ainda',
]

export const STATS = [
  { value: 8, suffix: '+', label: 'Anos de experiência' },
  { value: 500, suffix: '+', label: 'Pacientes atendidos' },
  { value: 98, suffix: '%', label: 'Satisfação' },
  { value: 2, suffix: '', label: 'Modalidades' },
]
