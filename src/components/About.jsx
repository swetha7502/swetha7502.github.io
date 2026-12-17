import { useState, useEffect } from "react"

const lines = [
  { prefix: "const", name: " roles", value: ' = "Software Engineer"' },
  { prefix: "const", name: " focus", value: ' = ["AI", "Backend", "FullStack", "Systems", "DevOps"]' },
  { prefix: "const", name: " university", value: ' = "Penn State University"' },
  { prefix: "const", name: " status", value: ' = "Open to opportunities ✦"', highlight: true },
]

const heroLines = [
  "Swetha Sriram.",
  "systems that scale. bugs that don't.",
]

export default function About() {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState(0)

  // Hero typewriter state
  const [heroLineIndex, setHeroLineIndex] = useState(0)
  const [heroCharIndex, setHeroCharIndex] = useState(0)
  const [heroDisplayed, setHeroDisplayed] = useState([])
  const [heroDone, setHeroDone] = useState(false)

  // Terminal lines typewriter
  useEffect(() => {
    if (typed < lines.length) {
      const t = setTimeout(() => setTyped(typed + 1), 220)
      return () => clearTimeout(t)
    }
  }, [typed])

  // Hero typewriter — types each line char by char, then moves to next
  useEffect(() => {
    if (heroDone) return

    const currentLine = heroLines[heroLineIndex]

    if (heroCharIndex < currentLine.length) {
      const t = setTimeout(() => {
        setHeroDisplayed(prev => {
          const updated = [...prev]
          updated[heroLineIndex] = (updated[heroLineIndex] || "") + currentLine[heroCharIndex]
          return updated
        })
        setHeroCharIndex(heroCharIndex + 1)
      }, 55)
      return () => clearTimeout(t)
    } else {
      // Line finished — move to next after a short pause
      if (heroLineIndex < heroLines.length - 1) {
        const t = setTimeout(() => {
          setHeroLineIndex(heroLineIndex + 1)
          setHeroCharIndex(0)
        }, 320)
        return () => clearTimeout(t)
      } else {
        setHeroDone(true)
      }
    }
  }, [heroLineIndex, heroCharIndex, heroDone])

  return (
    <section id="about" className="min-h-screen pt-24 pb-16 md:py-16 px-4 md:px-6 flex flex-col items-center justify-center gap-6">

      {/* ── Hero typing text ── */}
      <div className="text-center font-mono space-y-1">
        {heroDisplayed.map((line, i) => (
          <p
            key={i}
            className={`leading-snug ${i === 0
                ? "text-2xl sm:text-3xl md:text-5xl font-bold text-white"
                : i === 1
                  ? "text-base sm:text-lg md:text-2xl text-cyan-400"
                  : "text-sm md:text-base text-white/40"
              }`}
          >
            {line}
          </p>
        ))}

      </div>

      {/* ── Card ── */}
      <div className="max-w-5xl w-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur overflow-hidden grid md:grid-cols-[340px_1fr]">

        {/* ── LEFT panel ── */}
        <div className="flex flex-col items-center justify-center gap-5 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10">
          <img
            src="logos/me_pt2.jpeg"
            className="w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-xl object-cover object-[center_20%] ring-2 ring-cyan-500/30"
          />

          <div className="text-center">
            <p className="font-bold text-base tracking-tight text-white">Swetha Sriram</p>
            <p className="text-xs text-white/30 font-mono mt-0.5">swetha7502</p>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="w-full text-xs font-mono px-4 py-2 border border-cyan-500/30 rounded-lg text-cyan-400 hover:bg-cyan-500/10 transition"
          >
            {open ? "$ close --contacts" : "$ show --contacts"}
          </button>

          <div className={`flex gap-5 transition-all duration-300 ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none h-0 overflow-hidden"}`}>
            <a href="https://github.com/swetha7502" target="_blank" className="hover:opacity-70 transition">
              <img src="logos/github.png" className="w-6 h-6 object-contain" />
            </a>
            <a href="https://linkedin.com/in/swetha-sriram-a75098233" target="_blank" className="hover:opacity-70 transition">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg" className="w-6 h-6" />
            </a>
            <a href="mailto:vsswetha@gmail.com" className="hover:opacity-70 transition">
              <img src="logos/gmail.webp" className="w-6 h-6 object-contain" />
            </a>
          </div>
        </div>

        {/* ── RIGHT panel: terminal ── */}
        <div className="flex flex-col font-mono text-xs sm:text-sm min-w-0">

          {/* title bar */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-white/[0.02]">
            <span className="w-3 h-3 rounded-full bg-red-500/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <span className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-3 text-xs text-white/25">~/swetha/about.js</span>
          </div>

          {/* code body */}
          <div className="p-4 sm:p-6 flex-1 space-y-2">
            {lines.slice(0, typed).map((l, i) => (
              <div key={i} className="flex flex-wrap gap-1.5 leading-relaxed break-words">
                <span className="text-purple-400">{l.prefix}</span>
                <span className="text-cyan-300">{l.name}</span>
                <span className="text-white/30">=</span>
                {l.highlight ? (
                  <span className="animate-pulse bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">
                    {l.value}
                  </span>
                ) : (
                  <span className="text-emerald-300 break-words">{l.value}</span>
                )}
                {i === typed - 1 && typed < lines.length && (
                  <span className="inline-block w-[2px] h-[1em] bg-cyan-400 animate-pulse ml-0.5 translate-y-[3px]" />
                )}
              </div>
            ))}
          </div>

          {/* about me footer */}
          <div className="px-4 sm:px-6 pb-6 pt-4 border-t border-white/10">
            <p className="text-xs text-white/25 mb-2 font-mono">// about me</p>
            <p className="text-sm text-white/60 font-sans leading-relaxed">
              I build reliable backend systems and full-stack products, from database design to CI/CD and production deploys. Lately I’ve been focused on making AI agents safe to ship.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}