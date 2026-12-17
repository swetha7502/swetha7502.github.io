import { useState } from "react"
import { Link } from "react-scroll"
import { HiMenu, HiX } from "react-icons/hi"

const links = [
  { to: "about", label: "About" },
  { to: "techstack", label: "Skills" },
  { to: "timeline", label: "Experience" },
  { to: "projects", label: "Projects" },
  { to: "hackathons", label: "Hackathons" },
  { to: "certifications", label: "Certifications" },
  { to: "contact", label: "Contact" },
]

export default function Navbar(){
  const [menuOpen, setMenuOpen] = useState(false)

  return(

    <nav className="fixed w-full bg-black/30 backdrop-blur-lg z-50">

  <div className="flex items-center p-3 md:p-4 text-white">

            <a
href="./swetha_resume_v6.pdf"
download
className="px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-lg hover:bg-white/20 transition"
>

Download CV

</a>

    {/* desktop links */}
    <div className="hidden lg:flex gap-8 ml-auto">
          {links.map((l) => (
            <Link key={l.to} to={l.to} smooth={true} duration={500} className="cursor-pointer text-white hover:text-gray-300">{l.label}</Link>
          ))}
        </div>

    {/* mobile / tablet toggle */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label="Toggle menu"
      className="lg:hidden ml-auto text-white text-2xl"
      style={{ background: "transparent", padding: "0.25rem", border: "none" }}
    >
      {menuOpen ? <HiX /> : <HiMenu />}
    </button>

      </div>

    {/* mobile / tablet menu */}
    {menuOpen && (
      <div className="lg:hidden flex flex-col items-center gap-4 pb-6 pt-2 border-t border-white/10">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            smooth={true}
            duration={500}
            onClick={() => setMenuOpen(false)}
            className="cursor-pointer text-white hover:text-gray-300 text-lg"
          >
            {l.label}
          </Link>
        ))}
      </div>
    )}

    </nav>

  )
}