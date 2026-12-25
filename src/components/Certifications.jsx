
const certifications = [
  {
    title: "CCNP Enterprise: Core Networking (v9)",
    organization: "NEODYNAMIX — Cisco Networking Academy",
    date: "20 décembre 2026",
    category: "Réseaux",
    type: "Formation réussie",
    image: "/Images/certificates/ccnp.png",
    file: "/certificates/CCNP_Enterprise-_Core_Networking_certificate_aliounediaw-esp-sn_e5d9ad5e-0bf4-4f54-a841-9e9cfa83d901.pdf",
    tags: ["CCNP Enterprise", "Core Networking", "Cisco"],
  },
  {
    title: "CCNA: Enterprise Networking, Security, and Automation",
    organization: "NEODYNAMIX — Cisco Networking Academy",
    date: "9 août 2026",
    category: "Réseaux",
    type: "Formation réussie",
    image: "/Images/certificates/ccna-enterprise.png",
    file: "/certificates/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_aliounediaw-esp-sn_a0f89f23-71fb-4d3a-8637-ae98f9871ac8.pdf",
    tags: ["CCNA", "Enterprise Networking", "Security"],
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    organization: "NEODYNAMIX — Cisco Networking Academy",
    date: "25 juin 2026",
    category: "Réseaux",
    type: "Formation réussie",
    image: "/Images/certificates/ccna-switching.png",
    file: "/certificates/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_aliounediaw-esp-sn_4638a186-5dd2-4303-9ee6-da1efb7accfb.pdf",
    tags: ["CCNA", "Switching", "Routing"],
  },
  {
    title: "CCNA : Présentation des réseaux",
    organization: "NEODYNAMIX — Cisco Networking Academy",
    date: "11 avril 2026",
    category: "Réseaux",
    type: "Formation réussie",
    image: "/Images/certificates/CCNA-_Introduction_to_Networks.png",
    file: "/certificates/CCNA-_Introduction_to_Networks.pdf",
    tags: ["CCNA", "Networking", "Fundamentals"],
  },
  {
    title: "HCIA-Datacom V1.0 (French)",
    organization: "Huawei Talent Online",
    date: "5 mai 2023",
    category: "Réseaux",
    type: "Certificat de formation",
    image: "/certificates/huawei-hcia-datacom.jpeg",
    file: "/certificates/huawei-hcia-datacom.jpeg",
    tags: ["Huawei", "Datacom", "Réseaux"],
  },
  {
    title: "Network Security",
    organization: "NEODYNAMIX — Cisco Networking Academy",
    date: "11 octobre 2026",
    category: "Cybersécurité",
    type: "Formation réussie",
    image: "/Images/certificates/network-security.png",
    file: "/certificates/network-security.pdf",
    tags: ["Network Security", "Cisco", "Sécurité"],
  },
  {
    title: "Junior Cybersecurity Analyst Career Path Exam",
    organization: "Cisco Networking Academy",
    date: "8 décembre 2025",
    category: "Cybersécurité",
    type: "Examen réussi",
    image: "/Images/certificates/junior-cybersecurity-analyst.png",
    file: "/certificates/junior-cybersecurity-analyst.pdf",
    tags: ["Cybersecurity", "Junior Analyst", "Cisco"],
  },
  {
    title: "Introduction à la cybersécurité",
    organization: "Cisco Networking Academy",
    date: "16 mai 2025",
    category: "Cybersécurité",
    type: "Formation réussie",
    image: "/Images/certificates/introduction-cybersecurity.png",
    file: "/certificates/introduction-cybersecurity.pdf",
    tags: ["Cybersecurity", "Fundamentals", "Cisco"],
  },
  {
    title: "Analyste Junior en Cybersécurité",
    organization: "Programme FORCE-N",
    date: "Date non communiquée",
    category: "Cybersécurité",
    type: "Attestation de réussite",
    image: "/Images/certificates/force-n-cybersecurity.png",
    file: "/certificates/force-n-cybersecurity.pdf",
    tags: ["Cybersécurité", "Analyse", "FORCE-N"],
  },
]

