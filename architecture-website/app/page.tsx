
const projects = [
  {
    title: "Project 01",
    image: "/projects/portfolio/project-1.jpeg",
    category: "Architecture & Construction",
  },
  {
    title: "Project 02",
    image: "/projects/portfolio/project-2.jpeg",
    category: "Building Design",
  },
  {
    title: "Project 03",
    image: "/projects/portfolio/project-3.jpeg",
    category: "Construction",
  },
];


export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">

     
{/* NAVIGATION */}
<header className="absolute top-0 left-0 z-50 w-full border-b border-white/10">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

    <a href="#home" className="flex items-center gap-3">
      <img
        src="/images/nayon-logo.jpeg"
        alt="Nayon Projects Ltd logo"
        className="h-12 w-12 rounded-full bg-white object-contain"
      />
      <div>
        <h2 className="text-lg font-bold tracking-widest">
          NAYON PROJECTS
        </h2>
        <p className="text-[10px] tracking-[0.3em] text-[#c6a45c]">
          DESIGN. BUILD. DELIVER.
        </p>
      </div>
    </a>

    {/* DESKTOP NAVIGATION */}
    <nav className="hidden items-center gap-8 text-sm md:flex">
      <a href="#home" className="hover:text-[#c6a45c]">Home</a>
      <a href="#about" className="hover:text-[#c6a45c]">About</a>
      <a href="#services" className="hover:text-[#c6a45c]">Services</a>
      <a href="#projects" className="hover:text-[#c6a45c]">Projects</a>
      <a href="#contact" className="hover:text-[#c6a45c]">Contact</a>
    </nav>

    {/* MOBILE NAVIGATION */}
    <details className="relative md:hidden">
      <summary className="cursor-pointer list-none border border-[#c6a45c] px-4 py-3 text-sm text-[#c6a45c]">
        MENU ☰
      </summary>
      <nav className="absolute right-0 top-full mt-3 flex w-56 flex-col gap-5 border border-white/10 bg-[#101722] p-6 text-sm shadow-xl">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </details>

    <a
      href="#contact"
      className="hidden border border-[#c6a45c] px-5 py-3 text-xs tracking-widest text-[#c6a45c] transition hover:bg-[#c6a45c] hover:text-black sm:block"
    >
      LET&apos;S TALK
    </a>

  </div>
</header>


     
{/* HERO SECTION */}
<section
  id="home"
  className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080d16]"
>
  {/* FULL SCREEN BACKGROUND VIDEO */}
  <video
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    className="absolute inset-0 z-0 h-full w-full object-cover"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
    }}
  >
    <source
      src="/images/projects/nayon-hero.mp4"
      type="video/mp4"
    />
  </video>

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 z-[1] bg-black/60" />

  <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#080d16]/90 via-[#080d16]/40 to-transparent" />

  {/* HERO CONTENT */}
  <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28">
    <p className="mb-6 text-xs tracking-[0.18em] text-[#c6a45c] sm:text-sm sm:tracking-[0.4em]">
      ARCHITECTURE • CONSTRUCTION • INTERIOR DESIGN
    </p>

   
<h1 className="max-w-5xl text-4xl font-light leading-[1.15] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl">
  We shape spaces.
  <br className="hidden sm:block" />
  <span className="font-semibold text-[#c6a45c]">
    We build vision.
  </span>
</h1>


    <p className="mt-8 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
      From thoughtful architectural design to quality construction,
      we transform ideas into spaces built to inspire.
    </p>

    <div className="mt-10 flex flex-wrap gap-4">
      <a
        href="#projects"
        className="bg-[#c6a45c] px-8 py-4 text-sm font-semibold tracking-widest text-black transition hover:bg-white"
      >
        EXPLORE OUR WORK
      </a>

      <a
        href="#contact"
        className="border border-white/60 px-8 py-4 text-sm tracking-widest transition hover:border-[#c6a45chover:text-[#c6a45c]"
      >
        CONTACT US
      </a>
    </div>
  </div>

  <div className="absolute bottom-8 right-8 z-10 hidden text-xs tracking-[0.3em] text-white/70 md:block">
    JOS, PLATEAU STATE, NIGERIA
  </div>
