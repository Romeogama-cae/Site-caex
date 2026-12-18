export const LOGO_LIGHT_THEME_SRC =
  '/assets/aistudio/BackgroundEraser_20261210_232418648_48f68701.png';

export const LOGO_DARK_THEME_SRC =
  '/assets/aistudio/BackgroundEraser_20261210_231806584_8d5aef4c.png';

export const EDU_DESIGN_IMAGE_SRC =
  '/assets/aistudio/1797582056562_756feeef.jpg';

export const EDU_DESIGN_CARD_MODEL_SRC =
  '/assets/aistudio/file_0000000088d4820ebc77d70081248764_dd406b9c.png';

export const OPTIMUS_LOGO_SRC =
  '/assets/aistudio/BackgroundEraser_20261217_162422488_7728277a.png';

export const OPTIMUS_BG_HEAD_SRC =
  '/assets/aistudio/BackgroundEraser_20261107_105031798_d7e8c472.png';

export const SITES_WEB_BG_SRC =
  '/assets/aistudio/1797586647746_87f19a22.jpg';

export const AGENTS_IA_LOGO_SRC =
  '/assets/aistudio/Intelligence-artificielle-une-technoreligion-gagne-du-terrain-1912245415_97cff721.jpg';

export const AGENTS_IA_BG_SRC =
  '/assets/aistudio/LIA-au-service-des-infrastructures-num_riques-enjeux-895049376_96db821c.jpg';

export const FAQ_ROBOT_SRC =
  '/assets/aistudio/BackgroundEraser_20261218_123928861_314d8cd8.png';

export const WHATSAPP_ICON_SRC =
  '/assets/aistudio/Whatsapp-down-or-not-working_-Live-status-problems-and-outages-243182295_624788b1.png';

export const CONTACT_ADVISOR_SRC =
  '/assets/aistudio/1797535505582_bbacab01.png';

import annonceEduDesignImg from '../assets/images/annonce_scolaire_rentree_1797593090141.jpg';
import annonceOptimusImg from '../assets/images/annonce_news_optimus_warm_1797592810410.jpg';
import annonceIaWebImg from '../assets/images/annonce_news_digital_warm_1797592811602.jpg';

export const WHATSAPP_NUMBER = '243961854343';
export const WHATSAPP_DISPLAY = '+243 961 854 343';
export const PHONE_NUMBER = '+243821542025';
export const PHONE_DISPLAY = '+243 821 542 025';
export const EMAIL_ADDRESS = 'caexrdc1@gmail.com';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61580862338072';
export const INSTAGRAM_URL =
  'https://www.instagram.com/caex_capdexellence?lqvp=MWduNHd1eDhkMWdqOA==';
export const TIKTOK_URL =
  'https://www.tiktok.com/@caex.capdexellence?_r=1&_d=f3he1l6j6b8l05&sec_uid=MS4wLjABAAAApdVwr9x9FtF7w6_t43-6DYdhIN0d7mxxBKzhrFdQLAhyK9RGjDYO8JMqjTFcnSwT&share_author_id=7558379316741047307&sharer_language=fr&source=h5_m&u_code=emkgg8e16d3i64&timestamp=1797598022&user_id=7558379316741047307&sec_user_id=MS4wLjABAAAApdVwr9x9FtF7w6_t43-6DYdhIN0d7mxxBKzhrFdQLAhyK9RGjDYO8JMqjTFcnSwT&item_author_type=1&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7717922751806506770&share_link_id=ae0e44da-20e2-415c-938f-09d7a75b87e9&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb7360&social_share_type=5&enable_checksum=1';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Bonjour CAEX, je souhaite obtenir des informations sur vos solutions numériques à Kinshasa.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export interface HeroValueCard {
  id: string;
  title: string;
  subtitle: string;
}

export const HERO_CARDS: HeroValueCard[] = [
  {
    id: 'excellence',
    title: 'Excellence',
    subtitle: 'Exigence de qualité dans chaque réalisation',
  },
  {
    id: 'fiabilite',
    title: 'Fiabilité',
    subtitle: 'Des outils pensés pour durer au quotidien',
  },
  {
    id: 'confort',
    title: 'Confort',
    subtitle: 'Prise en main simple pour vos équipes',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    subtitle: 'Des approches adaptées aux réalités locales',
  },
];

