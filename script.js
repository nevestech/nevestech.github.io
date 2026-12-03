/* ==========================================================================
   NEVES TECH — CONFIGURAÇÃO CENTRAL, GSAP + LENIS & EFEITOS GRÁFICOS
   ========================================================================== */

/**
 * Dados oficiais da Neves Tech (Anthony Neves).
 */
const SITE_CONFIG = {
  brandName: "Neves Tech",
  founderName: "Anthony Neves",
  // Número do WhatsApp com DDI + DDD (55 + 92 + 995240536)
  whatsappNumber: "5592995240536",
  whatsappMessage: {
    pt: "Olá Anthony! Vim pelo site da Neves Tech e gostaria de solicitar um orçamento.",
    en: "Hi Anthony! I visited the Neves Tech website and would like to request a quote."
  },
  // Usuário do Instagram (sem @)
  instagramHandle: "math_nevzx",
  contactEmail: "anthonyprofssional@gmail.com"
};

const PROJECTS_DATA = {
  nexus: {
    title: "NEXUS PAY",
    year: "2026",
    category: {
      pt: "Fintech · Infraestrutura de Pagamentos",
      en: "Fintech · Payment Infrastructure"
    },
    desc: {
      pt: "Landing page de alta conversão desenvolvida do zero para plataforma de pagamentos B2B, com foco em autoridade institucional, clareza técnica e captação de leads qualificados.",
      en: "High-conversion landing page built from scratch for a B2B payment platform, focused on institutional authority, technical clarity, and qualified lead capture."
    },
    tags: {
      pt: ["Design Sob Medida", "SEO Técnico", "Alta Conversão", "Responsivo"],
      en: ["Custom Design", "Technical SEO", "High Conversion", "Responsive"]
    },
    image: null
  },
  vertice: {
    title: "VÉRTICE AUTO",
    year: "2026",
    category: {
      pt: "Automotivo · Showroom Premium",
      en: "Automotive · Luxury Showroom"
    },
    desc: {
      pt: "Experiência digital editorial criada para vitrine de veículos de alto padrão, combinando direção de arte escura com navegação fluida e agendamento direto via WhatsApp.",
      en: "Editorial digital experience crafted for a luxury vehicle showcase, combining dark art direction with fluid browsing and direct WhatsApp booking."
    },
    tags: {
      pt: ["UI/UX Exclusiva", "Performance", "Showroom Digital", "WhatsApp Funnel"],
      en: ["Exclusive UI/UX", "Performance", "Digital Showroom", "WhatsApp Funnel"]
    },
    image: "./assets/project-2.jpg"
  },
  lumiere: {
    title: "LUMIÈRE ESTÉTICA",
    year: "2026",
    category: {
      pt: "Saúde & Estética · Clínica Boutique",
      en: "Health & Aesthetics · Boutique Clinic"
    },
    desc: {
      pt: "Posicionamento digital sofisticado para clínica estética de alto ticket, traduzindo confiança clínica e valor percebido desde o primeiro contato na página.",
      en: "Sophisticated digital positioning for a high-ticket aesthetic clinic, communicating clinical trust and perceived value from the very first fold."
    },
    tags: {
      pt: ["Identidade Visual Web", "Copywriting", "Agendamento Direto", "Mobile First"],
      en: ["Web Visual Identity", "Copywriting", "Direct Booking", "Mobile First"]
    },
    image: null
  },
  impulso: {
    title: "IMPULSO DIGITAL",
    year: "2026",
    category: {
      pt: "Performance · Consultoria de Crescimento",
      en: "Performance · Growth Consultancy"
    },
    desc: {
      pt: "Página estratégica orientada a resultados com arquitetura Bento Grid, prova social objetiva e fluxo otimizado para maximizar reuniões comerciais.",
      en: "Results-driven strategic page with Bento Grid architecture, sharp social proof, and an optimized flow designed to maximize booked sales calls."
    },
    tags: {
      pt: ["Bento Architecture", "Estratégia CRO", "Velocidade Máxima", "Analytics"],
      en: ["Bento Architecture", "CRO Strategy", "Peak Speed", "Analytics"]
    },
    image: null
  }
};