</section>

      {/* INTRODUCTION */}
      <section id="about" className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-5 text-sm tracking-[0.35em] text-[#c6a45c]">
              WHO WE ARE
            </p>

            <h2 className="text-4xl font-light leading-tight md:text-6xl">
              Creating spaces
              <br />
              <span className="font-semibold">that matter.</span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-gray-300">
              Nayon Projects Ltd brings ideas to life through thoughtful
                architectural design, quality construction and professional
                project management. From initial consultation to project
                  supervision, we are committed to delivering spaces that
                    reflect our clients vision and meet the highest standards
                    of quality and excellence.

            </p>

            <p className="mt-6 text-sm tracking-widest text-[#c6a45c]">
              VISION • QUALITY • INTEGRITY • EXCELLENCE
            </p>
          </div>

        </div>
      </section>

     
{/* SERVICES */}
<section id="services" className="bg-[#101722] px-6 py-24 md:py-32">
  <div className="mx-auto max-w-7xl">

    <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="mb-5 text-sm tracking-[0.35em] text-[#c6a45c]">
          WHAT WE DO
        </p>

        <h2 className="text-4xl font-light md:text-6xl">
          Our expertise.
        </h2>
      </div>

      <p className="max-w-md leading-8 text-gray-400">
        We combine creative thinking, technical expertise and
        professional execution to transform ideas into lasting spaces.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-3">

      <div className="group border border-white/10 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#c6a45c] md:p-10">
        <div className="flex items-center justify-between">
          <span className="text-4xl font-light text-[#c6a45c]">01</span>
          <span className="text-2xl text-gray-500 transition group-hover:text-[#c6a45c]">↗</span>
        </div>

        <div className="mt-12 h-px w-12 bg-[#c6a45c] transition-all duration-500 group-hover:w-24" />

        <h3 className="mt-8 text-2xl font-semibold">Architecture</h3>

        <p className="mt-5 leading-8 text-gray-400">
          Creative architectural design that balances beauty,
          functionality and the unique vision of every client.
        </p>
      </div>

      <div className="group border border-white/10 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#c6a45c] md:p-10">
        <div className="flex items-center justify-between">
          <span className="text-4xl font-light text-[#c6a45c]">02</span>
          <span className="text-2xl text-gray-500 transition group-hover:text-[#c6a45c]">↗</span>
        </div>

        <div className="mt-12 h-px w-12 bg-[#c6a45c] transition-all duration-500 group-hover:w-24" />

        <h3 className="mt-8 text-2xl font-semibold">Construction</h3>

        <p className="mt-5 leading-8 text-gray-400">
          Quality-focused construction solutions built around
          careful planning, attention to detail and lasting value.
        </p>
      </div>

      <div className="group border border-white/10 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#c6a45c] md:p-10">
        <div className="flex items-center justify-between">
          <span className="text-4xl font-light text-[#c6a45c]">03</span>
          <span className="text-2xl text-gray-500 transition group-hover:text-[#c6a45c]">↗</span>
        </div>

        <div className="mt-12 h-px w-12 bg-[#c6a45c] transition-all duration-500 group-hover:w-24" />

        <h3 className="mt-8 text-2xl font-semibold">Project Services</h3>

        <p className="mt-5 leading-8 text-gray-400">
          Professional consultation and project supervision
          to support effective planning and project delivery.
        </p>
      </div>

    </div>
  </div>
</section>


    
{/* PROJECTS */}
<section id="projects" className="bg-[#080d16] px-6 py-24 md:py-32">
  <div className="mx-auto max-w-7xl">

    <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="mb-5 text-sm tracking-[0.35em] text-[#c6a45c]">
          SELECTED WORK
        </p>

        <h2 className="text-4xl font-light md:text-6xl">
          Our projects.
        </h2>
      </div>

      <p className="max-w-sm leading-8 text-gray-400">
        A showcase of spaces, ideas and construction work
        reflecting our commitment to thoughtful design and quality.
      </p>
    </div>

    <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">

      {projects.map((project, index) => (
        <div key={project.title} className="group">

          <div className="relative aspect-[4/5] overflow-hidden bg-[#182231]">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

            <div className="absolute bottom-5 left-5 border border-white/40 bg-black/30 px-4 py-2 text-xs tracking-[0.2em] text-white backdrop-blur-sm">
              PROJECT 0{index + 1}
            </div>
          </div>

          <div className="mt-6 flex items-start justify-between gap-4 border-b border-white/10 pb-5 transition duration-500 group-hover:border-[#c6a45c]">

            <div>
              <h3 className="text-xl font-semibold tracking-wide">
                {project.title}
              </h3>

              <p className="mt-3 text-sm tracking-wide text-gray-400">
                {project.category}
              </p>
            </div>

            <span className="text-2xl text-[#c6a45c] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>

          </div>
        </div>
      ))}

    </div>

    <div className="mt-20 border-t border-white/10 pt-8">
      <p className="text-xs tracking-[0.3em] text-gray-500">
        DESIGN • BUILD • DELIVER
      </p>
    </div>

  </div>
</section>

      
{/* CONTACT */}
<section id="contact" className="bg-[#101722] px-6 py-24 md:py-32">
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

      <div>
        <p className="mb-6 text-sm tracking-[0.35em] text-[#c6a45c]">
          LETS BUILD SOMETHING
        </p>

        <h2 className="max-w-2xl text-4xl font-light leading-tight md:text-6xl">
          Have a project in mind?
          <br />
          <span className="font-semibold text-[#c6a45c]">
            Lets talk.
          </span>
        </h2>

        <p className="mt-8 max-w-xl leading-8 text-gray-400">
          Whether you are planning a new project or looking
          for professional architectural and construction
          support, we would be glad to hear from you.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://wa.me/2347032023625"
            target="_blank"
            rel="noreferrer"
            className="bg-[#c6a45c] px-8 py-4 text-sm font-semibold tracking-widest text-black transition duration-300 hover:bg-white"
          >
            CHAT ON WHATSAPP ↗
          </a>

          <a
            href="tel:+2347032023625"
            className="border border-white/30 px-8 py-4 text-sm tracking-widest transition duration-300 hover:border-[#c6a45c] hover:text-[#c6a45c]"
          >
            CALL US
          </a>
        </div>
      </div>

      <div className="border border-white/10 p-8 md:p-12">

        <p className="mb-10 text-sm tracking-[0.3em] text-[#c6a45c]">
          CONTACT INFORMATION
        </p>

        <div className="border-b border-white/10 pb-8">
          <p className="text-xs tracking-[0.2em] text-gray-500">
            PHONE
          </p>

          <a
            href="tel:+2347032023625"
            className="mt-4 block text-xl transition hover:text-[#c6a45c]"
          >
            0703 202 3625
          </a>

          <a
            href="tel:+2348131108381"
            className="mt-3 block text-xl transition hover:text-[#c6a45c]"
          >
            0813 110 8381
          </a>
        </div>

        <div className="border-b border-white/10 py-8">
          <p className="text-xs tracking-[0.2em] text-gray-500">
            LOCATION
          </p>

          <p className="mt-4 text-xl">
            Jos, Plateau State, Nigeria
          </p>
        </div>

        <div className="pt-8">
          <p className="text-xs tracking-[0.2em] text-gray-500">
            OUR COMMITMENT
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-300">
            Vision. Quality. Integrity. Excellence.
          </p>
        </div>

      </div>

    </div>

  </div>
</section>


    
{/* FOOTER */}
<footer className="border-t border-white/10 bg-[#080d16] px-6 py-14">
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-3">

      {/* COMPANY BRAND */}
      <div>
        <div className="flex items-center gap-3">
          <img
            src="/images/nayon-logo.jpeg"
            alt="Nayon Projects Ltd logo"
            className="h-12 w-12 rounded-full bg-white object-contain"
          />

          <div>
            <h3 className="text-lg font-bold tracking-widest text-white">
              NAYON PROJECTS
            </h3>

            <p className="mt-1 text-[10px] tracking-[0.25em] text-[#c6a45c]">
              DESIGN. BUILD. DELIVER.
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
          Architecture, construction and project solutions
          shaped around vision, quality and excellence.
        </p>
      </div>

      {/* QUICK LINKS */}
      <div>
        <h4 className="mb-6 text-sm tracking-[0.25em] text-[#c6a45c]">
          QUICK LINKS
        </h4>

        <div className="flex flex-col gap-4 text-sm text-gray-400">
          <a href="#home" className="transition hover:text-[#c6a45c]">Home</a>
          <a href="#about" className="transition hover:text-[#c6a45c]">About Us</a>
          <a href="#services" className="transition hover:text-[#c6a45c]">Our Services</a>
          <a href="#projects" className="transition hover:text-[#c6a45c]">Our Projects</a>
          <a href="#contact" className="transition hover:text-[#c6a45c]">Contact</a>
        </div>
      </div>

      {/* CONTACT DETAILS */}
      <div>
        <h4 className="mb-6 text-sm tracking-[0.25em] text-[#c6a45c]">
          GET IN TOUCH
        </h4>

        <div className="flex flex-col gap-4 text-sm text-gray-400">
          <a href="tel:+2347032023625" className="transition hover:text-[#c6a45c]">
            0703 202 3625
          </a>

          <a href="tel:+2348131108381" className="transition hover:text-[#c6a45c]">
            0813 110 8381
          </a>

          <a
            href="https://wa.me/2347032023625"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#c6a45c]"
          >
            WhatsApp Us ↗
          </a>

          <p>Jos, Plateau State, Nigeria</p>
        </div>
      </div>

    </div>

    {/* FOOTER */}
    
      
    {/* COPYRIGHT */}
    <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-gray-500 md:flex-row md:items-center">
      <p>© 2026 Nayon Projects Ltd. All rights reserved.</p>

      <p className="tracking-[0.3em] text-[#c6a45c]">
        DESIGN. BUILD. DELIVER.
      </p>
    </div>

  </div>
</footer>

</main>
);
}