function Certifications({ language }) {
  const isFrench = language === "fr"

  const translations = {
    fr: {
      heading: "Mes",
      headingAccent: "certifications.",
      description: "Des formations spécialisées pour renforcer mes compétences en administration des réseaux, infrastructures et cybersécurité.",
      documents: "Documents",
      networks: "Réseaux",
      cybersecurity: "Cybersécurité",
      categoryNetwork: "Réseaux",
      categoryCyber: "Cybersécurité",
      training: "Formation réussie",
      trainingCertificate: "Certificat de formation",
      exam: "Examen réussi",
      achievement: "Attestation de réussite",
      unknownDate: "Date non communiquée",
      view: "Voir le certificat",
    },
    en: {
      heading: "My",
      headingAccent: "certifications.",
      description: "Specialized training programs to strengthen my skills in network administration, IT infrastructure and cybersecurity.",
      documents: "Documents",
      networks: "Networking",
      cybersecurity: "Cybersecurity",
      categoryNetwork: "Networking",
      categoryCyber: "Cybersecurity",
      training: "Training completed",
      trainingCertificate: "Training certificate",
      exam: "Exam passed",
      achievement: "Certificate of achievement",
      unknownDate: "Date not provided",
      view: "View certificate",
    },
  }

  const t = translations[isFrench ? "fr" : "en"]

  return (
    <section
      id="certifications"
      className="py-24 px-6 md:px-12 bg-[#080d1b] text-white"
    >
      <div className="max-w-6xl mx-auto">

        <div className="mb-14">
          <p className="text-cyan-400 text-sm font-bold tracking-[0.25em] uppercase mb-4">
            04 — Certifications
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {t.heading} <span className="text-violet-500">{t.headingAccent}</span>
          </h2>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
          <div className="rounded-xl border border-white/10 bg-[#111a2b] px-5 py-4">
            <p className="text-3xl font-bold text-cyan-400">09</p>
            <p className="text-sm text-gray-400">{t.documents}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111a2b] px-5 py-4">
            <p className="text-3xl font-bold text-cyan-400">05</p>
            <p className="text-sm text-gray-400">{t.networks}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111a2b] px-5 py-4 col-span-2 sm:col-span-1">
            <p className="text-3xl font-bold text-cyan-400">04</p>
            <p className="text-sm text-gray-400">{t.cybersecurity}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => {
            const category = cert.category === "Réseaux"
              ? t.categoryNetwork
              : t.categoryCyber

            const typeMap = {
              "Formation réussie": t.training,
              "Certificat de formation": t.trainingCertificate,
              "Examen réussi": t.exam,
              "Attestation de réussite": t.achievement,
            }

            const date = cert.date === "Date non communiquée"
              ? t.unknownDate
              : cert.date

            return (
              <article
                key={cert.title}
                className="group flex flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-[#1b2639] to-[#111827] p-5 hover:border-violet-500/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-center h-52 rounded-xl bg-[#080d1b] border border-white/5 overflow-hidden mb-5">
                  <img
                    src={cert.image}
                    alt={`${isFrench ? "Certificat" : "Certificate"} ${cert.title} - Alioune DIAW`}
                    className="w-full h-full object-contain p-3"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col flex-1">

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold tracking-widest uppercase text-violet-400">
                      {category}
                    </span>

                    <span className="text-xs text-gray-500 font-mono">
                      {String(index + 1).padStart(2, "0")} / 09
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold leading-snug mb-3 group-hover:text-violet-300 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-violet-300 text-sm font-medium mb-2">
                    {cert.organization}
                  </p>

                  <p className="text-gray-400 text-sm mb-4">
                    {typeMap[cert.type]} · {date}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-white/10 pt-4">
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      {t.view}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                </div>
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Certifications
