
function About({ language }) {
  const content = {
    fr: {
      label: "01 — À PROPOS",
      title1: "Des infrastructures réseau",
      title2: "aux",
      title3: "systèmes sécurisés.",
      paragraphs: [
        <>
          Diplômé en Systèmes, Réseaux et Télécommunications de l'École
          Supérieure Polytechnique (ESP), Dakar, j'ai développé un intérêt
          particulier pour l'administration des infrastructures
          informatiques et la sécurité des systèmes.
        </>,
        <>
          Mes stages chez
          <span className="text-white"> ATECH-CYBERSECURITY </span>
          et <span className="text-white"> TGI </span>
          m'ont permis d'acquérir une expérience pratique dans différents
          environnements techniques, notamment la supervision de sécurité,
          la messagerie sécurisée, la téléphonie IP et l'analyse du trafic réseau.
        </>,
        <>
          Au fil de mes projets et de mes formations, j'ai également développé
          un intérêt pour le Cloud Computing, l'automatisation des infrastructures
          et le DevSecOps.
        </>,
        <>
          Aujourd'hui, je souhaite approfondir mes compétences et contribuer
          à la conception, au déploiement et à la sécurisation
          d'infrastructures informatiques fiables.
        </>,
      ],
      interestsTitle: "MES DOMAINES D'INTÉRÊT",
      interests: [
        "Administration Réseaux & Systèmes",
        "Cybersécurité & Sécurité réseau",
        "Cloud Computing & Infrastructure",
        "DevSecOps & Automatisation",
      ],
    },

    en: {
      label: "01 — ABOUT",
      title1: "From Network Infrastructure",
      title2: "to",
      title3: "Secure Systems.",
      paragraphs: [
        <>
          A graduate in Systems, Networks and Telecommunications from
          Ecole Supérieure Polytechnique (ESP), Dakar, Senegal, I have developed
          a strong interest in IT infrastructure, network administration
          and cybersecurity.
        </>,
        <>
          My internships at
          <span className="text-white"> ATECH-CYBERSECURITY </span>
          and <span className="text-white"> TGI </span>
          gave me hands-on experience in different technical environments,
          including security monitoring, secure email systems,
          IP telephony and network traffic analysis.
        </>,
        <>
          Through my academic projects and professional training,
          I have also developed a strong interest in cloud computing,
          infrastructure automation and DevSecOps.
        </>,
        <>
          I am now looking to further develop my technical skills and
          contribute to designing, deploying and securing reliable
          IT infrastructures.
        </>,
      ],
      interestsTitle: "AREAS OF INTEREST",
      interests: [
        "Network & Systems Administration",
        "Cybersecurity & Network Security",
        "Cloud Computing & Infrastructure",
        "DevSecOps & Automation",
      ],
    },
  }

  const t = content[language] || content.fr

  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#0B1120] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">

        <p className="mb-6 text-sm font-bold tracking-[0.3em] text-sky-400">
          {t.label}
        </p>

        <h2 className="max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
          {t.title1}
          <br />
          {t.title2} <span className="text-sky-400">{t.title3}</span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">

          <div className="space-y-6 text-base leading-8 text-slate-400">
            {t.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="h-fit overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">

            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <span className="text-xs font-semibold tracking-widest text-slate-400">
                {t.interestsTitle}
              </span>
              <span className="text-sm text-sky-400">2026 →</span>
            </div>

            {t.interests.map((interest, index) => (
              <div
                key={interest}
                className="flex items-center gap-5 border-b border-white/5 px-6 py-7 transition hover:bg-white/[0.03]"
              >
                <span className="text-sm font-bold text-sky-400">
                  0{index + 1}
                </span>

                <span className="text-sm font-medium text-slate-200 md:text-base">
                  {interest}
                </span>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
