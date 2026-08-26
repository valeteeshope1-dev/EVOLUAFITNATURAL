import { LandingPageContent } from '../types';
// @ts-ignore
import bonusAlongamentoImg from '../assets/images/bonus_alongamento_box_1787705881946.jpg';
// @ts-ignore
import bonusReceitasImg from '../assets/images/bonus_receitas_box_1787705894377.jpg';
// @ts-ignore
import bonusTreinosCasaImg from '../assets/images/bonus_treinos_casa_box_1787705910747.jpg';
// @ts-ignore
import bonusTreinosGestantesImg from '../assets/images/bonus_treinos_gestantes_box_1787705924623.jpg';

export const defaultLandingContent: LandingPageContent = {
  notificationText: "OFERTA DE LANÇAMENTO • DE R$89,90 POR APENAS R$19,90",
  showNotification: true,
  headlineHighlight: "PROTOCOLO NATURAL DE 25 DIAS",
  headlineMain: "O FREIO INVISÍVEL QUE IMPEDE SEU CORPO DE QUEIMAR GORDURA EM 7 DIAS",
  subheadline: "Descubra o protocolo que está ajudando milhares de pessoas a reduzirem medidas, controlarem a fome e acelerarem seus resultados sem dietas extremas.",
  
  vslTitle: "Como o Método Manjaro Natural funciona para desinflamar e derreter gordura em 25 dias",
  vslViews: "5.197 pessoas estão assistindo esse vídeo agora...",
  vslDuration: "14:20",
  vslSimulatedProgress: 4.8,
  showCtaImmediately: true,
  ctaDelaySeconds: 12,
  
  productName: "Método Manjaro Natural 25 Dias",
  productShortDesc: "O protocolo natural definitivo para queima de gordura aceleração metabólica e perda de até 10kg em 25 dias.",
  
  phase1Title: "FASE 1: Desinflamação & Reset Digestivo (Dias 1 a 7)",
  phase1Desc: "Foco total em desinchar e limpar o organismo. Você elimina toxinas acumuladas, combate a retenção de líquido de forma rápida e prepara o seu metabolismo para queimar gordura profunda.",
  
  phase2Title: "FASE 2: Aceleração da Queima Natural (Dias 8 a 18)",
  phase2Desc: "Nessa fase, ativamos o metabolismo termogênico. O seu corpo passa a utilizar os depósitos de gordura localizada como principal fonte de energia natural, controlando a fome.",
  
  phase3Title: "FASE 3: Consolidação & Controle de Medidas (Dias 19 a 25)",
  phase3Desc: "Fase de estabilização do peso alcançado e blindagem contra o efeito sanfona. Você consolida hábitos sustentáveis, mantendo os resultados de forma contínua e saudável.",

  deliverablesTitle: "O Que Você Vai Receber no Método Manjaro Natural",
  deliverables: [
    {
      id: "del-1",
      title: "Método Manjaro Natural 25 Dias",
      desc: "Guia completo com o cronograma detalhado de 25 dias de estratégias alimentares funcionais, focado em alta queima e controle de compulsão.",
      icon: "BookOpen"
    },
    {
      id: "del-2",
      title: "Guia Completo de Organização Alimentar",
      desc: "Como planejar suas refeições de forma simples e barata sem precisar passar horas cozinhando ou gastar em mercados caros.",
      icon: "Utensils"
    },
    {
      id: "del-3",
      title: "Plano de Execução e Estratégias Práticas",
      desc: "Folhas de controle e passos acionáveis para você começar hoje mesmo e acompanhar sua evolução dia após dia de forma tranquila.",
      icon: "Droplets"
    },
    {
      id: "del-4",
      title: "Acesso Imediato Vitalício",
      desc: "Receba o acesso em menos de 2 minutos no seu e-mail para abrir no celular, tablet ou computador quando e onde quiser.",
      icon: "Users"
    }
  ],

  priceOriginal: 89.90,
  priceDiscounted: 19.90,
  checkoutUrl: "https://pay.cakto.com.br/pm8j3dv_977099",
  whatsappUrl: "https://wa.me/5500000000000?text=Quero%20saber%20mais%20sobre%20o%20Metodo%20Manjaro%20Natural%2025%20Dias",
  installmentsMax: 4,
  
  guaranteeDays: 7,
  guaranteeText: "Você poderá acessar todo o conteúdo e testar o método sem riscos. Se por qualquer motivo não gostar do material ou não se adaptar ao método, basta entrar em contato dentro do prazo de 7 dias e devolveremos 100% do valor investido. Sem burocracia, sem complicações. O risco é totalmente nosso.",
  
  caktoConfig: {
    mode: 'transparent',
    clientId: 'Ze8OMapOc70fyH4TZahdnArNmeb9smkmf9zwmp40',
    clientSecret: 'uodT4q7XEfMnZJH5O01keilaCCWczeqqsK0nfXFtDNYvWGp3lMMpIz0GjtL1ZjExpIUHNQGM5XfVS4OHx2mNLG8ocB51TU8Y5dWz1FqpNA4p23ExuSAaGpRDw8zsDiOX',
    checkoutUrl: 'https://pay.cakto.com.br/pm8j3dv_977099'
  },
  
  bonuses: [
    {
      id: "b-1",
      title: "Alongamento e Mobilidade",
      description: "Guia completo de mobilidade e flexibilidade para acelerar seus resultados, aliviar dores e melhorar a postura de forma prática.",
      originalPrice: 97.00,
      coverImage: bonusAlongamentoImg
    },
    {
      id: "b-2",
      title: "250 Receitas Low Carb",
      description: "Receitas práticas, rápidas e saborosas para todas as refeições do seu dia, mantendo sua alimentação deliciosa e nutritiva.",
      originalPrice: 147.00,
      coverImage: bonusReceitasImg
    },
    {
      id: "b-3",
      title: "Treinos Rápidos em Casa",
      description: "Protocolos de treinos eficientes de 15 minutos para queimar calorias sem sair de casa e sem necessidade de equipamentos.",
      originalPrice: 97.00,
      coverImage: bonusTreinosCasaImg
    },
    {
      id: "b-4",
      title: "Treinos Para Gestantes",
      description: "Exercícios adaptados, leves e 100% seguros com foco em bem-estar, disposição e saúde para futuras mamães.",
      originalPrice: 97.00,
      coverImage: bonusTreinosGestantesImg
    }
  ],
  
  testimonials: [
    {
      id: "t-1",
      name: "Sabrina Vasconcelos",
      age: 34,
      weightLost: "Perdeu 7.8 kg",
      beforeImage: "https://i.ibb.co/FL7MKvFc/img3.jpg",
      afterImage: "https://i.ibb.co/FL7MKvFc/img3.jpg",
      imageUrl: "https://i.ibb.co/FL7MKvFc/img3.jpg",
      body: "Eu estava totalmente sem ânimo e as roupas não serviam mais. No 4º dia já senti minhas pernas e barriga desinchando. Em 25 dias, perdi mais de 7.8 kg e recuperei o meu guarda-roupas inteiro! Recomendo super o Método Manjaro!"
    },
    {
      id: "t-2",
      name: "Mariana G. Couto",
      age: 29,
      weightLost: "Eliminou 9.2 kg",
      beforeImage: "https://i.ibb.co/rf1PtD73/IMG8-EMAGRECIMENTO.jpg",
      afterImage: "https://i.ibb.co/rf1PtD73/IMG8-EMAGRECIMENTO.jpg",
      imageUrl: "https://i.ibb.co/rf1PtD73/IMG8-EMAGRECIMENTO.jpg",
      body: "O cansaço diário sumiu, minha indisposição foi embora. O Método Manjaro Natural mudou meus hábitos de verdade. Hoje tenho muito mais energia, as receitas são incríveis e fáceis de fazer e perdi 9.2 kg."
    },
    {
      id: "t-3",
      name: "Carla Pinheiro",
      age: 41,
      weightLost: "Ficou -6.5 kg",
      beforeImage: "https://i.ibb.co/k63XD3yf/IMG10-EMAGRECIMENTO.jpg",
      afterImage: "https://i.ibb.co/k63XD3yf/IMG10-EMAGRECIMENTO.jpg",
      imageUrl: "https://i.ibb.co/k63XD3yf/IMG10-EMAGRECIMENTO.jpg",
      body: "Depois da gravidez não conseguia de jeito nenhum perder aquela gordura embaixo do umbigo. Fiz o passo a passo com afinco e a retenção de líquidos foi embora. Minha autoestima é outra hoje!"
    }
  ],

  facebookComments: [
    {
      id: "fb-1",
      author: "Juliana Mendes",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
      text: "Gente, eu estava super na dúvida se funcionava mesmo, mas juro pra vocês que é sensacional. Comecei tem 12 dias e já perdi 4.5kg. O cardápio de chás mágicos e os planos são super práticos de seguir!",
      likes: 147,
      time: "há 12 minutos",
      replies: [
        {
          id: "fb-1-rep-1",
          author: "Beatriz Santos",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80",
          text: "Menina, simmm! Eu estou na fase 2 também e já perdi 3.8kg, sem aquela fraqueza ou tontura de dieta maluca.",
          likes: 24,
          time: "há 8 minutos"
        }
      ]
    },
    {
      id: "fb-2",
      author: "Renata Oliveira Castro",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
      text: "Só o e-book das 250 receitas lowcarb e os treinos rápidos em casa já pagam esse valor de R$19,90 sorrindo! Meu deus, fiz o bolo de caneca ontem pras crianças e amaram. Podem comprar sem medo nenhum kkkk.",
      likes: 92,
      time: "há 26 minutos"
    },
    {
      id: "fb-3",
      author: "Patrícia Albuquerque",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
      text: "O guia do Método Manjaro 25 dias é super intuitivo. As compras do cardápio são super baratas. Menos comida processada e mais comida de verdade que faz secar real. Estou amando os resultados no espelho.",
      likes: 64,
      time: "há 45 minutos"
    }
  ],

  faqs: [
    {
      id: "faq-1",
      question: "O acesso é imediato?",
      answer: "Sim! Imediatamente após a confirmação do pagamento (que leva menos de 10 segundos no Pix ou Cartão de Crédito), você recebe um e-mail com o link de acesso exclusivo para baixar todo o material e começar os seus 25 dias imediatamente."
    },
    {
      id: "faq-2",
      question: "Por quanto tempo terei acesso?",
      answer: "Você terá acesso vitalício! O material será seu para sempre e você poderá consultar, baixar e utilizar quando e quantas vezes quiser nas suas próximas jornadas."
    },
    {
      id: "faq-3",
      question: "Preciso fazer dieta restritiva?",
      answer: "De jeito nenhum! O Método Manjaro Natural 25 Dias ensina você a gerenciar sua alimentação de forma saudável e sustentável. Nada de passar fome ou se alimentar apenas de líquidos. O guia é feito para adaptar-se à sua rotina comum."
    },
    {
      id: "faq-4",
      question: "Os bônus estão inclusos?",
      answer: "Sim, todos os 4 bônus especiais (Alongamento e Mobilidade, 250 Receitas Low Carb, Treinos em Casa e Treinos para Gestantes) estão inclusos gratuitamente no pagamento único de R$ 19,90. Você não pagará nenhum valor adicional."
    },
    {
      id: "faq-5",
      question: "Como funciona a garantia?",
      answer: "É super simples! Você tem uma garantia incondicional de 7 dias. Se nesse período você sentir que o material não atendeu suas expectativas ou simplesmente mudou de ideia, envie-nos um e-mail e devolvemos 100% do seu dinheiro, sem chatices."
    },
    {
      id: "faq-6",
      question: "Posso acessar pelo celular?",
      answer: "Com certeza! Todo o conteúdo está totalmente otimizado para celulares, tablets, computadores e leitores digitais. Você pode baixar em PDF e acessar em qualquer aparelho, online ou offline!"
    }
  ],

  primaryColor: 'emerald',
  resultsCarouselImages: [
    "https://i.ibb.co/FbDvJr2P/Chat-GPT-Image-18-de-jun-de-2026-22-09-38.png#emoji=%F0%9F%98%8A&x=50&y=18&size=50",
    "https://i.ibb.co/knnKD3F/Chat-GPT-Image-18-de-jun-de-2026-22-09-26.png#emoji=%F0%9F%98%8A&x=50&y=18&size=50",
    "https://i.ibb.co/CshVQdpH/Chat-GPT-Image-18-de-jun-de-2026-22-09-44.png#emoji=%F0%9F%98%8A&x=50&y=18&size=50",
    "https://i.ibb.co/tMxrhBdg/Chat-GPT-Image-18-de-jun-de-2026-22-09-33.png#emoji=%F0%9F%98%8A&x=50&y=18&size=50",
    "https://i.ibb.co/JR84fKfh/Chat-GPT-Image-18-de-jun-de-2026-22-09-49.png#emoji=%F0%9F%98%8A&x=50&y=18&size=50"
  ]
};
