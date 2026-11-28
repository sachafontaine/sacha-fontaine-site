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
    "nav.hobbies": "À côté",
    "nav.contact": "Contact",
    "nav.contactMe": "Me contacter",
    "nav.toggleTheme": "Passer en mode clair",
    "nav.toggleThemeDark": "Passer en mode sombre",
    
    // Hero
    "hero.subtitle": "Product Builder · AI Product Manager @ Qwant",
    "hero.description1": "Je conçois et lance des produits digitaux concrets. Création de sites et d’applications, lancement de produits digitaux, outils sur-mesure et automatisations.",
    "hero.description2": "Product builder depuis plus de 5 ans, autonome et curieux, je m’implique sur l’ensemble du cycle produit : de l’idée à la mise en production, avec une approche pragmatique et orientée utilisateurs.",
    "hero.available": "Travaillons ensemble",
    "hero.seeProjects": "Voir mes projets",
    "hero.contactMe": "Me contacter",
    "about.title": "À propos",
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
    "exp.freelance.period": "Depuis 2019",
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
    "projects.dashboard.name": "Freelance — Product & Web Tools",
    "projects.dashboard.type": "Freelance",
    "projects.dashboard.point1": "Création rapide d’outils web sur-mesure pour les petites entreprises.",
    "projects.dashboard.point2": "Sites web, applications, lancement de produits et MVP.",
    "projects.dashboard.point3": "Marketing, automatisation et e-commerce selon les besoins.",
    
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
    "projects.dashboard.description": "J’aide les petites entreprises à créer rapidement des outils web sur-mesure : développement de sites web, applications, MVP et automatisations, avec un focus sur la valeur livrée.",
    "projects.dashboard.cta": "Discuter d’un projet",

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

    // Hobbies
    "hobbies.title": "Au-delà du travail",
    "hobbies.running.title": "Running, trail & outdoor",
    "hobbies.running.desc": "Trail, ultra-trail et marathon, au club d’Annecy Athlétisme, à l’entraînement quotidiennement. Ces disciplines influencent directement ma manière de construire des produits : progression dans le temps, méthode, constance et vision long terme.",
    "hobbies.ai.title": "Entrepreneuriat",
    "hobbies.ai.desc": "Co-fondateur de Mouiller le maillot, une marque de maillots de bain née d’un besoin concret : lancée en crowdfunding, 100 k€ de chiffre d’affaires depuis le lancement, en direct et chez des revendeurs partenaires. Un terrain d’apprentissage réel autour du produit, du marketing et de l’exécution.",
    
    // Contact
    "contact.title": "Travaillons ensemble",
    "contact.description": "Un projet, une idée ou un besoin produit / tech ? Parlons-en.",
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
    "nav.hobbies": "Hobbies",
    "nav.contact": "Contact",
    "nav.contactMe": "Contact me",
    "nav.toggleTheme": "Switch to light mode",
    "nav.toggleThemeDark": "Switch to dark mode",
    
    // Hero
    "hero.subtitle": "Product Builder · AI Product Manager @ Qwant",
    "hero.description1": "I design and launch concrete digital products. Website and application creation, digital product launches, custom tools and automations.",
    "hero.description2": "With over 5 years of experience as a product builder, autonomous and curious, I’m involved across the entire product lifecycle: from idea to production, with a pragmatic and user-focused approach.",
    "hero.available": "Let’s work together",
    "hero.seeProjects": "View my projects",
    "hero.contactMe": "Contact me",
    "about.title": "About",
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
    "exp.freelance.period": "2019 – Present",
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
    "projects.dashboard.name": "Freelance — Product & Web Tools",
    "projects.dashboard.type": "Client work",
    "projects.dashboard.point1": "Helping small businesses build custom web tools, fast.",
    "projects.dashboard.point2": "Website development, apps, product launches and MVPs.",
    "projects.dashboard.point3": "Marketing, automation and e-commerce when needed.",
    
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
    "projects.dashboard.description": "I help small businesses build custom web tools, fast: websites, applications, MVPs and automations, with a focus on delivered value.",
    "projects.dashboard.cta": "Discuss a project",
    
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

    // Hobbies
    "hobbies.title": "Beyond work",
    "hobbies.running.title": "Running, trail & outdoor",
    "hobbies.running.desc": "Trail, ultra-trail and marathon, with Annecy Athlétisme, training daily. These disciplines directly influence how I build products: long-term progress, method, consistency, and vision.",
    "hobbies.ai.title": "Entrepreneurship",
    "hobbies.ai.desc": "Co-founder of Mouiller le maillot, a swimwear brand born from a concrete need: launched through crowdfunding, €100k in revenue since launch, sold direct and through partner retailers. A real-world playground for product, marketing and execution.",
    
    // Contact
    "contact.title": "Let's work together",
    "contact.description": "Have a project, an idea or a product / tech need? Let’s talk.",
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

