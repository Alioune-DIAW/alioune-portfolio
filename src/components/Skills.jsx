
const skillGroups = {
  fr: [
    {
      number: "01",
      icon: "network",
      image: "/Images/cisco.jpeg",
      title: "Réseaux & Télécommunications",
      description: "Configuration, administration et dépannage des infrastructures réseau.",
      skills: ["TCP/IP", "VLAN", "Routage", "DHCP", "DNS", "ACL", "Cisco", "Wireshark"],
    },
    {
      number: "02",
      icon: "server",
      image: "/Images/systeme-admin.jpeg",
      title: "Administration Systèmes",
      description: "Administration des environnements Linux et Windows et gestion des services.",
      skills: ["Linux", "Ubuntu", "Windows Server", "Active Directory", "Bash", "GLPI"],
    },
    {
      number: "03",
      icon: "shield",
      image: "/Images/wazuh.jpeg",
      title: "Cybersécurité",
      description: "Supervision, analyse des événements et sécurisation des infrastructures.",
      skills: ["Wazuh", "SIEM", "Firewall", "Analyse d'alertes", "Sécurité réseau"],
    },
    {
      number: "04",
      icon: "cloud",
      image: "/Images/gitlab.png",
      title: "Cloud & DevSecOps",
      description: "Conteneurisation, gestion du code et automatisation des infrastructures.",
      skills: ["Docker", "Git", "GitLab", "AWS", "Terraform", "CI/CD"],
    },
    {
      number: "05",
      icon: "phone",
      image: "/Images/mail-server.png",
      title: "Téléphonie IP & Services",
      description: "Déploiement et configuration de services de communication et de messagerie.",
      skills: ["Asterisk", "VoIP", "SIP", "Postfix", "Dovecot", "MySQL"],
    },
    {
      number: "06",
      icon: "workflow",
      image: "/Images/virtualisation.png",
      title: "Virtualisation & Laboratoires",
      description: "Mise en place d'environnements de test et expérimentation réseau.",
      skills: ["VMware", "GNS3", "Packet Tracer", "Mininet", "VirtualBox"],
    },
  ],

  en: [
    {
      number: "01",
      icon: "network",
      image: "/Images/cisco.jpeg",
      title: "Networking & Telecommunications",
      description: "Configuration, administration and troubleshooting of network infrastructures.",
      skills: ["TCP/IP", "VLAN", "Routing", "DHCP", "DNS", "ACL", "Cisco", "Wireshark"],
    },
    {
      number: "02",
      icon: "server",
      image: "/Images/systeme-admin.jpeg",
      title: "Systems Administration",
      description: "Administration of Linux and Windows environments and management of IT services.",
      skills: ["Linux", "Ubuntu", "Windows Server", "Active Directory", "Bash", "GLPI"],
    },
    {
      number: "03",
      icon: "shield",
      image: "/Images/wazuh.jpeg",
      title: "Cybersecurity",
      description: "Security monitoring, event analysis and infrastructure protection.",
      skills: ["Wazuh", "SIEM", "Firewall", "Alert Analysis", "Network Security"],
    },
    {
      number: "04",
      icon: "cloud",
      image: "/Images/gitlab.png",
      title: "Cloud & DevSecOps",
      description: "Containerization, source code management and infrastructure automation.",
      skills: ["Docker", "Git", "GitLab", "AWS", "Terraform", "CI/CD"],
    },
    {
      number: "05",
      icon: "phone",
      image: "/Images/mail-server.png",
      title: "IP Telephony & Services",
      description: "Deployment and configuration of communication and email services.",
      skills: ["Asterisk", "VoIP", "SIP", "Postfix", "Dovecot", "MySQL"],
    },
    {
      number: "06",
      icon: "workflow",
      image: "/Images/virtualisation.png",
      title: "Virtualization & Labs",
      description: "Building testing environments and conducting network experiments.",
      skills: ["VMware", "GNS3", "Packet Tracer", "Mininet", "VirtualBox"],
    },
  ],
}

const icons = {
  network: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="5" rx="1" />
      <rect x="2" y="17" width="6" height="5" rx="1" />
      <rect x="16" y="17" width="6" height="5" rx="1" />
      <path d="M12 7v5M5 17v-3h14v3M19 17v-3" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="8" rx="2" />
      <rect x="3" y="13" width="18" height="8" rx="2" />
      <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 16.2A4.5 4.5 0 0 0 18 7.5 6 6 0 0 0 6.5 9 4.5 4.5 0 0 0 7 18h11" />
      <path d="m12 12-3 3 3 3m0-6 3 3-3 3" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M11 18h2" />
    </svg>
  ),
  workflow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <path d="M10 6h4a3 3 0 0 1 3 3v5M14 17h-4a3 3 0 0 1-3-3v-4" />
    </svg>
  ),
}

function Skills({ language }) {
  const isFrench = language === "fr"
  const groups = skillGroups[isFrench ? "fr" : "en"]

  return (
    <section
      id="skills"
      className="border-t border-white/10 bg-[#080B14] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">

        <p className="mb-4 font-mono text-xs font-semibold tracking-wider text-cyan-400">
          {isFrench ? "// 02. compétences" : "// 02. skills"}
        </p>

        <h2 className="text-4xl font-bold tracking-tight text-slate-100 md:text-5xl">
          {isFrench ? "Mon expertise technique" : "My Technical Expertise"}
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
          {isFrench
            ? "Une boîte à outils construite au fil de mes formations, expériences professionnelles et projets pratiques."
            : "A technical skill set developed through my education, professional experience and hands-on projects."}
        </p>

        <div className="mt-5 h-px w-20 bg-gradient-to-r from-cyan-400 to-transparent" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {groups.map((group) => (
            <article
              key={group.number}
              className="group overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1120] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#111A2B] hover:shadow-xl hover:shadow-cyan-950/20"
            >

              {/* Project image */}
              <div className="relative h-44 overflow-hidden bg-[#080B14]">
                <img
                  src={group.image}
                  alt={
                    isFrench
                      ? `Illustration de ${group.title}`
                      : `${group.title} illustration`
                  }
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1120] via-transparent to-black/10" />

                <span className="absolute right-5 top-4 font-mono text-xs text-white/70">
                  {group.number}
                </span>
              </div>

              {/* Card content */}
              <div className="p-6">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 transition group-hover:border-cyan-400/50 group-hover:bg-cyan-400/15">
                  <div className="h-6 w-6">
                    {icons[group.icon]}
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-100">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800 bg-[#080B14] px-2.5 py-1.5 text-xs text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills
