import { paths } from '../paths'

const links = [
  { label: '→ LinkedIn', href: paths.linkedin },
  { label: '→ Github', href: 'https://github.com/Blobosle' },
  { label: '→ Email', href: 'mailto:contact@blobosle.com' },
]

function scatterLetters(link: HTMLAnchorElement) {
  for (const letter of link.querySelectorAll('span')) {
    letter.style.setProperty('--x', `${Math.random() * 120 - 60}px`)
    letter.style.setProperty('--y', `${Math.random() * 100 - 50}px`)
    letter.style.setProperty('--rotation', `${Math.random() * 360 - 180}deg`)
  }
}

export default function Contact() {
  return (
    <footer id="contact" className="flex h-contact flex-col items-center justify-center overflow-hidden bg-black">
      {links.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          onMouseEnter={(event) => scatterLetters(event.currentTarget)}
          className="text-center font-interregular text-6xl/normal text-white md:text-display other-engaged:opacity-40
                     motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:scale-105 motion-safe:hover:tracking-wider"
        >
          {[...label].map((char, index) => (
            <span key={index} className="contact-letter inline-block whitespace-pre">{char}</span>
          ))}
        </a>
      ))}
    </footer>
  )
}
