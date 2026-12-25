
import { useRef, useState } from "react"
import emailjs from "@emailjs/browser"

function Contact({ language }) {
  const formRef = useRef(null)
  const [status, setStatus] = useState("idle")

  const isEnglish = language === "en"

  const t = {
    fr: {
      label: "// 05 . contact",
      title: "Travaillons ensemble",
      subtitle: "Un projet en tête ? J'aimerais en discuter.",
      description:
        "Je suis ouvert aux opportunités professionnelles, aux stages et aux projets de collaboration. Écrivez-moi, je vous répondrai rapidement.",
      name: "Nom complet",
      email: "Adresse e-mail",
      subject: "Sujet",
      message: "Message",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "vous@exemple.com",
      subjectPlaceholder: "Que construisez-vous ?",
      messagePlaceholder: "Parlez-moi de votre projet...",
      button: "Envoyer le message",
      sending: "Envoi en cours...",
      success: "Votre message a bien été envoyé. Merci !",
      error: "Échec de l'envoi. Veuillez réessayer.",
    },
    en: {
      label: "// 05 . contact",
      title: "Let's work together",
      subtitle: "Have a project in mind? I'd love to discuss it.",
      description:
        "I'm open to professional opportunities, internships and collaborative projects. Feel free to reach out. I'll get back to you as soon as possible.",
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      subjectPlaceholder: "What are you building?",
      messagePlaceholder: "Tell me about your project...",
      button: "Send message",
      sending: "Sending...",
      success: "Your message has been sent successfully. Thank you!",
      error: "Message could not be sent. Please try again.",
    },
  }

  const content = isEnglish ? t.en : t.fr

  const links = [
    {
      label: "GitHub",
      icon: "GH",
      href: "https://github.com/Alioune-DIAW",
    },
    {
      label: "LinkedIn",
      icon: "in",
      href: "https://linkedin.com/in/alioune-diaw-a934a2327/",
    },
    {
      label: "WhatsApp",
      icon: "WA",
      href: "https://wa.me/221786313850",
    },
    {
      label: "Email",
      icon: "@",
      href: "mailto:aliounediaw@esp.sn",
    },
  ]

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus("sending")

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setStatus("success")
      formRef.current.reset()
    } catch (error) {
      console.error("EmailJS error:", error)
      setStatus("error")
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-[#05070d] border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-28">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-cyan-400 text-xs font-mono mb-4">
            {content.label}
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {content.title}
          </h2>

          <p className="text-gray-400 mt-4 text-base md:text-lg">
            {content.subtitle}
          </p>

          <div className="w-16 h-px bg-cyan-400/60 mt-5" />
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-12">
          {/* Left column */}
          <div className="flex flex-col justify-center">
            <p className="text-gray-400 leading-relaxed max-w-md mb-6">
              {content.description}
            </p>

            <div className="grid gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={link.label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={link.label}
                  className="group flex items-center justify-between p-4 rounded-xl bg-[#0b1020] border border-white/5 hover:border-cyan-400/40 hover:bg-[#101a2b] transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 flex items-center justify-center rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-semibold">
                      {link.icon}
                    </span>

                    <span className="text-gray-300 font-medium">
                      {link.label}
                    </span>
                  </div>

                  <span className="text-gray-500 text-2xl group-hover:text-cyan-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right column: EmailJS form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="user_name"
                className="block text-gray-400 text-xs font-mono mb-2"
              >
                {content.name}
              </label>

              <input
                id="user_name"
                name="user_name"
                type="text"
                required
                maxLength={100}
                placeholder={content.namePlaceholder}
                className="w-full bg-[#0b1020] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="user_email"
                className="block text-gray-400 text-xs font-mono mb-2"
              >
                {content.email}
              </label>

              <input
                id="user_email"
                name="user_email"
                type="email"
                required
                maxLength={150}
                placeholder={content.emailPlaceholder}
                className="w-full bg-[#0b1020] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-gray-400 text-xs font-mono mb-2"
              >
                {content.subject}
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                placeholder={content.subjectPlaceholder}
                className="w-full bg-[#0b1020] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-gray-400 text-xs font-mono mb-2"
              >
                {content.message}
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                required
                maxLength={3000}
                placeholder={content.messagePlaceholder}
                className="w-full bg-[#0b1020] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-[#07111f] font-bold text-sm hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {status === "sending" ? content.sending : content.button} →
            </button>

            {status === "success" && (
              <p role="status" className="text-green-400 text-sm">
                {content.success}
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="text-red-400 text-sm">
                {content.error}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 px-6 text-center">
        <p className="text-gray-500 text-xs font-mono">
          © {new Date().getFullYear()} Alioune DIAW · Dakar, Sénégal
        </p>
      </footer>
    </section>
  )
}

export default Contact