export interface PricingTier {
  name: string;
  price: string;
  detail: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  status?: 'Pilote';
  summary: string;
  description: string;
  highlights: string[];
  pricing?: PricingTier[];
  modules?: string[];
  whatsappMessage: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'edu-design',
    title: 'Edu-Design',
    shortTitle: "Edu-Design (Cartes d'élèves)",
    category: "Identité scolaire",
    summary:
      "Conception et production de cartes d'élèves durables pour les établissements scolaires.",
    description:
      "Edu-Design accompagne les écoles de Kinshasa dans la mise en place de cartes d'élèves soignées, résistantes et adaptées à l'identité de chaque établissement. Trois formules sont proposées selon vos besoins.",
    highlights: [
      "Format carte rigide et durable adapté à l'usage scolaire",
      "Personnalisation aux couleurs et à l'identité de l'établissement",
      "Accompagnement direct de la demande à la livraison",
    ],
    pricing: [
      {
        name: 'Vierge',
        price: '1 300 FC',
        detail: 'par carte — support préparé prêt à personnaliser',
      },
      {
        name: 'Classique',
        price: '2 900 FC',
        detail: 'par carte — mise en page complète et identification scolaire',
      },
      {
        name: 'PVC',
        price: '8 300 FC',
        detail: 'par carte — support PVC rigide avec finition supérieure',
      },
    ],
    whatsappMessage:
      "Bonjour CAEX, je souhaite en savoir plus sur Edu-Design (cartes d'élèves).",
  },
  {
    id: 'optimus',
    title: 'Optimus',
    shortTitle: 'Optimus (Plateforme de gestion)',
    category: 'Gestion & organisation',
    status: 'Pilote',
    summary:
      'Plateforme de gestion polyvalente pour les entreprises, écoles et organisations : dossiers, suivi opérationnel et caisse.',
    description:
      "Actuellement en phase pilote, Optimus réunit les modules essentiels pour simplifier la gestion administrative, opérationnelle et financière de toute structure (entreprise, PME, école ou organisation), avec une interface claire pensée pour les équipes sur le terrain.",
    highlights: [
      'Centralisation des dossiers (clients, membres, apprenants ou équipes)',
      'Suivi quotidien des activités, présences et opérations',
      'Organisation claire des mouvements de caisse et de trésorerie',
    ],
    modules: ['Dossiers', 'Suivi', 'Caisse'],
    whatsappMessage:
      "Bonjour CAEX, je m'intéresse à la phase pilote d'Optimus pour notre structure.",
  },
  {
    id: 'agents-ia',
    title: 'Agents IA et automatisation',
    shortTitle: 'Agents IA et automatisation',
    category: 'Automatisation',
    summary:
      'Assistants et flux automatisés pour alléger les tâches répétitives des organisations.',
    description:
      "CAEX conçoit et déploie des outils d'automatisation et des agents intelligents adaptés aux processus internes des entreprises, écoles et organisations, ainsi qu'à la relation avec leurs publics.",
    highlights: [
      'Automatisation des réponses et orientations courantes',
      'Gain de temps sur le traitement administratif',
      'Déploiement progressif adapté à chaque structure',
    ],
    whatsappMessage:
      "Bonjour CAEX, je souhaite être informé sur la solution Agents IA et automatisation.",
  },
  {
    id: 'sites-web',
    title: 'Création de sites web',
    shortTitle: 'Création de sites web',
    category: 'Présence en ligne',
    summary:
      'Sites vitrines clairs et rapides pour présenter votre établissement ou votre organisation.',
    description:
      "Conception de sites web modernes, lisibles sur téléphone comme sur ordinateur et optimisés pour des connexions variées, afin de donner à votre structure une vitrine fiable et professionnelle.",
    highlights: [
      'Design responsive pensé mobile d’abord',
      'Chargement léger adapté aux connexions locales',
      'Orientation directe des visiteurs vers vos canaux de contact',
    ],
    whatsappMessage:
      "Bonjour CAEX, je souhaite discuter du service Création de sites web.",
  },
];

export const NEED_OPTIONS = [
  ...SOLUTIONS.map((s) => ({
    value: s.id,
    label: s.shortTitle,
    message: s.whatsappMessage,
  })),
];

