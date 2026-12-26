import arrow from '../assets/arrow-up-right.svg'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Praxis', href: 'https://praxis.blobosle.com/' },
  { label: 'Resume', href: '/pages/Benjamin-Lertpunyaroj-Resume.pdf', mobile: true },
]

export default function Navbar() {
  return (
    <header className="flex h-30 items-center justify-between bg-white text-lg/normal">
      <a
        href="/"
        aria-label="Benjamin Lobos Lertpunyaroj – Home"
        className="group flex items-center overflow-hidden pl-7 select-none sm:pl-20"
      >
        <span className="mr-1.5">©</span>
        <span className="whitespace-nowrap transition-transform duration-500 group-engaged:-translate-x-[calc(100%+10rem)] motion-reduce:transition-none">
          coded&nbsp;by
        </span>
        <span className="whitespace-nowrap px-1 transition-transform duration-500 group-engaged:-translate-x-19 motion-reduce:transition-none">
          Benjamin
          <span className="hidden transition-[clip-path] duration-500 sm:inline-block motion-reduce:transition-none
                           [clip-path:inset(0_100%_0_0)] group-engaged:[clip-path:inset(0)]">
            &nbsp;Lobos&nbsp;Lertpunyaroj
          </span>
        </span>
      </a>

      <nav className="flex justify-center gap-6 pr-7 font-interregular md:pr-20 lg:pr-50">
        {links.map(({ label, href, mobile }) => (
          <a
            key={label}
            href={href}
            className={`select-none other-engaged:opacity-35 motion-safe:transition-opacity motion-safe:duration-250
              ${mobile ? '' : 'hidden md:block'}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="group hidden items-center pr-20 font-interregular lg:inline-flex">
        Contact
        <img src={arrow} alt="" className="size-5 transition-transform duration-300 motion-safe:group-engaged:translate-x-1 motion-safe:group-engaged:-translate-y-1" />
      </a>
    </header>
  )
}