const TRANSLATIONS = {
  pt: {
    nav_home: "Início",
    nav_projects: "Projetos",
    nav_delivery: "Entrega",
    nav_differentials: "Diferenciais",
    nav_contact: "Contato",
    cta_quote: "Solicitar orçamento",
    cta_quote_short: "Solicite Orçamento",
    hero_h1: "FAÇA SUA MARCA TER UM SITE QUE REALMENTE VENDE POR VOCÊ",
    hero_sub: "Do primeiro clique à decisão, a Neves Tech cria sites que valorizam sua marca e geram clientes.",
    hero_right_h2: "PROJETOS DO ZERO",
    hero_right_p: "Não usamos templates! Cada projeto da Neves Tech nasce da essência da sua marca, criado sob medida por Anthony Neves para construir uma presença impossível de confundir.",
    val_tag: "PENSE NISSO",
    val_h2_pre: "A percepção de valor está totalmente ligada ",
    val_h2_accent: "ao visual.",
    val_social: "+150 clientes atendidos",
    val_lead: "Você pode ter um ótimo serviço, um ótimo produto e até potencial para vender muito mais. Mas se o seu site não passa confiança, não valoriza o que você faz e não deixa claro por que alguém deveria escolher você, muita oportunidade acaba ficando pelo caminho... e você sabe disso!",
    val_muted: "A missão da Neves Tech é fazer seu negócio parecer tão bom quanto ele realmente é, despertar mais interesse e ajudar mais pessoas a chegarem até você, prontas para comprar.",
    wallet_h2: "UM NOVO SITE PODE FAZER SUA EMPRESA VENDER MUITO MAIS",
    wallet_left: "Seu negócio ganha mais credibilidade desde a primeira visita ao site.",
    wallet_right: "Menos visitantes perdidos. Mais pessoas virando clientes.",
    stat_1: "Clientes atendidos",
    stat_2: "Nichos diferentes",
    stat_3: "Pessoas acompanham nosso trabalho",
    stat_4: "Projetos personalizados",
    proj_h2_pre: "Veja na prática alguns ",
    proj_h2_accent: "projetos reais",
    proj_h2_post: " feitos recentemente:",
    proj_sub_1: "Cada projeto nasce de uma estratégia para valorizar sua marca, ",
    proj_sub_2: "prender atenção e facilitar a decisão do cliente.",
    proj_pill: "Portfolio",
    proc_h2_pre: "Do contato inicial à entrega: Seis ",
    proc_h2_accent: "passos.",
    step_1_t: "Briefing",
    step_1_p: "Envio um briefing para entender o que você precisa, seu momento, seu objetivo e o que o site deve resolver.",
    step_2_t: "Imersão",
    step_2_p: "Com tudo fechado, reúno as informações do briefing e organizo o que preciso para começar o projeto.",
    step_3_t: "Site em desenvolvimento",
    step_3_p: "Transformo o briefing em estrutura, design e desenvolvimento, construindo seu site do zero.",
    step_4_t: "Apresentação",
    step_4_p: "Apresento a primeira versão. Se aprovada, seguimos. Se precisar, faço os ajustes finos antes da próxima etapa.",
    step_5_t: "Otimização",
    step_5_p: "Com tudo aprovado, otimizo a página e faço os últimos testes para deixar tudo pronto para ir ao ar.",
    step_6_t: "Entrega",
    step_6_p: "Seu site é publicado 100% funcional, revisado e pronto para receber visitantes e gerar novas oportunidades.",
    why_h2_pre: "Por que você deve escolher ",
    why_h2_accent: "a Neves Tech?",
    why_1_t: "Seu site é feito do zero",
    why_1_p: "Não usamos template. Seu site é desenvolvido do zero, pensando na sua marca, no seu negócio e no que você precisa vender.",
    why_2_t: "Um site seu, apenas seu.",
    why_2_p: "Seu site não vai ter a mesma cara de outros trezentos do mercado. Cada detalhe nasce pensando na identidade da sua marca e na percepção que ela precisa passar.",
    why_3_t: "Estratégia antes de criar",
    why_3_p: "Estudamos o seu nicho, entendemos o que funciona para o seu público e usamos isso para construir um site pensado para converter.",
    gw_h2_pre: "Sua empresa conquistando mais espaço e atraindo ",
    gw_h2_accent: "mais clientes",
    gw_sub: "O trabalho em SEO é pensado para ranquear melhor no Google e atrair clientes ideais. A sua empresa aparece quando alguém procura pelo seu serviço.",
    gw_panel_h3: "Soluções que impulsionam o seu negócio",
    gw_panel_p: "Desde a criação do zero até a otimização em SEO para ranqueamento no Google.",
    gw_f1_t: "Cuidado com o seu concorrente.",
    gw_f1_p: "Se o site da sua empresa estiver com o SEO mal configurado, é muito mais fácil que o teu possível cliente compre do seu concorrente.",
    gw_f2_t: "Inteligências Artificiais",
    gw_f2_p: "Com as novas atualizações, até as IAs estão indicando empresas bem ranqueadas e estruturadas no Google.",
    gw_f3_t: "Percepção de valor",
    gw_f3_p: "Uma empresa bem ranqueada gera muito mais confiança naquele cliente que está pronto para fechar negócio.",
    brand_h2_pre: "Nosso objetivo é aumentar seus ",
    brand_h2_accent: "resultados.",
    brand_p: "Cada empresa tem um objetivo diferente. Por isso, na Neves Tech, Anthony Neves busca entender exatamente o que precisa acontecer para o seu investimento gerar retorno real.",
    faq_title: "Perguntas Frequentes",
    faq_1_q: "Em quanto tempo meu site fica pronto?",
    faq_1_a: "O prazo varia de acordo com a complexidade do projeto e a rapidez no envio dos materiais. Em média, a entrega acontece entre 5 dias úteis e 3 semanas.",
    faq_2_q: "Como funciona o pagamento?",
    faq_2_a: "O pagamento pode ser realizado via Pix ou cartão. Você pode optar pelo pagamento à vista (com desconto) ou em 50% no início do projeto e 50% na entrega.",
    faq_3_q: "Vocês desenvolvem qualquer tipo de site?",
    faq_3_a: "Sim. Cada projeto da Neves Tech é desenvolvido de forma personalizada para atender às necessidades do seu negócio, seja uma landing page, site institucional ou uma solução mais completa.",
    faq_4_q: "Preciso ter todo o conteúdo pronto para começar?",
    faq_4_a: "Não. Caso seja necessário, ajudamos na estruturação completa do conteúdo para que seu site tenha uma comunicação clara, profissional e focada em resultados.",
    faq_5_q: "Como funciona a responsividade do site?",
    faq_5_a: "Todos os projetos são desenvolvidos para funcionar perfeitamente em celulares, tablets, notebooks e computadores, garantindo uma excelente experiência em qualquer tamanho de tela.",
    faq_6_q: "Como funciona o suporte após a entrega?",
    faq_6_a: "Após a entrega do projeto, você conta com suporte dedicado para resolver qualquer questão relacionada ao funcionamento do site. Além disso, estão incluídas rodadas de ajustes finos para garantir que tudo fique exatamente como esperado.",
    footer_tag: "Sites que colocam sua marca no digital",
    footer_founder: "Neves Tech · Por Anthony Neves",
    footer_nav: "Navegação",
    footer_process: "Processo",
    footer_sections: "Seções",
    footer_advantages: "Vantagens",
    footer_results: "Resultados",
    footer_platform: "Plataforma",
    legal_terms: "Termos e Condições",
    legal_privacy: "Política de Privacidade",
    legal_cookies: "Política de Cookies",
    footer_copy: "2026 © Neves Tech — Todos os direitos reservados",
    footer_whatsapp_label: "WhatsApp:",
    modal_project_cta: "Solicitar projeto similar",
    quote_kicker: "ORÇAMENTO SOB MEDIDA",
    quote_s1_title: "Você busca um projeto exclusivo criado do zero para a sua marca?",
    quote_s1_desc: "Todos os sites da Neves Tech são desenvolvidos sob medida, sem templates prontos, com foco em posicionamento e conversão.",
    quote_yes: "Sim, quero um projeto sob medida",
    quote_no: "Não, busco algo gratuito ou template",
    quote_s2_kicker: "ETAPA 2 DE 2",
    quote_s2_title: "Qual faixa de investimento melhor se encaixa no seu momento?",
    quote_s2_desc: "Selecione uma opção para iniciar o atendimento direto no WhatsApp com Anthony Neves.",
    quote_b0: "Até R$ 200",
    quote_b1: "De R$ 200 a R$ 500",
    quote_b2: "Até R$ 1.500",
    quote_b3: "De R$ 1.500 a R$ 3.000",
    quote_b4: "De R$ 3.000 a R$ 5.000",
    quote_b5: "Acima de R$ 5.000",
    quote_back: "Voltar",
    quote_exit_title: "Tudo certo, agradecemos pelo contato!",
    quote_exit_desc: "No momento, a Neves Tech atua apenas com projetos exclusivos desenvolvidos do zero. Quando decidir dar esse próximo passo com a sua marca, estaremos por aqui.",
    quote_exit_close: "Entendi, fechar"
  },
  en: {
    nav_home: "Home",
    nav_projects: "Projects",
    nav_delivery: "Delivery",
    nav_differentials: "Why Us",
    nav_contact: "Contact",
    cta_quote: "Request a quote",
    cta_quote_short: "Request a Quote",
    hero_h1: "GIVE YOUR BRAND A WEBSITE THAT TRULY SELLS FOR YOU",
    hero_sub: "From the first click to the final decision, Neves Tech builds websites that elevate your brand and bring in clients.",
    hero_right_h2: "BUILT FROM SCRATCH",
    hero_right_p: "No templates! Every Neves Tech project is born from your brand's essence, custom-crafted by Anthony Neves to create an unmistakable digital presence.",
    val_tag: "THINK ABOUT THIS",
    val_h2_pre: "Perceived value is directly tied ",
    val_h2_accent: "to visuals.",
    val_social: "+150 clients served",
    val_lead: "You can have a great service, a great product, and the potential to sell much more. But if your website doesn't inspire trust, doesn't highlight your craft, and doesn't make it obvious why someone should choose you, opportunities slip away... and you know it!",
    val_muted: "Neves Tech's mission is to make your business look as strong as it really is, spark genuine interest, and bring ready-to-buy clients straight to you.",
    wallet_h2: "A NEW WEBSITE CAN MAKE YOUR COMPANY SELL MUCH MORE",
    wallet_left: "Your business earns stronger credibility from the very first visit.",
    wallet_right: "Fewer lost visitors. More people turning into clients.",
    stat_1: "Clients served",
    stat_2: "Different niches",
    stat_3: "People following our work",
    stat_4: "Custom projects",
    proj_h2_pre: "See in practice some ",
    proj_h2_accent: "real projects",
    proj_h2_post: " crafted recently:",
    proj_sub_1: "Every project starts with a strategy to elevate your brand, ",
    proj_sub_2: "hold attention, and make the client's decision effortless.",
    proj_pill: "Portfolio",
    proc_h2_pre: "From first contact to launch: Six ",
    proc_h2_accent: "steps.",
    step_1_t: "Briefing",
    step_1_p: "I send a tailored briefing to understand your needs, stage, goals, and what the website must solve.",
    step_2_t: "Immersion",
    step_2_p: "Once aligned, I gather all briefing insights and organize everything required to start building.",
    step_3_t: "Design & Build",
    step_3_p: "I turn the briefing into structure, UI design, and clean code—building your website completely from scratch.",
    step_4_t: "Presentation",
    step_4_p: "I present the first version. Once approved, we move forward—or refine every detail before the next stage.",
    step_5_t: "Optimization",
    step_5_p: "With everything approved, I optimize speed, SEO, and run final tests to make sure everything is launch-ready.",
    step_6_t: "Launch",
    step_6_p: "Your website goes live 100% functional, reviewed, and ready to welcome visitors and generate opportunities.",
    why_h2_pre: "Why should you choose ",
    why_h2_accent: "Neves Tech?",
    why_1_t: "Built from zero",
    why_1_p: "We never use templates. Your website is engineered from scratch around your brand, business model, and sales goals.",
    why_2_t: "Unmistakably yours.",
    why_2_p: "Your site won't look like three hundred others on the market. Every detail is crafted around your brand identity and perceived authority.",
    why_3_t: "Strategy before pixels",
    why_3_p: "We study your niche, understand what persuades your audience, and turn those insights into a conversion-focused layout.",
    gw_h2_pre: "Your business claiming more space and attracting ",
    gw_h2_accent: "more clients",
    gw_sub: "Our SEO foundation is engineered to rank higher on Google and attract ideal buyers when they search for your service.",
    gw_panel_h3: "Solutions that accelerate your business",
    gw_panel_p: "From custom creation from scratch to technical SEO built to rank on Google.",
    gw_f1_t: "Watch out for your competitors.",
    gw_f1_p: "If your website has poorly structured SEO, potential customers will end up buying from your competitor instead.",
    gw_f2_t: "AI Discovery",
    gw_f2_p: "With modern search updates, AI assistants also recommend well-structured businesses with strong Google authority.",
    gw_f3_t: "Perceived value",
    gw_f3_p: "A high-ranking company immediately builds deeper trust with buyers who are ready to pull out their card.",
    brand_h2_pre: "Our goal is to multiply your ",
    brand_h2_accent: "results.",
    brand_p: "Every company has a unique target. At Neves Tech, Anthony Neves focuses on understanding exactly what needs to happen for your investment to deliver real return.",
    faq_title: "Frequently Asked Questions",
    faq_1_q: "How long does it take to launch my website?",
    faq_1_a: "Timelines depend on project complexity and material delivery. On average, launch happens between 5 business days and 3 weeks.",
    faq_2_q: "How does payment work?",
    faq_2_a: "Payments can be made via Pix or card—either upfront with a discount, or 50% at project kickoff and 50% upon delivery.",
    faq_3_q: "Do you build any kind of website?",
    faq_3_a: "Yes. Every Neves Tech project is custom-built for your business needs—whether a high-converting landing page, institutional site, or complete web solution.",
    faq_4_q: "Do I need all content ready before starting?",
    faq_4_a: "No. Whenever needed, we help structure your copy and messaging so your website communicates clearly and converts.",
    faq_5_q: "Is the website responsive on all devices?",
    faq_5_a: "Every project is crafted to perform seamlessly across smartphones, tablets, laptops, and desktop monitors.",
    faq_6_q: "How does post-launch support work?",
    faq_6_a: "After launch, you get dedicated support for any operational questions plus included fine-tuning rounds to make sure every detail matches expectations.",
    footer_tag: "Websites that put your brand on the digital map",
    footer_founder: "Neves Tech · By Anthony Neves",
    footer_nav: "Navigation",
    footer_process: "Process",
    footer_sections: "Sections",
    footer_advantages: "Benefits",
    footer_results: "Results",
    footer_platform: "Platform",
    legal_terms: "Terms & Conditions",
    legal_privacy: "Privacy Policy",
    legal_cookies: "Cookie Policy",
    footer_copy: "2026 © Neves Tech — All rights reserved",
    footer_whatsapp_label: "WhatsApp:",
    modal_project_cta: "Request a similar project",
    quote_kicker: "CUSTOM QUOTE",
    quote_s1_title: "Are you looking for an exclusive website built from scratch for your brand?",
    quote_s1_desc: "Every Neves Tech website is custom-engineered from zero without ready-made templates, focused on positioning and conversion.",
    quote_yes: "Yes, I want a custom project",
    quote_no: "No, I'm looking for a free or template option",
    quote_s2_kicker: "STEP 2 OF 2",
    quote_s2_title: "Which investment range best fits your project right now?",
    quote_s2_desc: "Select a tier below to start a direct WhatsApp conversation with Anthony Neves.",
    quote_b0: "Up to R$ 200",
    quote_b1: "R$ 200 to R$ 500",
    quote_b2: "Up to R$ 1,500",
    quote_b3: "R$ 1,500 to R$ 3,000",
    quote_b4: "R$ 3,000 to R$ 5,000",
    quote_b5: "Above R$ 5,000",
    quote_back: "Back",
    quote_exit_title: "No problem, thank you for reaching out!",
    quote_exit_desc: "Right now, Neves Tech only builds custom websites from scratch. Whenever you're ready to take that next step with your brand, we'll be here.",
    quote_exit_close: "Got it, close"
  }
};

