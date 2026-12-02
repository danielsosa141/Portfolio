import elizaImg from "../assets/eliza.png";
import todoImg from "../assets/TODO.png";
import yolwImg from "../assets/yolw.png";
import tardisImg from "../assets/tardis.png";
import nextImg from "../assets/next.png";
import bookImg from "../assets/bookworm.png";
import firstjobImg from "../assets/firstjob.png";

export type Project = {
  id: number;
  title: string;
  subtitle: string;
  school?: string;
  status?: "completed" | "wip";
  tags: string[];
  image?: string;
  github?: string;
  demo?: string;
  description: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Data Analysis — Retards SNCF",
    subtitle:
      "Modèle de prédiction des retards et dashboard interactif Streamlit",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/TARDIS",
    status: "completed",
    tags: ["Python", "pandas", "matplotlib", "scikit-learn", "Streamlit"],
    image: tardisImg,
    description:
      "Analyses et prédictions des retards SNCF. Nettoyage de données, analyse exploratoire, visualisations, modèle prédictif ML et dashboard interactif Streamlit.",
  },
  {
    id: 2,
    title: "firstJob — Plateforme d'offres d'emploi",
    subtitle: "Offres d'emploi issues de l'API WeLoveDevs, analysées dans des dashboards",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/Job-Aggregator",
    image: firstjobImg,
    status: "completed",
    tags: ["Python", "API", "MongoDB", "Dashboard", "IA"],
    description:
      "Collecte automatisée d'offres d'emploi à partir de l'API WeLoveDevs. Normalisation et fiabilisation des données, stockage dans MongoDB, dashboards d'analyse et recommandations par IA.",
  },
  {
    id: 3,
    title: "Data Analysis — NEXT BUY",
    subtitle:
      "Analyses descriptive, explicative, prédictive et prescriptive des achats d'un supermarché",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/NextBuy",
    status: "completed",
    tags: ["Python", "Machine Learning", "Data Analysis", "scikit-learn"],
    image: nextImg,
    description:
      "Perspectives commerciales d'un supermarché. Analyses prédictive, explicative, descriptive et prescriptive. Construction de modèles prédictifs et compréhension des tendances comportementales.",
  },
  {
    id: 4,
    title: "NLP CLI — Bookworm",
    subtitle:
      "Topic modeling, entités nommées et résumé automatique sur des livres du Project Gutenberg",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/BookCard",
    status: "completed",
    tags: ["Python", "NLP", "TF-IDF", "LDA", "NER"],
    image: bookImg,
    description:
      "Outil CLI d'analyse de livres (Project Gutenberg) : diversité lexicale, topic modeling, reconnaissance d'entités, résumé automatique et similarité entre ouvrages.",
  },
  {
    id: 5,
    title: "Projet ELIZA — Chatbot Fitness B2B",
    subtitle:
      "Chatbot pour salles de sport, du business plan à la landing page",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/Chatbot-Eliza",
    status: "completed",
    tags: ["Python", "NLP", "LLM", "Business Plan"],
    image: elizaImg,
    description:
      "Chatbot assistant pour salles de sport : analyse des besoins métier, business plan, modèle SaaS, calcul ROI/KPIs et évaluation éthique. Landing page promotionnelle.",
  },
  {
    id: 6,
    title: "Product Design — MVP App Sociale",
    subtitle:
      "Prototype Figma d'un réseau social pour les institutions pédagogiques",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/YOWL",
    status: "completed",
    tags: ["UI/UX", "Figma", "Product Design", "MVP"],
    image: yolwImg,
    description:
      "Conception d'un MVP d'un réseau social pour les institutions pédagogiques. De la recherche utilisateur au prototype Figma.",
  },
  {
    id: 7,
    title: "Hack & Juice — CTF Cybersécurité",
    subtitle:
      "Vulnérabilités OWASP Top 10, pen testing et rédaction de rapports",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/Hack-juice",
    status: "completed",
    tags: ["OWASP Top 10", "Pen Testing", "Sécurité"],
    description:
      "CTF en cybersécurité. Apprentissage des vulnérabilités OWASP Top 10, pen testing et rédaction de rapports de résultats.",
  },
  {
    id: 8,
    title: "TODO List — Full-Stack",
    subtitle:
      "Application de gestion de tâches en React, Node.js et MySQL",
    school: "Projet d'école · 2025–2026",
    github: "https://github.com/danielsosa141/E-TODO",
    status: "completed",
    tags: ["REACT", "JS", "Node.js", "MySQL"],
    image: todoImg,
    description:
      "Application de gestion de tâches en REACT avec backend Node.js et base de données MySQL.",
  },
];
