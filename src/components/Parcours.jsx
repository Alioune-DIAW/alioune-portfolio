
const formations = [
  {
    title: "Master 1 – Génie logiciel et systèmes d'information",
    school: "École Supérieure Polytechnique (ESP), Dakar",
    date: "2026 — En cours",
    level: "En cours",
    description:
      "Formation approfondie en génie logiciel, systèmes d'information et technologies informatiques.",
    en: {
      title: "Master's Year 1 – Software Engineering and Information Systems",
      level: "In progress",
      description:
        "Advanced studies in software engineering, information systems and computer technologies.",
    },
  },
  {
    title: "Licence professionnelle en Systèmes, Réseaux et Télécommunications",
    school: "École Supérieure Polytechnique (ESP), Dakar",
    date: "Octobre 2024 — Mars 2026",
    level: "Licence professionnelle",
    description:
      "Formation spécialisée en systèmes informatiques, réseaux et télécommunications.",
    en: {
      title: "Professional Bachelor's Degree in Systems, Networks and Telecommunications",
      level: "Professional Bachelor's Degree",
      description:
        "Specialized training in computer systems, networking and telecommunications.",
    },
  },
  {
    title: "Diplôme de Technicien Supérieur",
    school: "École Supérieure Polytechnique (ESP), Dakar",
    date: "Octobre 2022 — Juillet 2024",
    level: "DTS",
    description:
      "Formation technique en informatique, systèmes et infrastructures réseaux.",
    en: {
      title: "Higher Technician Diploma",
      level: "Higher Technician Diploma",
      description:
        "Technical training in IT, computer systems and network infrastructure.",
    },
  },
  {
    title: "Baccalauréat S2",
    school: "École Privée Mame Mor Mbacké Mourtada, Bambey",
    date: " Juillet 2019",
    level: "Baccalauréat",
    description: "Formation secondaire scientifique.",
    en: {
      title: "Scientific Baccalaureate (S2)",
      level: "High School Diploma",
      description: "Scientific secondary education.",
    },
  },
]

const experiences = [
  {
    company: "ATECH-CYBERSECURITY",
    position: "Stagiaire en cybersécurité",
    date: "Mai — Juin 2025",
    description:
      "Participation à la mise en place et à la supervision d'une solution SIEM, analyse des alertes de sécurité et déploiement d'une messagerie sécurisée.",
    skills: ["SIEM", "Analyse des alertes", "Postfix", "Dovecot"],
    en: {
      position: "Cybersecurity Intern",
      description:
        "Contributed to the deployment and monitoring of a SIEM solution, analyzed security alerts and helped deploy a secure email system.",
      skills: ["SIEM", "Alert Analysis", "Postfix", "Dovecot"],
    },
  },
  {
    company: "TGI — Tout en Génie Informatique",
    position: "Stagiaire réseaux et télécommunications",
    date: "Mai — Juillet 2024",
    description:
      "Participation à la configuration d'une solution de téléphonie IP avec Asterisk et MySQL, installation de téléphones IP et analyse du trafic réseau.",
    skills: ["Asterisk", "MySQL", "Téléphonie IP", "Wireshark"],
    en: {
      position: "Networks and Telecommunications Intern",
      description:
        "Contributed to configuring an IP telephony solution using Asterisk and MySQL, installing IP phones and analyzing network traffic.",
      skills: ["Asterisk", "MySQL", "IP Telephony", "Wireshark"],
    },
  },
]

function Parcours({ language }) {
  const isFrench = language === "fr"

  const t = {
    fr: {
      label: "// 03. experience",
      heading: "Mon parcours",
      education: "// formation académique",
      experience: "// expériences professionnelles",
      current: "En cours",
      internship: "Stage",
    },
    en: {
      label: "// 03. experience",
      heading: "My background",
      education: "// education",
      experience: "// professional experience",
      current: "In progress",
      internship: "Internship",
    },
  }[isFrench ? "fr" : "en"]

  return (
    <section
      id="parcours"
      className="relative py-24 md:py-28 px-6 md:px-12 bg-[#05070d] text-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="mb-12">
          <p className="text-cyan-400 text-xs font-mono mb-4">
            {t.label}
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.heading}
          </h2>

          <div className="w-20 h-px bg-gradient-to-r from-cyan-400 to-transparent mt-5" />
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Education */}
          <div>
            <div className="flex items-center justify-between mb-7">
              <h3 className="text-cyan-400 text-sm font-mono">
                {t.education}
              </h3>
              <span className="text-gray-600 text-xs">04</span>
            </div>

            <div className="space-y-5">
              {formations.map((formation, index) => {
                const item = isFrench ? formation : formation.en
                const isCurrent = index === 0

                return (
                  <article
                    key={formation.title}
                    className={`relative rounded-2xl border p-5 md:p-6 bg-gradient-to-br from-[#111827] to-[#0b1020] transition-all duration-300 hover:-translate-y-1 ${
                      isCurrent
                        ? "border-cyan-400/40 shadow-[0_0_25px_rgba(34,211,238,0.06)]"
                        : "border-white/10 hover:border-cyan-400/30"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest ${
                          isCurrent ? "text-cyan-400" : "text-gray-400"
                        }`}
                      >
                        {item.level}
                      </span>

                      <span className="text-xs text-gray-500 font-mono">
                        {formation.date}
                      </span>
                    </div>

                    <h4 className="text-base md:text-lg font-bold leading-snug mb-3">
                      {item.title}
                    </h4>

                    <p className="text-violet-300 text-sm font-medium mb-3">
                      {formation.school}
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>

                    {isCurrent && (
                      <div className="absolute top-0 right-5 -translate-y-1/2">
                        <span className="flex items-center gap-2 rounded-full bg-[#10232c] border border-cyan-400/30 px-3 py-1 text-[10px] text-cyan-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          {t.current}
                        </span>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </div>

          {/* Professional experience */}
          <div className="lg:pt-24">
            <div className="flex items-center justify-between mb-7">
              <h3 className="text-cyan-400 text-sm font-mono">
                {t.experience}
              </h3>
              <span className="text-gray-600 text-xs">02</span>
            </div>

            <div className="space-y-5">
              {experiences.map((experience) => {
                const item = isFrench ? experience : experience.en

                return (
                  <article
                    key={experience.company}
                    className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#111827] to-[#0b1020] p-5 md:p-6 transition-all duration-300 hover:border-cyan-400/60 hover:-translate-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                        {t.internship}
                      </span>

                      <span className="text-xs text-gray-500 font-mono">
                        {experience.date}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold mb-2">
                      {experience.company}
                    </h4>

                    <p className="text-violet-300 text-sm font-medium mb-4">
                      {item.position}
                    </p>

                    <p className="text-gray-400 text-sm leading-relaxed mb-5">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Parcours