const LEGAL_COPY = {
  terms: {
    pt: {
      title: "Termos e Condições — Neves Tech",
      paragraphs: [
        "Este site institucional apresenta os serviços de design e desenvolvimento web sob medida oferecidos por Anthony Neves através da marca Neves Tech.",
        "Todos os orçamentos, prazos e escopos são formalizados individualmente após o preenchimento do briefing e alinhamento comercial direto via WhatsApp ou e-mail.",
        "Todo código, layout e material visual desenvolvido sob medida pela Neves Tech é entregue conforme acordado em proposta comercial após a quitação integral do projeto."
      ]
    },
    en: {
      title: "Terms & Conditions — Neves Tech",
      paragraphs: [
        "This website presents the custom web design and development services offered by Anthony Neves under the Neves Tech brand.",
        "All quotes, timelines, and deliverables are formally agreed upon individually following the project briefing via WhatsApp or email.",
        "Custom layouts, code, and visual assets produced by Neves Tech are transferred according to the signed commercial proposal upon final payment."
      ]
    }
  },
  privacy: {
    pt: {
      title: "Política de Privacidade — Neves Tech",
      paragraphs: [
        "A Neves Tech respeita a privacidade de todos os visitantes e clientes em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).",
        "Esta página não coleta dados sensíveis automaticamente. Qualquer informação enviada voluntariamente ao entrar em contato com Anthony Neves é utilizada exclusivamente para atendimento e elaboração de propostas.",
        `Para solicitações relacionadas a dados pessoais, entre em contato pelo e-mail ${SITE_CONFIG.contactEmail}.`
      ]
    },
    en: {
      title: "Privacy Policy — Neves Tech",
      paragraphs: [
        "Neves Tech respects the privacy of all visitors and clients. No sensitive personal data is automatically collected on this page.",
        "Information shared voluntarily when contacting Anthony Neves is used strictly for project communication and preparing custom quotes.",
        `For any privacy-related requests, please contact ${SITE_CONFIG.contactEmail}.`
      ]
    }
  },
  cookies: {
    pt: {
      title: "Política de Cookies — Neves Tech",
      paragraphs: [
        "Utilizamos apenas recursos técnicos locais essenciais no navegador (como memorizar a preferência de idioma entre Português e Inglês) para proporcionar uma navegação fluida.",
        "Não utilizamos cookies invasivos de rastreamento publicitário de terceiros nesta página."
      ]
    },
    en: {
      title: "Cookie Policy — Neves Tech",
      paragraphs: [
        "We only rely on essential browser preferences (such as remembering your selected language between Portuguese and English) to ensure a smooth browsing experience.",
        "This page does not deploy invasive third-party advertising trackers."
      ]
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("site-lang") || localStorage.getItem("neves_tech_lang");
  let currentLang = savedLang === "en" ? "en" : "pt";
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  } else {
    document.documentElement.classList.add("no-gsap");
    if (!prefersReducedMotion) {
      document.getElementById("processo")?.classList.add("no-gsap");
    }
  }

  /* 1. Sync WhatsApp, Instagram & Email links */
  function getWhatsappUrl(budgetTier) {
    let baseMsg = SITE_CONFIG.whatsappMessage[currentLang];
    if (budgetTier) {
      baseMsg +=
        currentLang === "en"
          ? ` Estimated budget: ${budgetTier}.`
          : ` Faixa de investimento estimada: ${budgetTier}.`;
    }
    const waText = encodeURIComponent(baseMsg);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waText}`;
  }

  function syncExternalLinks() {
    const waUrl = getWhatsappUrl();
    document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
      link.href = waUrl;
    });

    const igHandle = SITE_CONFIG.instagramHandle.replace(/^@/, "");
    const igUrl = `https://www.instagram.com/${igHandle}/`;
    document.querySelectorAll(".js-instagram-link").forEach((link) => {
      link.href = igUrl;
    });
    document.querySelectorAll(".js-instagram-handle").forEach((el) => {
      el.textContent = `@${igHandle}`;
    });

    document.querySelectorAll(".js-email-link").forEach((el) => {
      el.href = `mailto:${SITE_CONFIG.contactEmail}`;
      el.textContent = SITE_CONFIG.contactEmail;
    });
  }

  /* 2. Word-split helper for Wallet Headline */
  function splitWalletHeadline() {
    const headline = document.querySelector(".wallet-headline");
    if (!headline) return;
    const raw = headline.textContent.trim();
    const words = raw.split(/\s+/);
    headline.innerHTML = words
      .map((w) => `<span class="wallet-word">${w}</span>`)
      .join(" ");
  }

  /* 3. Language Switcher (PT / EN) */
  let rebuildWalletAnimation = () => {};
  let syncStaticProcessGeometry = () => {};

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("site-lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";

    const dict = TRANSLATIONS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    const quoteBudgetMap = {
      1: dict.quote_b1,
      2: dict.quote_b2,
      3: dict.quote_b3,
      4: dict.quote_b4
    };
    document.querySelectorAll(".quote-tier-btn").forEach((btn, idx) => {
      const tierText = quoteBudgetMap[idx + 1];
      if (tierText) btn.dataset.quoteBudget = tierText;
    });

    splitWalletHeadline();
    rebuildWalletAnimation();
    syncExternalLinks();
    if (lenis) lenis.resize();
    if (hasGsap && !prefersReducedMotion) {
      window.ScrollTrigger.refresh();
    } else {
      syncStaticProcessGeometry();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  /* 4. Lenis Smooth Scroll */
  if (window.Lenis && !prefersReducedMotion) {
    lenis = new window.Lenis({
      duration: 1.2,
      smoothWheel: true
    });

    if (hasGsap) {
      lenis.on("scroll", () => window.ScrollTrigger.update());
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // Smooth anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(targetEl, { duration: 1.2 });
      } else {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  /* 5. Exact Preloader Curtain Choreography */
  const preloader = document.getElementById("preloader");
  const counterEl = document.getElementById("preloaderCounter");
  const barEl = document.getElementById("preloaderBar");
  const preloaderCenter = preloader?.querySelector(".preloader-center");

  function finishPreloaderFallback() {
    document.documentElement.classList.remove("is-preloading");
    if (preloader) preloader.style.display = "none";
    if (lenis) lenis.resize();
    window.dispatchEvent(new CustomEvent("preloader:done"));
  }

  if (prefersReducedMotion) {
    if (counterEl) counterEl.textContent = "100%";
    if (barEl) barEl.style.transform = "scaleX(1)";
    finishPreloaderFallback();
  } else if (preloader && counterEl && barEl) {
    if (hasGsap) {
      const gsap = window.gsap;
      const state = { value: 0 };
      let target = 24;
      let done = false;
      const startTime = performance.now();

      const imgs = Array.from(document.images);
      let loadedCount = 0;
      const bump = () => {
        loadedCount += 1;
        const ratio = imgs.length ? loadedCount / imgs.length : 1;
        target = Math.min(96, Math.round(28 + ratio * 68));
      };
      imgs.forEach((img) => {
        if (img.complete) bump();
        else {
          img.addEventListener("load", bump, { once: true });
          img.addEventListener("error", bump, { once: true });
        }
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          target = Math.max(target, 96);
        });
      }

      const exitPreloader = () => {
        if (done) return;
        done = true;
        gsap.ticker.remove(tick);
        const tl = gsap.timeline({
          onComplete: () => {
            document.documentElement.classList.remove("is-preloading");
            preloader.style.display = "none";
            if (lenis) lenis.resize();
            window.dispatchEvent(new CustomEvent("preloader:done"));
            window.ScrollTrigger.refresh();
          }
        });
        tl.to(state, {
          value: 100,
          duration: 0.25,
          ease: "power2.out",
          onUpdate: () => {
            counterEl.textContent = `${Math.round(state.value)}%`;
            barEl.style.transform = `scaleX(${state.value / 100})`;
          }
        })
          .to([preloaderCenter, barEl.parentElement, counterEl], {
            opacity: 0,
            filter: "blur(2px)",
            duration: 0.15,
            ease: "power2.in"
          })
          .to(
            preloader,
            {
              yPercent: -100,
              duration: 0.7,
              ease: "power4.inOut"
            },
            "-=0.05"
          );
      };

      const tick = () => {
        state.value += (target - state.value) * 0.18;
        counterEl.textContent = `${Math.round(state.value)}%`;
        barEl.style.transform = `scaleX(${Math.min(1, state.value / 100)})`;
        const elapsed = performance.now() - startTime;
        if ((target >= 96 && state.value > 92 && elapsed >= 900) || elapsed >= 2000) {
          exitPreloader();
        }
      };
      gsap.ticker.add(tick);
    } else {
      let progress = 0;
      const timer = window.setInterval(() => {
        progress = Math.min(100, progress + 14);
        counterEl.textContent = `${progress}%`;
        barEl.style.transform = `scaleX(${progress / 100})`;
        if (progress >= 100) {
          window.clearInterval(timer);
          window.setTimeout(finishPreloaderFallback, 200);
        }
      }, 45);
    }
  } else {
    finishPreloaderFallback();
  }

  /* 6. CTA Primary Click Sweep-Fill State Machine & Global Quote Interception */
  const ctaSweepTimers = new WeakMap();

  function clearPrimaryCtaTimers(btn) {
    const timers = ctaSweepTimers.get(btn);
    if (timers) {
      timers.forEach((id) => window.clearTimeout(id));
      ctaSweepTimers.delete(btn);
    }
  }

  function resetPrimaryCta(btn) {
    if (!btn) return;
    clearPrimaryCtaTimers(btn);
    btn.classList.remove("is-filling", "is-filled", "is-returning");
    btn.dataset.ctaBusy = "0";
  }

  function resetAllPrimaryCtas() {
    document.querySelectorAll(".cta-primary").forEach(resetPrimaryCta);
  }

  function triggerPrimaryCtaSweep(btn, onDone) {
    if (prefersReducedMotion) {
      resetPrimaryCta(btn);
      if (onDone) onDone();
      return;
    }
    if (btn.dataset.ctaBusy === "1") return;
    clearPrimaryCtaTimers(btn);
    btn.dataset.ctaBusy = "1";
    btn.classList.remove("is-filled", "is-returning");
    btn.classList.add("is-filling");

    const t1 = window.setTimeout(() => {
      btn.classList.remove("is-filling");
      btn.classList.add("is-filled");
      if (onDone) onDone();
    }, 650);

    const t2 = window.setTimeout(() => {
      btn.classList.remove("is-filled");
      btn.classList.add("is-returning");
    }, 1050);

    const t3 = window.setTimeout(() => {
      btn.classList.remove("is-returning");
      btn.dataset.ctaBusy = "0";
      ctaSweepTimers.delete(btn);
    }, 1900);

    ctaSweepTimers.set(btn, [t1, t2, t3]);
  }

  /* 7. Mobile Menu Drawer */
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  function setMenuOpen(open) {
    if (!burgerBtn || !mobileMenu) return;
    burgerBtn.classList.toggle("is-open", open);
    burgerBtn.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      setMenuOpen(!mobileMenu.classList.contains("is-open"));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("click", (e) => {
      if (
        mobileMenu.classList.contains("is-open") &&
        !mobileMenu.contains(e.target) &&
        !burgerBtn.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 640 && mobileMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* 8. Scroll-Spy Nav Pills & Floating Bar Adaptive Contrast */
  const navPills = Array.from(document.querySelectorAll(".nav-pill"));
  const navSections = ["top", "projects", "processo", "diferenciais"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const floatingBar = document.getElementById("floatingBar");
  const lightSections = Array.from(
    document.querySelectorAll(".value-section, .projects-section, .process-timeline")
  );

  function updateAdaptiveUI() {
    const vh = window.innerHeight;
    let currentNavId = "top";
    navSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= vh * 0.42) currentNavId = sec.id;
    });
    navPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.nav === currentNavId);
    });

    if (floatingBar) {
      const overLight = lightSections.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top < vh - 40 && r.bottom > vh - 40;
      });
      floatingBar.classList.toggle("floating-bar--claro", overLight);
    }
  }

  window.addEventListener("scroll", updateAdaptiveUI, { passive: true });
  window.addEventListener("resize", updateAdaptiveUI);
  updateAdaptiveUI();

  /* 9. GSAP Motion Choreography (Exact Reference Timelines) */
  let walletCtx = null;

  rebuildWalletAnimation = () => {
    if (!hasGsap || prefersReducedMotion) return;
    if (walletCtx) walletCtx.revert();
    walletCtx = window.gsap.context(() => {
      const gsap = window.gsap;
      const words = gsap.utils.toArray(".wallet-word");
      if (words.length) {
        gsap.set(words, { opacity: 0.12 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".wallet-headline",
            start: "top 85%",
            end: "top 30%",
            scrub: 0.5
          }
        });
        tl.to(words, { opacity: 1, stagger: 0.12, duration: 1, ease: "none" })
          .fromTo(
            ".wallet-copy--left",
            { opacity: 0, x: -64 },
            { opacity: 1, x: 0, duration: 1.4, ease: "power1.out" },
            ">-0.02"
          )
          .fromTo(
            ".wallet-right-block",
            { opacity: 0, x: 64 },
            { opacity: 1, x: 0, duration: 1.4, ease: "power1.out" },
            "<0.12"
          );
      }

      gsap.fromTo(
        ".wallet-art",
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".wallet-section",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5
          }
        }
      );
    });
  };

  function computeDesktopSvgGeometry() {
    const stage = document.getElementById("processStage");
    const svg = document.getElementById("processSvgDesktop");
    const basePath = document.getElementById("processPathBaseDesktop");
    const activePath = document.getElementById("processPathDesktop");
    if (!stage || !svg || !basePath || !activePath) return null;

    const stageRect = stage.getBoundingClientRect();
    const centers = [1, 2, 3, 4, 5, 6].map((n) => {
      const numEl = stage.querySelector(`.process-step[data-step="${n}"] .process-number`);
      if (!numEl) return { x: 0, y: 0 };
      const r = numEl.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2
      };
    });

    const w = Math.max(1, Math.round(stageRect.width));
    const h = Math.max(1, Math.round(stageRect.height));
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

    const y1 = Math.round(centers[0].y);
    const y2 = Math.round(centers[5].y);
    const x1 = Math.round(centers[0].x);
    const x2 = Math.round(centers[1].x);
    const x3 = Math.round(centers[2].x);
    const x4 = Math.round(centers[3].x);
    const x5 = Math.round(centers[4].x);
    const x6 = Math.round(centers[5].x);
    const r = 28;
    const turnX = Math.min(w - 10, Math.max(x3 + 88, w - 24));
    const d = `M ${x1} ${y1} H ${turnX - r} Q ${turnX} ${y1} ${turnX} ${y1 + r} V ${y2 - r} Q ${turnX} ${y2} ${turnX - r} ${y2} H ${x6}`;

    basePath.setAttribute("d", d);
    activePath.setAttribute("d", d);

    const total = activePath.getTotalLength();
    const topStraight = turnX - r - x1;
    const curveLen = (Math.PI / 2) * r;
    const vertLen = Math.max(0, y2 - y1 - 2 * r);
    const topAndDrop = topStraight + curveLen * 2 + vertLen;

    const checkpoints = [
      0,
      Math.max(0, Math.min(1, (x2 - x1) / total)),
      Math.max(0, Math.min(1, (x3 - x1) / total)),
      Math.max(0, Math.min(1, (topAndDrop + (turnX - r - x4)) / total)),
      Math.max(0, Math.min(1, (topAndDrop + (turnX - r - x5)) / total)),
      1
    ];

    return { activePath, total, checkpoints };
  }

  if (hasGsap && !prefersReducedMotion) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // Floating bar ScrollTrigger visibility (refreshPriority: -1 so endTrigger accounts for #processo pin spacer)
    if (floatingBar) {
      const syncBar = (self) => {
        floatingBar.classList.toggle("floating-bar--ativo", self.isActive);
      };
      ScrollTrigger.create({
        trigger: ".value-section",
        start: "top 70%",
        endTrigger: ".site-footer",
        end: "top 85%",
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onToggle: syncBar,
        onRefresh: syncBar
      });
    }

    // Section 4: Stats Scrub + Counters
    gsap.fromTo(
      ".stats-grid",
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 92%",
          end: "top 55%",
          scrub: 0.5
        }
      }
    );

    document.querySelectorAll(".stat-value[data-target]").forEach((el, index) => {
      const target = Number(el.dataset.target);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const counter = { value: 0 };

      ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        onEnter: () => {
          gsap.fromTo(
            counter,
            { value: 0 },
            {
              value: target,
              duration: 1.8,
              delay: index * 0.08,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${prefix}${Math.round(counter.value)}${suffix}`;
              }
            }
          );
        },
        onLeaveBack: () => {
          gsap.killTweensOf(counter);
          counter.value = 0;
          el.textContent = `${prefix}0${suffix}`;
        }
      });
    });

    // Section 5: 3-Layer Opposing Cloud Parallax
    const cloudTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".clouds-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.3
      }
    });
    cloudTl
      .fromTo(".fraaame-layer--back", { yPercent: -20 }, { yPercent: 35, ease: "none" }, 0)
      .fromTo(".fraaame-layer--mid", { yPercent: -10 }, { yPercent: 20, ease: "none" }, 0)
      .fromTo(".fraaame-layer--front", { yPercent: 25 }, { yPercent: -30, ease: "none" }, 0);

    document.querySelectorAll(".fc-drift").forEach((el, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      gsap.fromTo(
        el,
        { y: -5 * dir },
        {
          y: 6 * dir,
          ease: "sine.inOut",
          scrollTrigger: {
            trigger: ".clouds-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8
          }
        }
      );
    });

    /* Defined clouds parallax (distinct shapes) */
    gsap.to(".fraaame-layer--back", {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: ".clouds-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.35
      }
    });

    gsap.to(".fraaame-layer--mid", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: ".clouds-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5
      }
    });

    gsap.to(".fraaame-layer--front", {
      yPercent: 40,
      ease: "none",
      scrollTrigger: {
        trigger: ".clouds-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6
      }
    });

    // Section 6: Projects Scrubbed Stagger Reveal
    gsap.fromTo(
      ".projects-headline, .projects-sub, .project-card",
      { opacity: 0, y: 52 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power1.out",
        stagger: 0.14,
        scrollTrigger: {
          trigger: ".projects-section",
          start: "top 82%",
          end: "top 38%",
          scrub: 0.5
        }
      }
    );

    // Section 7: Pinned Process Timeline (Desktop & Mobile matchMedia)
    const mm = gsap.matchMedia();
    const processSteps = Array.from(document.querySelectorAll(".process-step"));

    mm.add("(min-width: 761px)", () => {
      let currentGeom = computeDesktopSvgGeometry();
      if (!currentGeom) return;
      const { activePath } = currentGeom;
      activePath.style.strokeDasharray = `${currentGeom.total}`;
      activePath.style.strokeDashoffset = `${currentGeom.total}`;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".process-timeline",
          pin: true,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.2)}`,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            const updated = computeDesktopSvgGeometry();
            if (updated) {
              currentGeom = updated;
              activePath.style.strokeDasharray = `${currentGeom.total}`;
            }
          }
        }
      });

      for (let h = 1; h <= 5; h++) {
        const stepEl = document.querySelector(`.process-step[data-step="${h + 1}"]`);
        tl.to(
          activePath,
          {
            strokeDashoffset: () => currentGeom.total * (1 - currentGeom.checkpoints[h]),
            duration: 1,
            ease: "none"
          },
          h - 1
        );
        if (stepEl) {
          tl.to(stepEl, { opacity: 1, duration: 0.5 }, h - 1 + 0.5);
        }
      }
    });

    mm.add("(max-width: 760px)", () => {
      const path = document.getElementById("processPathMobile");
      if (!path) return;
      const total = path.getTotalLength();
      path.style.strokeDasharray = `${total}`;
      path.style.strokeDashoffset = `${total}`;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".process-timeline",
          pin: true,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
          scrub: 0.6,
          anticipatePin: 1
        }
      });

      for (let h = 1; h <= 5; h++) {
        const stepEl = document.querySelector(`.process-step[data-step="${h + 1}"]`);
        tl.to(
          path,
          {
            strokeDashoffset: total * (1 - h / 5),
            duration: 1,
            ease: "none"
          },
          h - 1
        );
        if (stepEl) {
          tl.to(stepEl, { opacity: 1, duration: 0.5 }, h - 1 + 0.45);
        }
      }
      void processSteps;
    });

    // Section 8: Why Cards Reversible Reveals
    gsap.from(".why-head", {
      y: 48,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".why-head",
        start: "top 84%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.from(".why-card", {
      y: 64,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".why-grid",
        start: "top 86%",
        toggleActions: "play none none reverse"
      }
    });

    // Section 9: Gateways / SEO Reversible Reveals
    gsap.from(".gateways-head", {
      y: 48,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".gateways-head",
        start: "top 82%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.from(".gateways-panel", {
      y: 90,
      opacity: 0,
      scale: 0.97,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".gateways-panel",
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.from(".gateways-feature", {
      y: 56,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".gateways-features",
        start: "top 88%",
        toggleActions: "play none none reverse"
      }
    });

    // Section 10: Brand Statement Reversible Entrance
    gsap.from(".brand-hand-art", {
      autoAlpha: 0,
      scale: 0.68,
      y: 88,
      duration: 1.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".brand-hand-section",
        start: "top 90%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.from(".brand-hand-copy > *", {
      autoAlpha: 0,
      y: 38,
      duration: 0.8,
      stagger: 0.12,
      delay: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".brand-hand-section",
        start: "top 90%",
        toggleActions: "play none none reverse"
      }
    });

    // Section 11: FAQ Reversible Stagger
    gsap.from(".faq-title, .faq-row", {
      autoAlpha: 0,
      y: 44,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".faq-section",
        start: "top 90%",
        toggleActions: "play none none reverse"
      }
    });
  } else {
    // Fallback without GSAP or under prefers-reduced-motion
    if (floatingBar) {
      const valueSec = document.querySelector(".value-section");
      const footerSec = document.querySelector(".site-footer");
      const updateFallbackBar = () => {
        const vh = window.innerHeight;
        const afterValue = valueSec
          ? valueSec.getBoundingClientRect().top <= vh * 0.7
          : window.scrollY > vh * 0.6;
        const atFooter = footerSec
          ? footerSec.getBoundingClientRect().top <= vh * 0.85
          : false;
        floatingBar.classList.toggle("floating-bar--ativo", afterValue && !atFooter);
      };
      window.addEventListener("scroll", updateFallbackBar, { passive: true });
      window.addEventListener("resize", updateFallbackBar);
      updateFallbackBar();
    }
    const processSteps = Array.from(document.querySelectorAll(".process-step"));
    processSteps.forEach((s) => s.classList.add("is-active"));
    syncStaticProcessGeometry = () => {
      if (window.innerWidth <= 760) return;
      const geom = computeDesktopSvgGeometry();
      if (geom) {
        geom.activePath.style.strokeDasharray = "";
        geom.activePath.style.strokeDashoffset = "";
      }
    };
    syncStaticProcessGeometry();
    window.addEventListener("resize", syncStaticProcessGeometry);
  }

  /* 10. Animated Cosmic Blue Horizon Canvases (Section 8) */
  const whyCanvases = Array.from(document.querySelectorAll(".why-card-canvas"));
  if (whyCanvases.length) {
    whyCanvases.forEach((canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const variant = Number(canvas.dataset.variant || 0);
      const particles = Array.from({ length: 28 }, (_, i) => ({
        x: ((i * 73 + variant * 29) % 100) / 100,
        y: ((i * 41 + variant * 17) % 100) / 100,
        r: 0.7 + (i % 3) * 0.55,
        speed: 0.00018 + (i % 5) * 0.00006,
        alpha: 0.18 + (i % 4) * 0.16
      }));

      let active = false;
      let rafId = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = canvas.clientWidth * dpr;
        canvas.height = canvas.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const drawFrame = (time) => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (w <= 0 || h <= 0) return;
        ctx.clearRect(0, 0, w, h);

        // Moving subtle blue volumetric light sweeps
        const t = time * 0.0007 + variant * 1.4;
        const sweepX = w * (0.5 + Math.sin(t) * 0.2);
        const grad = ctx.createRadialGradient(sweepX, h * 0.92, 10, sweepX, h * 0.85, Math.max(1, w * 0.85));
        grad.addColorStop(0, "rgba(143, 194, 255, 0.24)");
        grad.addColorStop(0.45, "rgba(56, 128, 255, 0.18)");
        grad.addColorStop(1, "rgba(5, 7, 13, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Drifting stardust particles
        particles.forEach((p) => {
          if (!prefersReducedMotion) {
            p.y -= p.speed * 16;
            if (p.y < -0.05) p.y = 1.05;
          }
          const px = p.x * w + Math.sin(t + p.y * 6) * 6;
          const py = p.y * h;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220, 236, 255, ${p.alpha})`;
          ctx.fill();
        });
      };

      resize();
      drawFrame(0);

      if (prefersReducedMotion) {
        window.addEventListener("resize", () => {
          resize();
          drawFrame(0);
        });
      } else {
        window.addEventListener("resize", () => {
          resize();
          if (!active) drawFrame(0);
        });
        const render = (time) => {
          if (!active) return;
          drawFrame(time);
          rafId = requestAnimationFrame(render);
        };

        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                active = true;
                rafId = requestAnimationFrame(render);
              } else {
                active = false;
                cancelAnimationFrame(rafId);
              }
            });
          },
          { threshold: 0.05 }
        );
        obs.observe(canvas);
      }
    });
  }

  /* 11. Animated Fluted Blue-Glass Prism Canvas (Section 9) */
  const prismCanvas = document.getElementById("gatewaysPrismCanvas");
  if (prismCanvas) {
    const ctx = prismCanvas.getContext("2d");
    if (ctx) {
      let active = false;
      let rafId = 0;

      const resizePrism = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        prismCanvas.width = prismCanvas.clientWidth * dpr;
        prismCanvas.height = prismCanvas.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const paintPrism = (time) => {
        const w = prismCanvas.clientWidth;
        const h = prismCanvas.clientHeight;
        if (w <= 0 || h <= 0) return;
        const t = time * 0.001;

        const baseGrad = ctx.createLinearGradient(0, 0, w, h);
        baseGrad.addColorStop(0, "#FFFFFF");
        baseGrad.addColorStop(0.28, "#dcecff");
        baseGrad.addColorStop(0.62, "#2a9be2");
        baseGrad.addColorStop(1, "#0b2f8f");
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, w, h);

        // Flowing vertical optical refraction waves
        for (let i = 0; i < 6; i++) {
          const x = w * (0.2 + i * 0.14) + Math.sin(t * 0.9 + i * 1.1) * 24;
          const beamW = 48 + Math.cos(t * 0.7 + i) * 14;
          const beam = ctx.createLinearGradient(x - beamW, 0, x + beamW, 0);
          beam.addColorStop(0, "rgba(220, 236, 255, 0)");
          beam.addColorStop(0.5, i % 2 === 0 ? "rgba(220, 236, 255, 0.58)" : "rgba(56, 128, 255, 0.55)");
          beam.addColorStop(1, "rgba(11, 47, 143, 0)");
          ctx.fillStyle = beam;
          ctx.fillRect(x - beamW, 0, beamW * 2, h);
        }
      };

      resizePrism();
      paintPrism(0);

      if (prefersReducedMotion) {
        window.addEventListener("resize", () => {
          resizePrism();
          paintPrism(0);
        });
      } else {
        window.addEventListener("resize", () => {
          resizePrism();
          if (!active) paintPrism(0);
        });
        const drawPrism = (time) => {
          if (!active) return;
          paintPrism(time);
          rafId = requestAnimationFrame(drawPrism);
        };

        const prismObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                active = true;
                rafId = requestAnimationFrame(drawPrism);
              } else {
                active = false;
                cancelAnimationFrame(rafId);
              }
            });
          },
          { threshold: 0.05 }
        );
        prismObs.observe(prismCanvas);
      }
    }
  }

  /* 12. 3D Mouse Tilt on NT Monolith Emblem (Section 10) */
  const emblemStage = document.getElementById("emblemStage");
  const emblemMonolith = document.getElementById("emblemMonolith");
  if (emblemStage && emblemMonolith && !prefersReducedMotion) {
    emblemStage.addEventListener("mousemove", (e) => {
      const rect = emblemStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      emblemMonolith.style.animation = "none";
      emblemMonolith.style.transform = `rotateY(${nx * 18}deg) rotateX(${-ny * 18}deg) translateY(-6px)`;
    });

    emblemStage.addEventListener("mouseleave", () => {
      emblemMonolith.style.transform = "";
      emblemMonolith.style.animation = "monolithFloat 6s ease-in-out infinite";
    });
  }

  /* 13. Single-Open FAQ Accordion */
  const faqRows = Array.from(document.querySelectorAll(".faq-row"));
  faqRows.forEach((row) => {
    const btn = row.querySelector(".faq-trigger");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willOpen = !row.classList.contains("is-open");
      faqRows.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        row.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* 14. Project Case-Study Modal & Legal Modal */
  const projectModal = document.getElementById("projectModal");
  const projectPreview = document.getElementById("projectModalPreview");
  const projectCategory = document.getElementById("projectModalCategory");
  const projectTitle = document.getElementById("projectModalTitle");
  const projectDesc = document.getElementById("projectModalDesc");
  const projectTags = document.getElementById("projectModalTags");

  function lockScroll() {
    document.documentElement.classList.add("is-locked");
    document.body.classList.add("is-locked");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
  }

  function unlockScroll() {
    document.documentElement.classList.remove("is-locked");
    document.body.classList.remove("is-locked");
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }

  function openProjectModal(card) {
    const key = card.dataset.project;
    const data = PROJECTS_DATA[key];
    if (!data || !projectModal) return;

    projectPreview.innerHTML = "";
    if (data.image) {
      const img = document.createElement("img");
      img.src = data.image;
      img.alt = data.title;
      projectPreview.appendChild(img);
    } else {
      const thumbMock = card.querySelector(".ui-mock");
      if (thumbMock) projectPreview.appendChild(thumbMock.cloneNode(true));
    }

    projectCategory.textContent = `${data.category[currentLang]} · ${data.year}`;
    projectTitle.textContent = data.title;
    projectDesc.textContent = data.desc[currentLang];
    projectTags.innerHTML = data.tags[currentLang].map((tag) => `<span>${tag}</span>`).join("");

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    lockScroll();
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card);
      }
    });
  });

  const legalModal = document.getElementById("legalModal");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");

  function openLegalModal(type) {
    const copy = LEGAL_COPY[type]?.[currentLang];
    if (!copy || !legalModal) return;

    legalTitle.textContent = copy.title;
    legalBody.innerHTML = copy.paragraphs.map((p) => `<p>${p}</p>`).join("");
    legalModal.classList.add("is-open");
    legalModal.setAttribute("aria-hidden", "false");
    lockScroll();
  }

  document.querySelectorAll(".legal-link[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => openLegalModal(btn.dataset.legal));
  });

  const quoteModal = document.getElementById("quoteModal");
  const quoteSteps = quoteModal ? Array.from(quoteModal.querySelectorAll("[data-quote-step]")) : [];

  function setQuoteStep(stepName) {
    quoteSteps.forEach((stepEl) => {
      const match = stepEl.dataset.quoteStep === String(stepName);
      stepEl.hidden = !match;
      stepEl.classList.toggle("is-active", match);
    });
  }

  function openQuoteModal() {
    if (!quoteModal) return;
    closeAllModals({ resetCtas: false });
    setQuoteStep("1");
    quoteModal.classList.add("is-open");
    quoteModal.setAttribute("aria-hidden", "false");
    lockScroll();
  }

  function closeAllModals(options) {
    const shouldResetCtas = options && typeof options.resetCtas === "boolean" ? options.resetCtas : true;
    const anyModalOpen = [projectModal, legalModal, quoteModal].some(
      (modal) => modal && modal.classList.contains("is-open")
    );
    [projectModal, legalModal, quoteModal].forEach((modal) => {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    });
    unlockScroll();
    if (shouldResetCtas && anyModalOpen) {
      resetAllPrimaryCtas();
    }
  }

  if (quoteModal) {
    quoteModal.querySelectorAll("[data-quote-answer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.quoteAnswer === "yes") {
          setQuoteStep("2");
        } else {
          setQuoteStep("exit");
        }
      });
    });

    quoteModal.querySelectorAll("[data-quote-back]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setQuoteStep(btn.dataset.quoteBack || "1");
      });
    });

    quoteModal.querySelectorAll("[data-quote-budget]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const budget = btn.dataset.quoteBudget;
        window.open(getWhatsappUrl(budget), "_blank", "noopener,noreferrer");
        closeAllModals();
      });
    });
  }

  // Global capture-phase click listener intercepting WhatsApp / wa.me CTAs
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest('a.js-whatsapp-link, a[href*="wa.me"]');
      if (!link || link.closest("#quoteModal")) return;
      e.preventDefault();
      e.stopPropagation();

      if (link.classList.contains("cta-primary")) {
        triggerPrimaryCtaSweep(link, openQuoteModal);
      } else {
        openQuoteModal();
      }
    },
    true
  );

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      setMenuOpen(false);
    }
  });

  /* 15. Back to Top Button */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  }

  // Initial language + GSAP wallet split boot
  applyLanguage(currentLang);
});
