"use client"

import { useEffect, useState, useRef } from "react"

// ============================================
// CONFIGURAÇÕES - EDITE SUAS INFORMAÇÕES AQUI
// ============================================
const CONFIG = {
  name: "",
  email: "r.licyaoliveira@gmail.com",
  phone: "+55 85 986067525",
  location: "Ceará, Brasil",
  github: "https://github.com/licyafreoli",
  linkedin: "https://linkedin.com/in/licyaoliveira",
  instagram: "https://instagram.com/licyafreoli",
}

const DEVELOPMENT_PROJECTS = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce platform with integrated payments",
    image: "/ecommerce-dark-tech-cyan.jpg",
    tags: ["Next.js", "TypeScript", "Stripe"],
    category: "web",
    codeUrl: "https://github.com/licyafreoli/ecommerce",
    demoUrl: "https://ecommerce-demo.com",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time data analytics dashboard",
    image: "/analytics-dashboard-dark-cyan.jpg",
    tags: ["React", "D3.js", "Node.js"],
    category: "web",
    codeUrl: "https://github.com/licyafreoli/dashboard",
    demoUrl: "https://dashboard-demo.com",
  },
  {
    title: "Fitness Mobile App",
    description: "Mobile app for workout tracking",
    image: "/fitness-app-mobile-dark-cyan.jpg",
    tags: ["React Native", "Firebase"],
    category: "mobile",
    codeUrl: "https://github.com/licyafreoli/fitness-app",
    demoUrl: "https://fitness-demo.com",
  },
  {
    title: "SaaS Landing Page",
    description: "Modern landing page for SaaS product",
    image: "/saas-landing-page-dark-modern-cyan.jpg",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    category: "web",
    codeUrl: "https://github.com/licyafreoli/saas-landing",
    demoUrl: "https://saas-demo.com",
  },
]

const DESIGN_PROJECTS = [
  {
    title: "Aurora Estúdio de Beleza",
    description: "Social media content and visual identity for beauty studio",
    image: "/beauty-salon-instagram-social-media-elegant-pink-g.jpg",
    category: "Social Media",
    link: "https://instagram.com/auroraestudiodebeleza",
  },
  {
    title: "Reis Marcas e Patentes",
    description: "Professional branding and social media for trademark office",
    image: "/trademark-patent-office-professional-blue-corporat.jpg",
    category: "Social Media",
    link: "https://instagram.com/reismarcasepatentes",
  },
  {
    title: "Meta Hair Clinic",
    description: "Visual content and social media for hair extension clinic",
    image: "/hair-extension-salon-luxury-instagram-social-media.jpg",
    category: "Social Media",
    link: "https://instagram.com/metahairclinic",
  },
  {
    title: "Tech Startup Branding",
    description: "Complete branding including logo, color palette and style guide",
    image: "/tech-startup-branding-dark-cyan.jpg",
    category: "Visual Identity",
  },
  {
    title: "Digital Agency Branding",
    description: "Complete visual identity and institutional material",
    image: "/digital-agency-branding-dark-cyan.jpg",
    category: "Visual Identity",
  },
  {
    title: "E-commerce Campaigns",
    description: "Visual campaigns for product launches",
    image: "/ecommerce-social-media-dark-cyan.jpg",
    category: "Social Media",
  },
]

const DEV_SKILLS = [
  { name: "Frontend (HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Responsive UI, Accessibility)", level: 92 },
  {
    name: "Backend (Python - Django, Flask, FastAPI, REST APIs, Authentication, Integrations, C fundamentals)",
    level: 85,
  },
  {
    name: "Data & Database (PostgreSQL, MySQL, SQLite, SQL, Data modeling, Migrations, CRUD, Performance tuning)",
    level: 80,
  },
  { name: "Git / GitHub", level: 90 },
]

const DESIGN_SKILLS = [
  { name: "Figma", level: 95 },
  { name: "Adobe Photoshop", level: 90 },
  { name: "Adobe Illustrator", level: 85 },
  { name: "Canva", level: 95 },
  { name: "Visual Identity", level: 90 },
  { name: "Social Media", level: 95 },
  { name: "UI/UX Design", level: 88 },
]

