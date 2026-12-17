const timeline = [
    {
        year: "Jul 2026 - Present",
        title: "AI Solutions Intern - Sustainability Platform",
        place: "Pennsylvania State University",
        logo: "/logos/psu.png"
    },
    {
        year: "Jan 2026 - May 2026",
        title: "Research Assistant",
        place: "Pennsylvania State University",
        logo: "/logos/psu.png"
    },
    
    {
        year: "Aug 2025 - Present",
        title: "M.S Computer Science",
        place: "Pennsylvania State University",
        logo: "/logos/psu.png"
    },
    {
        year: "Aug 2024 - Aug 2025",
        title: "Associate Applications Developer",
        place: "Oracle",
        logo: "/logos/oracle.png"
    },
    {
        year: "Jan 2024 - Jul 2024",
        title: "Project Intern",
        place: "Oracle",
        logo: "/logos/oracle.png"
    },
    {
        year: "Jun 2023 - Aug 2023",
        title: "Summer Intern",
        place: "Citi",
        logo: "/logos/citi.jpg"
    },
    {
        year: "Nov 2020 - May 2024",
        title: "B.Eng Computer Science",
        place: "Anna University",
        logo: "/logos/annauni.png"
    },
    {
        year: "Nov 2020 - May 2024",
        title: "B.S Data Science & Programming(Hybrid)",
        place: "IIT Madras",
        logo: "/logos/iitm.svg"
    }
]


export default function Timeline() {

    return (

        <section id ="timeline" className="py-20 md:py-28 px-4 md:px-0">

            <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 md:mb-24">
                Experience
            </h2>

            <div className="relative max-w-5xl mx-auto">

                {/* vertical line */}

                <div className="absolute left-3 md:left-1/2 -translate-x-1/2 w-1 bg-gray-400 h-full"></div>

                {timeline.map((item, i) => {

                    const left = i % 2 === 0

                    return (

                        <div key={i} className="relative flex items-center mb-12 md:mb-24">

                            {/* glowing node */}

                            <div className="absolute left-3 md:left-1/2 -translate-x-1/2">

                                <div className="w-4 h-4 md:w-6 md:h-6 bg-blue-400 rounded-full shadow-[0_0_12px_#f472b6]"></div>

                            </div>

                            {/* LEFT SIDE */}

                            {left && (

                                <div className="w-full md:w-1/2 flex flex-row-reverse md:flex-row justify-end items-center gap-3 md:gap-6 pl-8 md:pl-0 md:pr-12">

                                    <div className="text-left md:text-right min-w-0">

                                        <p className="text-orange-500 font-bold text-sm md:text-base">
                                            {item.year}
                                        </p>

                                        <h3 className="font-bold text-base md:text-lg">
                                            {item.place}
                                        </h3>

                                        <p className="text-gray-400">
                                            {item.title}
                                        </p>

                                    </div>

                                    <img
                                        src={item.logo}
                                        className="w-14 h-14 md:w-20 md:h-20 lg:w-35 lg:h-40 object-contain flex-shrink-0"
                                    />

                                    <div className="w-4 md:w-16 h-[2px] bg-gray-400 flex-shrink-0"></div>

                                </div>

                            )}

                            {/* RIGHT SIDE */}

                            {!left && (

                                <div className="w-full md:w-1/2 ml-auto flex items-center gap-3 md:gap-6 pl-8 md:pl-12">

                                    <div className="w-4 md:w-16 h-[2px] bg-gray-400 flex-shrink-0"></div>

                                    <img
                                        src={item.logo}
                                        className="w-14 h-14 md:w-20 md:h-20 lg:w-35 lg:h-40 object-contain flex-shrink-0"
                                    />

                                    <div className="min-w-0">

                                        <p className="text-orange-500 font-bold text-sm md:text-base">
                                            {item.year}
                                        </p>

                                        <h3 className="font-bold text-base md:text-lg">
                                            {item.place}
                                        </h3>

                                        <p className="text-gray-400">
                                            {item.title}
                                        </p>

                                    </div>

                                </div>

                            )}

                        </div>

                    )

                })}

            </div>

        </section>

    )
}