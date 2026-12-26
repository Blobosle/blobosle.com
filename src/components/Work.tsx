import arrow from '../assets/arrow-up-right.svg'
import GitHubCommitGraph from './GitCommits'
import { githubPreview, projects } from './projects/catalog'
import { useProjectPreview } from './projects/useProjectPreview'

const icons = {
  github: '/icons/github.svg',
  link: '/icons/link.svg',
  amazon: '/icons/amazon.svg',
}

interface WorkProps {
  setDisableCursorTrail: (disabled: boolean) => void
}

export default function Work({ setDisableCursorTrail }: WorkProps) {
  const { previewHandlers, floatingPreview } = useProjectPreview()

  return (
    <section id="work" className="relative min-h-work bg-white text-black">
      <div className="inline-flex pt-7" {...previewHandlers(githubPreview)}>
        <a
          href="https://github.com/Blobosle"
          className="group inline-flex items-center"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="pl-13 font-intersemibold text-3xl/none">Github</span>
          <img
            src={arrow}
            alt=""
            className="size-5 motion-safe:transition-transform motion-safe:group-engaged:translate-x-1
                       motion-safe:group-engaged:-translate-y-1"
          />
        </a>
      </div>
      <h1 className="pointer-events-none pl-10 font-intersemibold text-[90px] leading-none sm:text-[170px]">
        My Work
      </h1>
      <GitHubCommitGraph setDisableCursorTrail={setDisableCursorTrail} />
      <ul className="mt-8 flex flex-col select-none">
        {projects.map(({ name, image, description, links }) => (
          <li key={name} className="grid grid-cols-2 items-center border-b border-black">
            <a
              href={links[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5"
              {...previewHandlers(image)}
            >
              <h2 className="pl-10 font-interregular text-body wrap-anywhere transition-colors duration-200 ease-in-out
                             sm:text-3xl/normal md:text-[40px] lg:text-feature xl:text-6xl/normal
                             hover:text-gray-500 motion-reduce:transition-none">
                <span className="inline-block transition-transform duration-300 ease-in-out
                                 lg:motion-safe:hover:-translate-x-2">
                  {name}
                </span>
              </h2>
            </a>
            <div className="pr-5">
              <p className="text-right font-interregular text-xl/normal text-gray-400">{description}</p>
              <div className="flex justify-end gap-3 pt-2">
                {links.map(({ type, url, label }) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} ${label ?? type}`}
                  >
                    <img
                      src={icons[type]}
                      alt=""
                      className="size-8 transition-transform motion-safe:hover:scale-120"
                    />
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {floatingPreview}
    </section>
  )
}