// ============================================
// TRANSLATIONS
// ============================================
const translations: Record<string, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.design": "Design",
    "nav.contact": "Contact",
    "hero.badge": "Developer & Designer",
    "hero.greeting": "Creating unique",
    "hero.highlight": "digital experiences",
    "hero.description":
      "I'm Lícya Oliveira. Full-stack developer and designer specialized in visual identity and social media. Transforming ideas into extraordinary digital products.",
    "hero.cta.projects": "View Projects",
    "hero.cta.contact": "Get in Touch",
    "about.title": "About",
    "about.titleHighlight": "Me",
    "about.description":
      "For over 5 years, I've helped brands position themselves: I build your visual identity so your brand reflects your values, develop your website so it sells for you, and manage social media to bring your audience closer to your business.",
    "about.card1.title": "Development",
    "about.card1.desc": "Clean and efficient code with best practices",
    "about.card2.title": "Design",
    "about.card2.desc": "Beautiful and functional interfaces that delight",
    "about.card3.title": "Performance",
    "about.card3.desc": "Fast websites optimized for SEO",
    "about.card4.title": "Collaboration",
    "about.card4.desc": "Teamwork and clear communication",
    "skills.title": "My",
    "skills.titleHighlight": "Skills",
    "skills.description": "Technologies and tools I master",
    "skills.tab.dev": "Development",
    "skills.tab.design": "Design",
    "projects.title": "My",
    "projects.titleHighlight": "Projects",
    "projects.description": "Development work I've done",
    "projects.filter.all": "All",
    "projects.btn.code": "Code",
    "design.title": "Design",
    "design.titleHighlight": "Work",
    "design.description": "Creative visual identity and social media projects",
    "contact.title": "Get in",
    "contact.titleHighlight": "Touch",
    "contact.description": "Let's work together on your next project",
    "contact.info.title": "Contact Information",
    "contact.info.phone": "Phone",
    "contact.info.location": "Location",
    "contact.available.title": "Available for Projects",
    "contact.available.desc": "I'm open to new opportunities and interesting projects.",
    "contact.available.status": "Available now",
    "contact.form.name": "Name",
    "contact.form.namePlaceholder": "Your name",
    "contact.form.emailPlaceholder": "your@email.com",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Your message...",
    "contact.form.submit": "Send Message",
    "footer.rights": "All rights reserved.",
    "footer.madeWith": "Made with love and coffee",
  },
  pt: {
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.skills": "Habilidades",
    "nav.projects": "Projetos",
    "nav.design": "Design",
    "nav.contact": "Contato",
    "hero.badge": "Desenvolvedora & Designer",
    "hero.greeting": "Criando únicas",
    "hero.highlight": "experiências digitais",
    "hero.description":
      "Sou Lícya Oliveira. Desenvolvedora full stack e designer especializada em identidade visual e social media. Transformando ideias em produtos digitais extraordinários.",
    "hero.cta.projects": "Ver Projetos",
    "hero.cta.contact": "Entre em Contato",
    "about.title": "Sobre",
    "about.titleHighlight": "Mim",
    "about.description":
      "Mais de 5 anos ajudando marcas a se posicionarem: eu construo sua identidade visual para que sua marca reflita seus valores, faço seu site para que ele venda por você, e administro redes sociais que aproximam seu público do seu negócio.",
    "about.card1.title": "Desenvolvimento",
    "about.card1.desc": "Código limpo e eficiente com as melhores práticas",
    "about.card2.title": "Design",
    "about.card2.desc": "Interfaces bonitas e funcionais que encantam",
    "about.card3.title": "Performance",
    "about.card3.desc": "Sites rápidos e otimizados para SEO",
    "about.card4.title": "Colaboração",
    "about.card4.desc": "Trabalho em equipe e comunicação clara",
    "skills.title": "Minhas",
    "skills.titleHighlight": "Habilidades",
    "skills.description": "Tecnologias e ferramentas que domino",
    "skills.tab.dev": "Desenvolvimento",
    "skills.tab.design": "Design",
    "projects.title": "Meus",
    "projects.titleHighlight": "Projetos",
    "projects.description": "Trabalhos de desenvolvimento que realizei",
    "projects.filter.all": "Todos",
    "projects.btn.code": "Código",
    "design.title": "Trabalhos de",
    "design.titleHighlight": "Design",
    "design.description": "Projetos criativos de identidade visual e social media",
    "contact.title": "Entre em",
    "contact.titleHighlight": "Contato",
    "contact.description": "Vamos trabalhar juntos no seu próximo projeto",
    "contact.info.title": "Informações de Contato",
    "contact.info.phone": "Telefone",
    "contact.info.location": "Localização",
    "contact.available.title": "Disponível para Projetos",
    "contact.available.desc": "Estou aberta a novas oportunidades e projetos interessantes.",
    "contact.available.status": "Disponível agora",
    "contact.form.name": "Nome",
    "contact.form.namePlaceholder": "Seu nome",
    "contact.form.emailPlaceholder": "seu@email.com",
    "contact.form.message": "Mensagem",
    "contact.form.messagePlaceholder": "Sua mensagem...",
    "contact.form.submit": "Enviar Mensagem",
    "footer.rights": "Todos os direitos reservados.",
    "footer.madeWith": "Feito com amor e café",
  },
  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.design": "Diseño",
    "nav.contact": "Contacto",
    "hero.badge": "Desarrolladora y Diseñadora",
    "hero.greeting": "Creando únicas",
    "hero.highlight": "experiencias digitales",
    "hero.description":
      "Soy Lícya Oliveira. Desarrolladora full stack y diseñadora especializada en identidad visual y redes sociales. Transformando ideas en productos digitales extraordinarios.",
    "hero.cta.projects": "Ver Proyectos",
    "hero.cta.contact": "Contáctame",
    "about.title": "Sobre",
    "about.titleHighlight": "Mí",
    "about.description":
      "Durante más de 5 años, he ayudado a marcas a posicionarse: construyo tu identidad visual para que tu marca refleje tus valores, desarrollo tu sitio web para que venda por ti, y administro redes sociales que acercan a tu público a tu negocio.",
    "about.card1.title": "Desarrollo",
    "about.card1.desc": "Código limpio y eficiente con las mejores prácticas",
    "about.card2.title": "Diseño",
    "about.card2.desc": "Interfaces bonitas y funcionales que encantan",
    "about.card3.title": "Rendimiento",
    "about.card3.desc": "Sitios rápidos y optimizados para SEO",
    "about.card4.title": "Colaboración",
    "about.card4.desc": "Trabajo en equipo y comunicación clara",
    "skills.title": "Mis",
    "skills.titleHighlight": "Habilidades",
    "skills.description": "Tecnologias y herramientas que domino",
    "skills.tab.dev": "Desarrollo",
    "skills.tab.design": "Diseño",
    "projects.title": "Mis",
    "projects.titleHighlight": "Proyectos",
    "projects.description": "Trabajos de desarrollo que realicé",
    "projects.filter.all": "Todos",
    "projects.btn.code": "Código",
    "design.title": "Trabajos de",
    "design.titleHighlight": "Diseño",
    "design.description": "Proyectos creativos de identidad visual y social media",
    "contact.title": "Ponte en",
    "contact.titleHighlight": "Contacto",
    "contact.description": "Trabajemos juntos en tu próximo proyecto",
    "contact.info.title": "Información de Contacto",
    "contact.info.phone": "Teléfono",
    "contact.info.location": "Ubicación",
    "contact.available.title": "Disponible para Proyectos",
    "contact.available.desc": "Estoy abierta a nuevas oportunidades y proyectos interesantes.",
    "contact.available.status": "Disponible ahora",
    "contact.form.name": "Nombre",
    "contact.form.namePlaceholder": "Tu nombre",
    "contact.form.emailPlaceholder": "tu@email.com",
    "contact.form.message": "Mensaje",
    "contact.form.messagePlaceholder": "Tu mensaje...",
    "contact.form.submit": "Enviar Mensaje",
    "footer.rights": "Todos los derechos reservados.",
    "footer.madeWith": "Hecho con amor y café",
  },
  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.skills": "Compétences",
    "nav.projects": "Projets",
    "nav.design": "Design",
    "nav.contact": "Contact",
    "hero.badge": "Développeuse & Designer",
    "hero.greeting": "Créer des",
    "hero.highlight": "expériences digitales uniques",
    "hero.description":
      "Je suis Lícya Oliveira. Développeuse full stack et designer spécialisée en identité visuelle et réseaux sociaux. Transformer les idées en produits digitaux extraordinaires.",
    "hero.cta.projects": "Voir Projets",
    "hero.cta.contact": "Me Contacter",
    "about.title": "À propos de",
    "about.titleHighlight": "Moi",
    "about.description":
      "Depuis plus de 5 ans, j'aide les marques à se positionner: je construis votre identité visuelle pour que votre marque reflète vos valeurs, je développe votre site web pour qu'il vende pour vous, et je gère les réseaux sociaux qui rapprochent votre audience de votre entreprise.",
    "about.card1.title": "Développement",
    "about.card1.desc": "Code propre et efficace avec les meilleures pratiques",
    "about.card2.title": "Design",
    "about.card2.desc": "Interfaces belles et fonctionnelles qui enchantent",
    "about.card3.title": "Performance",
    "about.card3.desc": "Sites rapides et optimisés pour le SEO",
    "about.card4.title": "Collaboration",
    "about.card4.desc": "Travail d'équipe et communication claire",
    "skills.title": "Mes",
    "skills.titleHighlight": "Compétences",
    "skills.description": "Technologies et outils que je maîtrise",
    "skills.tab.dev": "Développement",
    "skills.tab.design": "Design",
    "projects.title": "Mes",
    "projects.titleHighlight": "Projets",
    "projects.description": "Travaux de développement",
    "projects.filter.all": "Tous",
    "projects.btn.code": "Code",
    "design.title": "Travaux de",
    "design.titleHighlight": "Design",
    "design.description": "Projets créatifs d'identité visuelle et de réseaux sociaux",
    "contact.title": "Entrer en",
    "contact.titleHighlight": "Contact",
    "contact.description": "Travaillons ensemble sur votre prochain projet",
    "contact.info.title": "Informations de Contact",
    "contact.info.phone": "Téléphone",
    "contact.info.location": "Localisation",
    "contact.available.title": "Disponible pour Projets",
    "contact.available.desc": "Je suis ouverte aux nouvelles opportunités et aux projets intéressants.",
    "contact.available.status": "Disponible maintenant",
    "contact.form.name": "Nom",
    "contact.form.namePlaceholder": "Votre nom",
    "contact.form.emailPlaceholder": "votre@email.com",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Votre message...",
    "contact.form.submit": "Envoyer Message",
    "footer.rights": "Tous droits réservés.",
    "footer.madeWith": "Fait avec amour et café",
  },
  it: {
    "nav.home": "Home",
    "nav.about": "Chi sono",
    "nav.skills": "Competenze",
    "nav.projects": "Progetti",
    "nav.design": "Design",
    "nav.contact": "Contatti",
    "hero.badge": "Sviluppatrice & Designer",
    "hero.greeting": "Creare",
    "hero.highlight": "esperienze digitali uniche",
    "hero.description":
      "Sono Lícya Oliveira. Sviluppatrice full stack e designer specializzata in identità visiva e social media. Trasformare le idee in prodotti digitali straordinari.",
    "hero.cta.projects": "Vedi Progetti",
    "hero.cta.contact": "Contattami",
    "about.title": "Chi",
    "about.titleHighlight": "Sono",
    "about.description":
      "Da oltre 5 anni aiuto i brand a posizionarsi: costruisco la tua identità visiva affinché il tuo marchio rifletta i tuoi valori, sviluppo il tuo sito web affinché venda per te, e gestisco i social media che avvicinano il tuo pubblico alla tua attività.",
    "about.card1.title": "Sviluppo",
    "about.card1.desc": "Codice pulito ed efficiente con le migliori pratiche",
    "about.card2.title": "Design",
    "about.card2.desc": "Interfacce belle e funzionali che incantano",
    "about.card3.title": "Performance",
    "about.card3.desc": "Siti veloci e ottimizzati per il SEO",
    "about.card4.title": "Collaborazione",
    "about.card4.desc": "Lavoro di squadra e comunicazione chiara",
    "skills.title": "Le mie",
    "skills.titleHighlight": "Competenze",
    "skills.description": "Tecnologie e strumenti che padroneggio",
    "skills.tab.dev": "Sviluppo",
    "skills.tab.design": "Design",
    "projects.title": "I miei",
    "projects.titleHighlight": "Progetti",
    "projects.description": "Lavori di sviluppo che ho realizzato",
    "projects.filter.all": "Tutti",
    "projects.btn.code": "Codice",
    "design.title": "Lavori di",
    "design.titleHighlight": "Design",
    "design.description": "Progetti creativi di identità visiva e social media",
    "contact.title": "Mettiti in",
    "contact.titleHighlight": "Contatto",
    "contact.description": "Lavoriamo insieme al tuo prossimo progetto",
    "contact.info.title": "Informazioni di Contatto",
    "contact.info.phone": "Telefono",
    "contact.info.location": "Posizione",
    "contact.available.title": "Disponibile per Progetti",
    "contact.available.desc": "Sono aperta a nuove opportunità e progetti interessanti.",
    "contact.available.status": "Disponibile ora",
    "contact.form.name": "Nome",
    "contact.form.namePlaceholder": "Il tuo nome",
    "contact.form.emailPlaceholder": "tua@email.com",
    "contact.form.message": "Messaggio",
    "contact.form.messagePlaceholder": "Il tuo messaggio...",
    "contact.form.submit": "Invia Messaggio",
    "footer.rights": "Tutti i diritti riservati.",
    "footer.madeWith": "Fatto con amore e caffè",
  },
}

