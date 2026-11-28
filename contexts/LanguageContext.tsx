"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "fr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Traductions
const translations = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.experiences": "Expériences",
    "nav.projects": "Projets",
    "nav.hobbies": "Annecy",
    "nav.contact": "Contact",
    "nav.contactMe": "Me contacter",
    "nav.toggleTheme": "Passer en mode clair",
    "nav.toggleThemeDark": "Passer en mode sombre",
    
    // Hero
    "hero.subtitle": "Product Builder · AI Product Manager @ Qwant",
    "hero.description1": "Product builder, à Annecy. Je passe mes journées à construire des produits, et une bonne partie du reste à courir en montagne.",
    "hero.photoAlt": "Portrait de Sacha Fontaine",
    "hero.description2": "Product builder depuis plus de 5 ans, autonome et curieux, je m’implique sur l’ensemble du cycle produit : de l’idée à la mise en production, avec une approche pragmatique et orientée utilisateurs.",
    "hero.available": "On discute ?",
    "hero.seeProjects": "Ce que je construis",
    "hero.contactMe": "Écrivez-moi",
    "about.title": "Qui je suis",
    "about.p1": "J’ai commencé à construire des produits web avant mes études, j’ai continué pendant, et je n’ai jamais vraiment arrêté. Une trentaine de projets plus tard — MVP SaaS, applications, outils internes —, c’est toujours la même chose qui me plaît : prendre un besoin encore flou et le transformer en quelque chose qui tourne vraiment, en production.",
    "about.p2": "Aujourd’hui je suis AI Product Manager chez Qwant, sur les expériences de recherche augmentées par l’IA. Un moteur européen, avec des contraintes fortes de vie privée et de sobriété technique — le même métier qu’en freelance, à une autre échelle.",
    "about.p3": "Entre les deux, j’ai passé deux ans et demi chez PayFit à faire le grand écart entre le product management et le code, et j’ai cofondé une marque de maillots de bain. J’y ai appris le produit par l’autre bout : le stock, les retours, la logistique.",
    "about.years": "Ans d’expérience",
    "about.location": "Annecy, France",
    
    // Experiences
    "exp.title": "Expériences",
    "exp.qwant.title": "AI Product Manager",
    "exp.qwant.org": "Qwant",
    "exp.qwant.period": "Depuis 2024",
    "exp.qwant.point1": "Conception et pilotage d’expériences IA à grande échelle pour un moteur de recherche européen.",
    "exp.qwant.point2": "Enjeux forts de privacy, performance et sobriété technique.",
    "exp.qwant.point3": "Lancement des AI overviews, du Chat IA et de l’AI Search API.",
    "exp.freelance.title": "Freelance Product Builder",
    "exp.freelance.org": "30+ clients",
    "exp.freelance.period": "2019 — 2024",
    "exp.freelance.point1": "Accompagnement d’entreprises dans la création et l’évolution de produits digitaux.",
    "exp.freelance.point2": "Applications web, MVP SaaS, outils internes, automatisations et expériences IA.",
    "exp.freelance.point3": "Du projet ponctuel à la mission longue, livré vite.",
    "exp.startup.title": "Product Builder",
    "exp.startup.org": "PayFit",
    "exp.startup.period": "2022 — 2024",
    "exp.startup.point1": "Rôle hybride entre product management et delivery : de la découverte à la mise en production, en codant.",
    "exp.startup.point2": "Produits liés à la comptabilité, au reporting, aux API et aux déclarations sociales.",
    "exp.startup.point3": "Collaboration rapprochée avec les équipes tech et ops pour livrer rapidement.",
    "exp.media.title": "Product Manager",
    "exp.media.org": "Altice Media",
    "exp.media.period": "2019 — 2021",
    "exp.media.point1": "Pilotage produit des applications mobiles du groupe (BFMTV, RMC, BFM Business).",
    "exp.media.point2": "Refonte majeure de l’application BFMTV pour les élections présidentielles.",
    "exp.media.point3": "D’abord web project manager, puis product manager.",
    
    // Projects
    "projects.title": "Projects",
    "projects.search.name": "Pacemate — AI Running Coach",
    "projects.search.type": "Projet personnel",
    "projects.search.point1": "Coach de course propulsé par l’IA.",
    "projects.search.point2": "Le plan s’adapte : charge, progression et récupération, semaine après semaine.",
    "projects.search.point3": "Vision long terme, à la croisée du produit, de la data, de l’IA et des sports d’endurance.",
    "projects.dashboard.name": "Freelance — SaaS & MVP",
    "projects.dashboard.type": "Référence passée",
    "projects.dashboard.point1": "MVP SaaS construits de l’idée à la mise en production.",
    "projects.dashboard.point2": "Applications web, outils internes et automatisations.",
    "projects.dashboard.point3": "Du projet d’un week-end à la mission qui a duré des mois.",
    
    // Project details
    "projects.detail.client": "Client",
    "projects.detail.company": "Entreprise",
    "projects.detail.type": "Type de projet",
    "projects.detail.year": "Année",
    "projects.detail.visitWebsite": "Visiter le site",
    "projects.detail.viewProject": "Voir le projet",
    
    // Project specific details
    "projects.search.client": "Projet personnel",
    "projects.search.company": "Pacemate",
    "projects.search.year": "2025-2026",
    "projects.search.description": "Un coach de course à pied propulsé par l’IA. Il génère un plan d’entraînement entièrement personnalisé, l’ajuste semaine après semaine selon les séances réalisées, et lit la récupération plutôt que la seule distance parcourue.",
    "projects.search.cta": "En savoir plus",

    "projects.dashboard.client": "Clients",
    "projects.dashboard.company": "Freelance",
    "projects.dashboard.year": "2019 — Maintenant",
    "projects.dashboard.description": "Entre 2019 et 2024, j’ai accompagné des startups et des petites structures sur la construction de leur produit : MVP SaaS, applications web, outils internes. Une trentaine de projets, menés de l’idée à la mise en production.",

    "projects.chatbot.client": "Startup SaaS",
    "projects.chatbot.company": "Startup SaaS",
    "projects.chatbot.year": "2022",
    "projects.chatbot.description": "Mise en place d’un chatbot intelligent pour le support client, capable de répondre automatiquement à 60% des demandes courantes. Intégration avec le CRM existant pour un suivi complet des interactions.",
    "projects.chatbot.cta": "Tester le chatbot",

    "projects.nocode.client": "Équipe interne",
    "projects.nocode.company": "Équipe interne",
    "projects.nocode.year": "2023",
    "projects.nocode.description": "Développement d’une plateforme no-code permettant aux équipes de créer des workflows et applications internes sans compétences techniques. Interface intuitive en drag-and-drop avec modèles prêts à l’emploi.",
    "projects.nocode.cta": "Accéder à la plateforme",

    "projects.automation.client": "PME de services",
    "projects.automation.company": "PME de services",
    "projects.automation.year": "2022",
    "projects.automation.description": "Automatisation complète de processus métiers répétitifs, avec intégration à Slack, Notion et aux outils de l’écosystème. Gain de temps estimé à 15 heures par semaine et par équipe pour un meilleur focus.",
    "projects.automation.cta": "Voir les automatisations",

    "projects.ecommerce.client": "E-commerce",
    "projects.ecommerce.company": "E-commerce",
    "projects.ecommerce.year": "2023",
    "projects.ecommerce.description": "Lancement rapide d’un MVP e-commerce avec recommandations produits basées sur l’IA. Optimisation du parcours et de la conversion, avec paiement intégré et gestion des stocks en temps réel.",
    "projects.ecommerce.cta": "Visiter la boutique",
    
    // Démo Pacemate
    "demo.week": "Cette semaine",
    "demo.generated": "Plan généré",
    "demo.sessions": "séances",
    "demo.load": "Charge d’entraînement",
    "demo.recovery": "Récupération",
    "demo.s.easy": "Footing",
    "demo.s.intervals": "Fractionné 6 × 800 m",
    "demo.s.tempo": "Seuil",
    "demo.s.rest": "Repos",
    "demo.s.long": "Sortie longue",
    "demo.d.mon": "Lun",
    "demo.d.tue": "Mar",
    "demo.d.thu": "Jeu",
    "demo.d.sat": "Sam",
    "demo.d.sun": "Dim",

    // Annecy et le dehors
    "outdoor.title": "Annecy, et le dehors",
    "outdoor.photoAlt": "Le lac d’Annecy et les montagnes qui l’entourent",
    "outdoor.p1": "Je vis à Annecy, entre le lac et la montagne. C’est le genre d’endroit où le terrain de jeu commence au bout de la rue, et c’est en bonne partie pour ça que j’y suis.",
    "outdoor.p2": "Trail, ultra-trail et marathon, au club d’Annecy Athlétisme, à l’entraînement quotidiennement. Ces disciplines influencent directement ma manière de construire des produits : progression dans le temps, méthode, constance, et une vision qui se compte en saisons plutôt qu’en sprints.",
    
    // Contact
    "contact.title": "On discute ?",
    "contact.description": "Une question, une idée, ou juste envie d’échanger sur le produit, l’IA ou la course à pied ? Ma boîte mail est ouverte.",
    "contact.formTitle": "Formulaire de contact",
    "contact.name": "Nom complet",
    "contact.namePlaceholder": "Votre nom complet",
    "contact.email": "Email",
    "contact.emailPlaceholder": "votre@email.com",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Parlez-moi de votre projet...",
    "contact.captcha": "Question anti-spam",
    "contact.captchaPlaceholder": "Votre réponse",
    "contact.send": "Envoyer",
    "contact.sending": "Envoi en cours...",
    "contact.requiredFields": "Merci de renseigner tous les champs.",
    "contact.success": "Merci ! Votre message a été envoyé.",
    "contact.error": "Une erreur est survenue. Merci de réessayer.",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.experiences": "Experiences",
    "nav.projects": "Projects",
    "nav.hobbies": "Annecy",
    "nav.contact": "Contact",
    "nav.contactMe": "Contact me",
    "nav.toggleTheme": "Switch to light mode",
    "nav.toggleThemeDark": "Switch to dark mode",
    
    // Hero
    "hero.subtitle": "Product Builder · AI Product Manager @ Qwant",
    "hero.description1": "Product builder, based in Annecy. I spend my days building products, and a good part of the rest running in the mountains.",
    "hero.photoAlt": "Portrait of Sacha Fontaine",
    "hero.description2": "With over 5 years of experience as a product builder, autonomous and curious, I’m involved across the entire product lifecycle: from idea to production, with a pragmatic and user-focused approach.",
    "hero.available": "Let’s chat",
    "hero.seeProjects": "What I build",
    "hero.contactMe": "Say hi",
    "about.title": "Who I am",
    "about.p1": "I started building web products before my studies, kept going through them, and never really stopped. Thirty-odd projects later — SaaS MVPs, apps, internal tools — the part I like is still the same: taking a need that is still fuzzy and turning it into something that actually runs, in production.",
    "about.p2": "Today I am an AI Product Manager at Qwant, working on AI-augmented search experiences. A European engine, with hard constraints around privacy and technical efficiency — the same job as freelancing, at another scale.",
    "about.p3": "In between, I spent two and a half years at PayFit straddling product management and code, and co-founded a swimwear brand. That taught me product from the other end: stock, returns, logistics.",
    "about.years": "Years exp.",
    "about.location": "Annecy, France",
    
    // Experiences
    "exp.title": "Experiences",
    "exp.qwant.title": "AI Product Manager",
    "exp.qwant.org": "Qwant",
    "exp.qwant.period": "2024 – Present",
    "exp.qwant.point1": "Design and delivery of large-scale AI experiences for a European search engine.",
    "exp.qwant.point2": "Strong constraints around privacy, performance and technical efficiency.",
    "exp.qwant.point3": "Shipped AI overviews, AI Chat and the AI Search API.",
    "exp.freelance.title": "Freelance Product Builder",
    "exp.freelance.org": "30+ clients",
    "exp.freelance.period": "2019 – 2024",
    "exp.freelance.point1": "Helping companies build and evolve digital products.",
    "exp.freelance.point2": "Web applications, SaaS MVPs, internal tools, automations and AI-powered experiences.",
    "exp.freelance.point3": "From one-off projects to ongoing missions, shipped fast.",
    "exp.startup.title": "Product Builder",
    "exp.startup.org": "PayFit",
    "exp.startup.period": "2022 – 2024",
    "exp.startup.point1": "Hybrid role between product management and delivery: discovery to production, with coding.",
    "exp.startup.point2": "Products related to accounting, reporting, APIs and social declarations.",
    "exp.startup.point3": "Close collaboration with tech and ops teams to ship quickly.",
    "exp.media.title": "Product Manager",
    "exp.media.org": "Altice Media",
    "exp.media.period": "2019 – 2021",
    "exp.media.point1": "Product management for the group’s mobile applications (BFMTV, RMC, BFM Business).",
    "exp.media.point2": "Major redesign of the BFMTV app for the French presidential elections.",
    "exp.media.point3": "Web project manager first, then product manager.",
    
    // Projects
    "projects.title": "Projects",
    "projects.search.name": "Pacemate — AI Running Coach",
    "projects.search.type": "Personal project",
    "projects.search.point1": "AI-powered running coach.",
    "projects.search.point2": "The plan adapts: load, progression and recovery, week after week.",
    "projects.search.point3": "Long-term approach at the intersection of product, data, AI and endurance sports.",
    "projects.dashboard.name": "Freelance — SaaS & MVPs",
    "projects.dashboard.type": "Past work",
    "projects.dashboard.point1": "SaaS MVPs built from idea to production.",
    "projects.dashboard.point2": "Web applications, internal tools and automations.",
    "projects.dashboard.point3": "From a weekend project to a mission that ran for months.",
    
    // Project details
    "projects.detail.client": "Client",
    "projects.detail.company": "Company",
    "projects.detail.type": "Project Type",
    "projects.detail.year": "Year",
    "projects.detail.visitWebsite": "Visit Website",
    "projects.detail.viewProject": "View Project",
    
    // Project specific details
    "projects.search.client": "Personal project",
    "projects.search.company": "Pacemate",
    "projects.search.year": "2025-2026",
    "projects.search.description": "An AI-powered running coach. It generates a fully personalized training plan, adjusts it week after week based on the sessions actually run, and reads recovery rather than distance alone.",
    "projects.search.cta": "Learn more",
    
    "projects.dashboard.client": "Clients",
    "projects.dashboard.company": "Freelance",
    "projects.dashboard.year": "2019 – Present",
    "projects.dashboard.description": "Between 2019 and 2024, I helped startups and small teams build their product: SaaS MVPs, web applications, internal tools. Thirty-odd projects, taken from idea to production.",
    
    "projects.chatbot.client": "SaaS Startup",
    "projects.chatbot.company": "SaaS Startup",
    "projects.chatbot.year": "2022",
    "projects.chatbot.description": "Implementation of an intelligent chatbot for customer support, capable of automatically answering 60% of common queries. Integration with existing CRM for complete interaction tracking.",
    "projects.chatbot.cta": "Test Chatbot",
    
    "projects.nocode.client": "Internal Team",
    "projects.nocode.company": "Internal Team",
    "projects.nocode.year": "2023",
    "projects.nocode.description": "Development of a no-code platform allowing teams to create workflows and internal applications without technical skills. Intuitive drag-and-drop interface with ready-to-use templates.",
    "projects.nocode.cta": "Access Platform",
    
    "projects.automation.client": "Services SME",
    "projects.automation.company": "Services SME",
    "projects.automation.year": "2022",
    "projects.automation.description": "Complete automation of repetitive business processes, integrating Slack, Notion and other ecosystem tools. Estimated time savings of 15 hours per week per team, enabling better resource allocation.",
    "projects.automation.cta": "View Automations",
    
    "projects.ecommerce.client": "E-commerce",
    "projects.ecommerce.company": "E-commerce",
    "projects.ecommerce.year": "2023",
    "projects.ecommerce.description": "Rapid launch of an e-commerce MVP with AI-based product recommendations. Optimization of user journey and conversion, with payment integration and real-time inventory management.",
    "projects.ecommerce.cta": "Visit Store",
    
    // Pacemate demo
    "demo.week": "This week",
    "demo.generated": "Plan generated",
    "demo.sessions": "sessions",
    "demo.load": "Training load",
    "demo.recovery": "Recovery",
    "demo.s.easy": "Easy run",
    "demo.s.intervals": "Intervals 6 × 800 m",
    "demo.s.tempo": "Tempo",
    "demo.s.rest": "Rest",
    "demo.s.long": "Long run",
    "demo.d.mon": "Mon",
    "demo.d.tue": "Tue",
    "demo.d.thu": "Thu",
    "demo.d.sat": "Sat",
    "demo.d.sun": "Sun",

    // Annecy and the outdoors
    "outdoor.title": "Annecy, and the outdoors",
    "outdoor.photoAlt": "Lake Annecy and the mountains around it",
    "outdoor.p1": "I live in Annecy, between the lake and the mountains. It is the kind of place where the playground starts at the end of the street, and that is a good part of why I am here.",
    "outdoor.p2": "Trail, ultra-trail and marathon, with Annecy Athlétisme, training daily. These disciplines directly influence how I build products: long-term progress, method, consistency, and a horizon counted in seasons rather than sprints.",
    
    // Contact
    "contact.title": "Let’s chat",
    "contact.description": "A question, an idea, or just want to talk about product, AI or running? My inbox is open.",
    "contact.formTitle": "Contact form",
    "contact.name": "Full name",
    "contact.namePlaceholder": "Your full name",
    "contact.email": "Email",
    "contact.emailPlaceholder": "your@email.com",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Tell me about your project...",
    "contact.captcha": "Anti-spam question",
    "contact.captchaPlaceholder": "Your answer",
    "contact.send": "Send",
    "contact.sending": "Sending...",
    "contact.requiredFields": "Please fill in every field.",
    "contact.success": "Thank you! Your message has been sent.",
    "contact.error": "Something went wrong. Please try again.",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  // L'attribut lang de <html> suit la langue choisie : sans ça, un lecteur
  // d'écran prononcerait le français avec la phonétique anglaise.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà fait un choix manuel
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage && (savedLanguage === "fr" || savedLanguage === "en")) {
      setLanguageState(savedLanguage);
    } else {
      // Par défaut : anglais
      setLanguageState("en");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

