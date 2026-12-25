
function Navbar({ language, setLanguage }) {
  const links = [
    { label: language === "fr" ? "À propos" : "About", href: "#about" },
    { label: language === "fr" ? "Compétences" : "Skills", href: "#skills" },
    { label: language === "fr" ? "Projets" : "Projects", href: "#projects" },
    { label: language === "fr" ? "Certifications" : "Certifications", href: "#certifications" },
    { label: language === "fr" ? "Parcours" : "Experience", href: "#experience" },
    { label: language === "fr" ? "Contact" : "Contact", href: "#contact" },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B1120]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 font-bold text-white">
            AD
          </div>
          <span className="font-semibold text-white">
            Alioune DIAW
          </span>
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold">
            <button
              onClick={() => setLanguage("fr")}
              className={language === "fr" ? "text-sky-400" : "text-slate-500 hover:text-white"}
              aria-pressed={language === "fr"}
            >
              FR
            </button>

            <span className="text-slate-600">|</span>

            <button
              onClick={() => setLanguage("en")}
              className={language === "en" ? "text-sky-400" : "text-slate-500 hover:text-white"}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 sm:block"
          >
            {language === "fr" ? "Discutons" : "Let's talk"}
          </a>

        </div>
      </nav>
    </header>
  )
}

export default Navbar