export default function Portfolio() {
  const [lang, setLang] = useState("en")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [mobileLangMenuOpen, setMobileLangMenuOpen] = useState(false)
  const [skillTab, setSkillTab] = useState<"dev" | "design">("dev")
  const [projectFilter, setProjectFilter] = useState("all")
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [animatedSkills, setAnimatedSkills] = useState(false)

  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const cursorGlowRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  const t = (key: string) => translations[lang]?.[key] || key

  // Cursor effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${e.clientX - 4}px`
        cursorDotRef.current.style.top = `${e.clientY - 4}px`
      }
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = `${e.clientX}px`
        cursorGlowRef.current.style.top = `${e.clientY}px`
      }
    }

    let animationId: number
    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = `${ringPos.current.x - 20}px`
        cursorRingRef.current.style.top = `${ringPos.current.y - 20}px`
      }
      animationId = requestAnimationFrame(animateRing)
    }

    window.addEventListener("mousemove", handleMouseMove)
    animationId = requestAnimationFrame(animateRing)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [])

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
            if (entry.target.id === "skills") setAnimatedSkills(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const filteredProjects =
    projectFilter === "all" ? DEVELOPMENT_PROJECTS : DEVELOPMENT_PROJECTS.filter((p) => p.category === projectFilter)

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Custom Cursor */}
      <div
        ref={cursorDotRef}
        className="hidden md:block fixed w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
      <div
        ref={cursorRingRef}
        className="hidden md:block fixed w-10 h-10 border border-cyan-500/50 rounded-full pointer-events-none z-[9998]"
      />
      <div
        ref={cursorGlowRef}
        className="hidden md:block fixed w-64 h-64 pointer-events-none z-[9997] -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%)" }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-[#1e1e2e]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#hero" className="text-2xl font-bold">
            <span className="text-cyan-500">{"<"}</span>
            <span>Dev</span>
            <span className="text-cyan-500">{"/>"}</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {["home", "about", "skills", "projects", "design", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item === "home" ? "hero" : item}`}
                className="text-zinc-400 hover:text-cyan-500 transition-colors text-sm"
              >
                {t(`nav.${item}`)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="hidden md:flex items-center gap-2 px-3 py-2 border border-[#1e1e2e] rounded-lg hover:border-cyan-500 transition-colors text-sm"
              >
                {lang.toUpperCase()}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langMenuOpen && (
                <div className="absolute top-12 right-0 bg-[#111118] border border-[#1e1e2e] rounded-lg overflow-hidden min-w-[100px]">
                  {["en", "pt", "es", "fr", "it"].map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l)
                        setLangMenuOpen(false)
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-cyan-500/10 ${lang === l ? "text-cyan-500" : "text-zinc-400"}`}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#111118] border-t border-[#1e1e2e] py-4 px-4">
            {["home", "about", "skills", "projects", "design", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item === "home" ? "hero" : item}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-zinc-400 hover:text-cyan-500 transition-colors"
              >
                {t(`nav.${item}`)}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-[#1e1e2e]">
              <button
                onClick={() => setMobileLangMenuOpen(!mobileLangMenuOpen)}
                className="flex items-center gap-2 text-zinc-400"
              >
                {lang.toUpperCase()}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileLangMenuOpen && (
                <div className="mt-2 space-y-2">
                  {["en", "pt", "es", "fr", "it"].map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l)
                        setMobileLangMenuOpen(false)
                      }}
                      className={`block w-full text-left py-2 ${lang === l ? "text-cyan-500" : "text-zinc-400"}`}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className={`min-h-screen flex items-center justify-center pt-20 transition-all duration-1000 ${visibleSections.has("hero") || true ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, transparent 50%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium">
              {t("hero.badge")}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span>{t("hero.greeting")}</span>{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              {t("hero.highlight")}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto">{t("hero.description")}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#projects"
              className="px-8 py-4 bg-cyan-500 text-[#0a0a0f] font-semibold rounded-lg hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4),0_0_40px_rgba(6,182,212,0.2)]"
            >
              {t("hero.cta.projects")}
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-[#1e1e2e] rounded-lg hover:border-cyan-500 hover:text-cyan-500 transition-all"
            >
              {t("hero.cta.contact")}
            </a>
          </div>
          <div className="flex items-center justify-center gap-6">
            <a
              href={CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-cyan-500 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href={CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-cyan-500 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-cyan-500 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className={`py-24 md:py-32 transition-all duration-1000 ${visibleSections.has("about") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, transparent 50%)" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span>{t("about.title")}</span> <span className="text-cyan-500">{t("about.titleHighlight")}</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">{t("about.description")}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-6 bg-[#111118] border border-[#1e1e2e] rounded-xl hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-2">{t(`about.card${i}.title`)}</h3>
                <p className="text-zinc-400 text-sm">{t(`about.card${i}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className={`py-24 md:py-32 transition-all duration-1000 ${visibleSections.has("skills") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, transparent 50%)" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span>{t("skills.title")}</span> <span className="text-cyan-500">{t("skills.titleHighlight")}</span>
            </h2>
            <p className="text-xl text-zinc-400">{t("skills.description")}</p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-[#111118] border border-[#1e1e2e] rounded-lg p-1">
              <button
                onClick={() => setSkillTab("dev")}
                className={`px-6 py-3 rounded-md transition-all ${skillTab === "dev" ? "bg-cyan-500 text-[#0a0a0f]" : "text-zinc-400 hover:text-white"}`}
              >
                {t("skills.tab.dev")}
              </button>
              <button
                onClick={() => setSkillTab("design")}
                className={`px-6 py-3 rounded-md transition-all ${skillTab === "design" ? "bg-cyan-500 text-[#0a0a0f]" : "text-zinc-400 hover:text-white"}`}
              >
                {t("skills.tab.design")}
              </button>
            </div>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {(skillTab === "dev" ? DEV_SKILLS : DESIGN_SKILLS).map((skill, index) => (
              <div key={skill.name} className="p-6 bg-[#111118] border border-[#1e1e2e] rounded-xl">
                <div className="flex justify-between mb-3">
                  <span className="font-medium text-sm md:text-base">{skill.name}</span>
                  <span className="text-cyan-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-[#1e1e2e] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                    style={{
                      width: animatedSkills ? `${skill.level}%` : "0%",
                      transitionDelay: `${index * 100}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className={`py-24 md:py-32 transition-all duration-1000 ${visibleSections.has("projects") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, transparent 50%)" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span>{t("projects.title")}</span> <span className="text-cyan-500">{t("projects.titleHighlight")}</span>
            </h2>
            <p className="text-xl text-zinc-400">{t("projects.description")}</p>
          </div>

          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {["all", "web", "mobile"].map((filter) => (
              <button
                key={filter}
                onClick={() => setProjectFilter(filter)}
                className={`px-6 py-2 rounded-lg transition-all ${projectFilter === filter ? "bg-cyan-500 text-[#0a0a0f]" : "bg-[#111118] border border-[#1e1e2e] text-zinc-400 hover:border-cyan-500"}`}
              >
                {filter === "all" ? t("projects.filter.all") : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="group bg-[#111118] border border-[#1e1e2e] rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111118] to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-zinc-400 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-zinc-400 hover:text-cyan-500 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      {t("projects.btn.code")}
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-zinc-400 hover:text-cyan-500 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Section */}
      <section
        id="design"
        className={`py-24 md:py-32 transition-all duration-1000 ${visibleSections.has("design") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, transparent 50%)" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span>{t("design.title")}</span> <span className="text-cyan-500">{t("design.titleHighlight")}</span>
            </h2>
            <p className="text-xl text-zinc-400">{t("design.description")}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {DESIGN_PROJECTS.map((project) => (
              <div
                key={project.title}
                className="group bg-[#111118] border border-[#1e1e2e] rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#0a0a0f]/80 text-cyan-400 text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-zinc-400 text-sm mb-4">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-cyan-500 hover:text-cyan-400 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`py-24 md:py-32 transition-all duration-1000 ${visibleSections.has("contact") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ background: "linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, transparent 50%)" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span>{t("contact.title")}</span> <span className="text-cyan-500">{t("contact.titleHighlight")}</span>
            </h2>
            <p className="text-xl text-zinc-400">{t("contact.description")}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              <div className="p-6 bg-[#111118] border border-[#1e1e2e] rounded-xl">
                <h3 className="text-xl font-semibold mb-6">{t("contact.info.title")}</h3>
                <div className="space-y-4">
                  <a
                    href={`mailto:${CONFIG.email}`}
                    className="flex items-center gap-4 text-zinc-400 hover:text-cyan-500 transition-colors"
                  >
                    <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500">Email</p>
                      <p>{CONFIG.email}</p>
                    </div>
                  </a>
                  <a
                    href={`tel:${CONFIG.phone}`}
                    className="flex items-center gap-4 text-zinc-400 hover:text-cyan-500 transition-colors"
                  >
                    <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500">{t("contact.info.phone")}</p>
                      <p>{CONFIG.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 text-zinc-400">
                    <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500">{t("contact.info.location")}</p>
                      <p>{CONFIG.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#111118] border border-[#1e1e2e] rounded-xl">
                <h3 className="text-xl font-semibold mb-4">{t("contact.available.title")}</h3>
                <p className="text-zinc-400 text-sm mb-4">{t("contact.available.desc")}</p>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-500 text-sm">{t("contact.available.status")}</span>
                </div>
              </div>
            </div>

            <form className="p-8 bg-[#111118] border border-[#1e1e2e] rounded-xl space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">{t("contact.form.name")}</label>
                <input
                  type="text"
                  placeholder={t("contact.form.namePlaceholder")}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder={t("contact.form.emailPlaceholder")}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t("contact.form.message")}</label>
                <textarea
                  rows={5}
                  placeholder={t("contact.form.messagePlaceholder")}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-cyan-500 text-[#0a0a0f] font-semibold rounded-lg hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                {t("contact.form.submit")}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#1e1e2e]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Lícya Oliveira. {t("footer.rights")}
          </p>
          <p className="text-zinc-500 text-sm">{t("footer.madeWith")}</p>
        </div>
      </footer>
    </div>
  )
}
