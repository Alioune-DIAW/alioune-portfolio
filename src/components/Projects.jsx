
const projects = {
  fr: [
    {
      number: "01 / 06",
      category: "CYBERSÉCURITÉ",
      title: "Supervision de sécurité avec Wazuh",
      description:
        "Mise en place d'une plateforme de supervision pour centraliser les événements, surveiller les systèmes et analyser les alertes de sécurité.",
      status: "Laboratoire à reconstruire",
      image: "/Images/wazuh.jpeg",
      technologies: ["Wazuh", "SIEM", "Linux", "XDR"],
      github: "",
      document: "",
    },
    {
      number: "02 / 06",
      category: "RÉSEAUX & TÉLÉCOMMUNICATIONS",
      title: "Infrastructure de téléphonie IP",
      description:
        "Configuration d'un serveur Asterisk, intégration d'une base MySQL et mise en service de téléphones IP dans un environnement VoIP.",
      status: "Projet de stage",
      image: "",
      technologies: ["Asterisk", "MySQL", "SIP", "Wireshark"],
      github: "",
      document: "",
    },
    {
      number: "04 / 06",
      category: "RÉSEAUX PROGRAMMABLES",
      title: "Architecture SDN avec Mininet et Ryu",
      description:
        "Expérimentation d'un réseau programmable avec OpenFlow, développement de contrôleurs et mise en place de règles de filtrage du trafic.",
      status: "Travaux pratiques",
      image: "/Images/Projet/mininet.png",
      technologies: ["Mininet", "Ryu", "OpenFlow", "Python"],
      github: "",
      document: "/Images/Projet/TP2_SDN_Alioune_DIAW.pdf",
    },
    {
      number: "05 / 06",
      category: "ADMINISTRATION SYSTÈMES",
      title: "Messagerie électronique sécurisée",
      description:
        "Installation et configuration d'un service de messagerie avec Postfix et Dovecot, complété par une interface web Roundcube.",
      status: "Projet de stage",
      image: "/Images/Projet/mail-server.png",
      technologies: ["Postfix", "Dovecot", "Roundcube", "Linux"],
      github: "",
      document: "",
    },
    {
      number: "06 / 06",
      category: "CLOUD & DEVSECOPS",
      title: "Environnement DevSecOps",
      description:
        "Construction d'un environnement de développement autour de Git, Docker et GitLab, avec une progression vers l'automatisation CI/CD.",
      status: "En cours",
      image: "/Images/gitlab.png",
      technologies: ["Git", "GitLab", "Docker", "CI/CD"],
      github: "https://github.com/Alioune-DIAW",
      document: "",
    },
  ],

  en: [
    {
      number: "01 / 06",
      category: "CYBERSECURITY",
      title: "Security Monitoring with Wazuh",
      description:
        "Deployment of a security monitoring platform to centralize events, monitor systems and analyze security alerts.",
      status: "Lab to be rebuilt",
      image: "/Images/wazuh.jpeg",
      technologies: ["Wazuh", "SIEM", "Linux", "XDR"],
      github: "",
      document: "",
    },
    {
      number: "02 / 06",
      category: "NETWORKING & TELECOMMUNICATIONS",
      title: "IP Telephony Infrastructure",
      description:
        "Configuration of an Asterisk server, integration of a MySQL database and deployment of IP phones in a VoIP environment.",
      status: "Internship project",
      image: "",
      technologies: ["Asterisk", "MySQL", "SIP", "Wireshark"],
      github: "",
      document: "",
    },
    {
      number: "04 / 06",
      category: "SOFTWARE-DEFINED NETWORKING",
      title: "SDN Architecture with Mininet and Ryu",
      description:
        "Experimentation with a programmable network using OpenFlow, controller development and traffic filtering rule implementation.",
      status: "Practical lab",
      image: "/Images/Projet/mininet.png",
      technologies: ["Mininet", "Ryu", "OpenFlow", "Python"],
      github: "",
      document: "/Images/Projet/TP2_SDN_Alioune_DIAW.pdf",
    },
    {
      number: "05 / 06",
      category: "SYSTEMS ADMINISTRATION",
      title: "Secure Email Infrastructure",
      description:
        "Installation and configuration of an email service using Postfix and Dovecot, complemented by the Roundcube web interface.",
      status: "Internship project",
      image: "/Images/Projet/mail-server.png",
      technologies: ["Postfix", "Dovecot", "Roundcube", "Linux"],
      github: "",
      document: "",
    },
    {
      number: "06 / 06",
      category: "CLOUD & DEVSECOPS",
      title: "DevSecOps Environment",
      description:
        "Building a development environment using Git, Docker and GitLab, with ongoing work towards CI/CD automation.",
      status: "In progress",
      image: "/Images/gitlab.png",
      technologies: ["Git", "GitLab", "Docker", "CI/CD"],
      github: "https://github.com/Alioune-DIAW",
      document: "",
    },
  ],
}

