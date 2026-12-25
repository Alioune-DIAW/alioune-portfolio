
import profilePhoto from "../assets/alioune-diaw.jpeg"

function Hero({ language }) {
  const content = {
    fr: {
      greeting: "Bonjour, je suis",
      title: "Administrateur Réseaux & Systèmes",
      specialty: "Cybersécurité",
      description:
        "Diplômé en Systèmes, Réseaux et Télécommunications de l'École Supérieure Polytechnique de Dakar, je m'intéresse à l'administration des infrastructures informatiques, à la sécurité des systèmes et à la gestion des réseaux. Mes expériences et projets pratiques m'ont permis de développer des compétences en Linux, Windows, réseaux et cybersécurité. Je poursuis également le développement de mes compétences en Cloud et DevSecOps.",
      projectsButton: "Voir mes projets ↗",
      contactButton: "Me contacter",
      imageAlt: "Alioune DIAW - Administrateur Réseaux et Cybersécurité",
    },
    en: {
      greeting: "Hello, I'm",
      title: "Network & Systems Administrator",
      specialty: "Cybersecurity",
      description:
        "A graduate in Systems, Networks and Telecommunications from Ecole Superieure Polytechnique (ESP), Dakar, Senegal, I am interested in IT infrastructure administration, systems security and network management. My professional experience and hands-on projects have helped me develop skills in Linux, Windows, networking and cybersecurity. I am also continuing to develop my skills in Cloud Computing and DevSecOps.",
      projectsButton: "Explore my projects ↗",
      contactButton: "Contact me",
      imageAlt: "Alioune DIAW - Network and Cybersecurity Administrator",
    },
  }

  const t = content[language] || content.fr

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B1120] px-6 pb-16 pt-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

        <div className="relative z-10">

          <p className="mb-6 flex items-center gap-3 text-sm font-bold tracking-[0.3em] text-sky-400 uppercase">
            <span className="h-px w-10 bg-sky-400" />
            {t.greeting}
          </p>

          <h1 className="text-6xl font-extrabold leading-[1.05] tracking-tight text-white md:text-8xl">
            Alioune
            <br />
            <span className="text-sky-400">DIAW</span>
          </h1>

          <h2 className="mt-8 max-w-2xl text-xl font-semibold leading-relaxed text-slate-300 md:text-2xl">
            {t.title}
            <span className="text-sky-400"> · </span>
            {t.specialty}
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            {t.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-xl bg-sky-500 px-7 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-sky-400"
            >
              {t.projectsButton}
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
            >
              {t.contactButton}
            </a>

          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {["Networking", "Linux", "Cybersecurity", "Cloud", "DevSecOps"].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>

        <div className="relative mx-auto flex h-[480px] w-full max-w-[440px] items-center justify-center">

          <div className="absolute h-[420px] w-[420px] rounded-full border border-sky-400/10" />

          <div className="absolute h-[350px] w-[350px] rounded-full border border-blue-400/10" />

          <div className="relative z-10 h-[400px] w-[300px] overflow-hidden rounded-[30px] border border-sky-400/30 bg-slate-900 shadow-2xl shadow-sky-500/20">

            <img
              src={profilePhoto}
              alt={t.imageAlt}
              className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1120]/80 to-transparent p-5" />

          </div>

          <span className="absolute left-0 top-16 rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-sm text-sky-300 shadow-lg">
            Linux
          </span>

          <span className="absolute right-0 top-28 rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-sm text-sky-300 shadow-lg">
            Cisco
          </span>

          <span className="absolute bottom-14 left-0 rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-sm text-sky-300 shadow-lg">
            Security
          </span>

          <span className="absolute bottom-12 right-0 rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-sm text-sky-300 shadow-lg">
            DevOps
          </span>

        </div>

      </div>
    </section>
  )
}

export default Hero
