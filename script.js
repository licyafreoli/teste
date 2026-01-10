// Idioma padrão
let currentLanguage = localStorage.getItem("language") || "en"

// Variáveis para tradução e flags de idioma
const translations = {
  en: {
    welcome: "Welcome",
    contact: "Contact Us",
  },
  pt: {
    welcome: "Bem-vindo",
    contact: "Entre em contato conosco",
  },
}

const languageFlags = {
  en: "🇺🇸",
  pt: "🇧🇷",
}

const languageNames = {
  en: "English",
  pt: "Português",
}

// Função para traduzir a página
function translatePage(lang) {
  currentLanguage = lang
  localStorage.setItem("language", lang)

  // Atualizar todos os elementos com data-translate
  const elements = document.querySelectorAll("[data-translate]")
  elements.forEach((element) => {
    const key = element.getAttribute("data-translate")
    const keys = key.split(".")
    let translation = translations[lang]

    for (const k of keys) {
      translation = translation[k]
    }

    element.textContent = translation
  })

  // Atualizar botão de idioma
  document.getElementById("currentFlag").textContent = languageFlags[lang]
  document.getElementById("currentLang").textContent = languageNames[lang]
}

// Toggle dropdown de idiomas
document.getElementById("languageBtn").addEventListener("click", () => {
  const dropdown = document.getElementById("languageDropdown")
  dropdown.classList.toggle("active")
})

// Fechar dropdown ao clicar fora
document.addEventListener("click", (e) => {
  const switcher = document.querySelector(".language-switcher")
  if (!switcher.contains(e.target)) {
    document.getElementById("languageDropdown").classList.remove("active")
  }
})

// Selecionar idioma
document.querySelectorAll(".language-option").forEach((option) => {
  option.addEventListener("click", () => {
    const lang = option.getAttribute("data-lang")
    translatePage(lang)
    document.getElementById("languageDropdown").classList.remove("active")
  })
})

// Scroll suave para links de navegação
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Formulário de contato
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault()
  alert("Mensagem enviada! (Esta é uma demonstração)")
  e.target.reset()
})

// Inicializar tradução ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
  translatePage(currentLanguage)
})