const technologyColors = {
  Wazuh: "text-cyan-300 border-cyan-400/25 bg-cyan-400/5",
  SIEM: "text-violet-300 border-violet-400/25 bg-violet-400/5",
  Linux: "text-emerald-300 border-emerald-400/25 bg-emerald-400/5",
  XDR: "text-blue-300 border-blue-400/25 bg-blue-400/5",
  Asterisk: "text-orange-300 border-orange-400/25 bg-orange-400/5",
  MySQL: "text-blue-300 border-blue-400/25 bg-blue-400/5",
  SIP: "text-violet-300 border-violet-400/25 bg-violet-400/5",
  Wireshark: "text-cyan-300 border-cyan-400/25 bg-cyan-400/5",
  Python: "text-yellow-300 border-yellow-400/25 bg-yellow-400/5",
  Mininet: "text-cyan-300 border-cyan-400/25 bg-cyan-400/5",
  Ryu: "text-violet-300 border-violet-400/25 bg-violet-400/5",
  OpenFlow: "text-blue-300 border-blue-400/25 bg-blue-400/5",
  Postfix: "text-orange-300 border-orange-400/25 bg-orange-400/5",
  Dovecot: "text-cyan-300 border-cyan-400/25 bg-cyan-400/5",
  Roundcube: "text-blue-300 border-blue-400/25 bg-blue-400/5",
  Git: "text-orange-300 border-orange-400/25 bg-orange-400/5",
  GitLab: "text-orange-300 border-orange-400/25 bg-orange-400/5",
  Docker: "text-cyan-300 border-cyan-400/25 bg-cyan-400/5",
  "CI/CD": "text-violet-300 border-violet-400/25 bg-violet-400/5",
}

function Projects({ language }) {
  const isFrench = language === "fr"
  const projectList = projects[isFrench ? "fr" : "en"]

  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-[#080B14] px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <p className="mb-4 font-mono text-xs font-semibold tracking-widest text-cyan-400">
          {isFrench ? "// 03. PROJETS" : "// 03. PROJECTS"}
        </p>

        <h2 className="text-4xl font-bold tracking-tight text-slate-100 md:text-5xl">
          {isFrench ? "Projets" : "Projects"}
        </h2>

        <p className="mt-3 max-w-xl text-base text-slate-400">
          {isFrench
            ? "Une sélection de mes réalisations techniques."
            : "A selection of my technical projects and practical work."}
        </p>

        <div className="mt-5 h-px w-24 bg-gradient-to-r from-cyan-400 to-transparent" />

        <div className="mt-14 grid gap-7 md:grid-cols-2">

          {projectList.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1120] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-950/20"
            >

              <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#10243B] via-[#11182D] to-[#090D18]">

                {project.image && (
                  <img
                    src={project.image}
                    alt={`${isFrench ? "Aperçu du projet" : "Project preview"} ${project.title}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none"
                    }}
                  />
                )}

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-sm tracking-widest text-cyan-300/50">
                    {isFrench ? "APERÇU DU PROJET" : "PROJECT PREVIEW"}
                  </span>
                </div>

                <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-[#080B14]/90 px-3 py-2 font-mono text-xs text-white backdrop-blur">
                  {project.number}
                </div>

                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1120] to-transparent" />

              </div>

              <div className="p-7 md:p-8">

                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-500">
                    {project.category}
                  </p>

                  <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                </div>

                <h3 className="mt-4 text-2xl font-bold text-slate-100">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-3 py-2 font-mono text-xs ${
                        technologyColors[tech] ||
                        "border-slate-700 bg-slate-800/30 text-slate-300"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-800 pt-5">

                  <span className="text-xs text-slate-500">
                    {project.status}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">

                    {project.document && (
                      <a
                        href={project.document}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-cyan-400/30 px-4 py-2.5 font-mono text-xs text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/10"
                      >
                        {isFrench ? "Voir le rapport ↗" : "View report ↗"}
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-700 px-4 py-2.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                      >
                        GitHub ↗
                      </a>
                    )}

                    {!project.document && !project.github && (
                      <span className="rounded-lg border border-slate-800 px-4 py-2.5 font-mono text-xs text-slate-600">
                        {isFrench
                          ? "Documentation à venir"
                          : "Documentation coming soon"}
                      </span>
                    )}

                  </div>
                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