export interface AnnouncementItem {
  id: string;
  subtitle: string;
  title: string;
  date: string;
  text: string;
  image: string;
  imageAlt: string;
}

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'annonce-1',
    subtitle: 'Éducation & Identité scolaire',
    title: "Campagne de production des cartes d'élèves Edu-Design",
    date: '02 septembre 2026',
    text: "Ouverture des commandes groupées pour les établissements de Kinshasa : formules Vierge, Classique et PVC rigide personnalisées aux couleurs de votre école.",
    image: annonceEduDesignImg,
    imageAlt:
      'Élèves en uniforme scolaire dans un établissement moderne à Kinshasa pour la rentrée Edu-Design',
  },
  {
    id: 'annonce-2',
    subtitle: 'Plateforme Optimus · Phase pilote',
    title: "Ouverture de la phase pilote d'Optimus aux structures locales",
    date: '25 janvier 2027',
    text: 'Entreprises, PME, écoles et organisations peuvent désormais rejoindre le programme pilote pour centraliser leurs dossiers, suivis opérationnels et mouvements de caisse.',
    image: annonceOptimusImg,
    imageAlt:
      'Interface analytique et dossiers de gestion Optimus dans un bureau moderne à Kinshasa',
  },
  {
    id: 'annonce-3',
    subtitle: 'Agents IA & Présence en ligne',
    title: 'Nouveaux packs automatisation IA et création de sites web',
    date: '08 février 2027',
    text: 'Déployez des assistants intelligents pour vos tâches récurrentes et offrez à votre organisation un site vitrine rapide, lisible sur mobile comme sur ordinateur.',
    image: annonceIaWebImg,
    imageAlt:
      "Station numérique CAEX dédiée aux agents IA et à la conception de sites web modernes",
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Contact',
    description:
      'Vous nous écrivez directement sur WhatsApp pour présenter votre structure et votre demande.',
  },
  {
    step: '02',
    title: 'Étude du besoin',
    description:
      'Nous échangeons sur vos contraintes, vos effectifs et vos priorités concrètes sur le terrain.',
  },
  {
    step: '03',
    title: 'Proposition',
    description:
      'Nous vous soumettons une approche claire, chiffrée et adaptée à votre calendrier.',
  },
  {
    step: '04',
    title: 'Réalisation',
    description:
      'Mise en œuvre, suivi de production ou déploiement avec accompagnement continu.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: "Comment commander les cartes d'élèves Edu-Design pour une école ?",
    answer:
      "1. Depuis nos plateformes numériques\nRendez-vous sur nos différentes plateformes afin de nous contacter. Notre équipe se chargera de vous accompagner dans le processus de commande.\n\n2. Grâce à nos équipes de terrain\nNos équipes commerciales effectuent régulièrement des descentes sur le terrain afin de vous présenter nos services et de faciliter vos commandes.\n\nNe manquez pas cette occasion ! Saisissez l'opportunité de vous procurer vos cartes Edu-Design et de bénéficier de nos services.",
  },
  {
    id: 'faq-2',
    question: 'Quels sont les délais habituels de production et de livraison à Kinshasa ?',
    answer:
      "Le délai maximum de traitement des commandes est fixé à 10 jours.\nDurant cette période, nos équipes effectueront trois descentes au sein de l'établissement :\n\n1. Première descente : capture des informations et enregistrement des élèves.\n\n2. Deuxième descente : poursuite et finalisation des opérations de capture et d'enregistrement.\n\n3. Troisième descente : séance réservée aux retardataires afin de permettre aux élèves qui n'ont pas été présents lors des deux premières descentes de régulariser leur situation.\n\nCe délai de 10 jours permet également à l'établissement de prendre les dispositions nécessaires pour organiser les élèves, faciliter les opérations et régulariser les éventuelles situations en suspens.",
  },
  {
    id: 'faq-3',
    question: 'Comment participer à la phase pilote d’Optimus ?',
    answer:
      "Contactez-nous via nos différentes plateformes. Nos agents effectueront une descente au sein de votre entreprise afin d'étudier vos besoins réels et de vous proposer une solution adaptée.\n\nLa participation est conditionnée par la signature préalable d'un contrat définissant les engagements des deux parties.\n\nAttention : cette offre est limitée pour les 10 premières entreprises !",
  },
  {
    id: 'faq-4',
    question: 'Comment lancer un projet Agents IA ou Création de sites web avec CAEX ?',
    answer:
      "Contactez-nous et faites-nous part de vos besoins en nous présentant votre activité.\n\nNos équipes vous accompagneront dans la conception et la personnalisation de solutions adaptées à vos préférences, tout en assurant un suivi régulier afin de garantir votre satisfaction.",
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Excellence',
    description:
      'Soigner les détails techniques et visuels pour livrer un travail à la hauteur des attentes des établissements.',
  },
  {
    title: 'Fiabilité',
    description:
      'Concevoir des solutions stables, compréhensibles et tenues dans la durée.',
  },
  {
    title: 'Confort',
    description:
      'Rendre chaque outil simple à utiliser au quotidien pour les responsables comme pour les équipes.',
  },
  {
    title: 'Innovation',
    description:
      'Introduire des outils numériques utiles et progressifs, pensés pour les réalités de Kinshasa.',
  },
];

export interface TimelineMilestone {
  id: string;
  step: string;
  period: string;
  title: string;
  description: string;
}

export const CAEX_TIMELINE: TimelineMilestone[] = [
  {
    id: 'phase-1',
    step: '01',
    period: 'Nov. 2024 – Avr. 2025',
    title: 'Lancement et expérimentation',
    description:
      "Phase de lancement et d'expérimentation autour de l'idée de départ : les cartes d'élèves.",
  },
  {
    id: 'phase-2',
    step: '02',
    period: 'Avr. – Août 2025',
    title: 'Structuration',
    description:
      "Organisation du projet et préparation d'Edu-Design, le premier service officiel de CAEX.",
  },
  {
    id: 'phase-3',
    step: '03',
    period: 'Août 2025 – Déc. 2026',
    title: 'Ouverture numérique',
    description:
      "Stabilisation de l'identité et évolution progressive vers plusieurs services éducatifs et numériques.",
  },
  {
    id: 'phase-4',
    step: '04',
    period: "Depuis Déc. 2026",
    title: 'Identité actuelle',
    description:
      'Adoption du logo unique marquant la transition vers nos différents secteurs et départements.',
  },
];

