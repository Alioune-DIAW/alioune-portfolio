
import { useState } from "react"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Certifications from "./components/Certifications"
import Parcours from "./components/Parcours"
import Contact from "./components/Contact"

function App() {
  const [language, setLanguage] = useState("fr")

  return (
    <>
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      <main>
        <Hero language={language} />
        <About language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Certifications language={language} />
        <Parcours language={language} />
        <Contact language={language} />
      </main>
    </>
  )
}

export default App
