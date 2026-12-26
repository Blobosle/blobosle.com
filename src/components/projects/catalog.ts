import { paths } from '../../paths'

interface ProjectLink {
  type: 'github' | 'link' | 'amazon'
  url: string
  label?: string
}

interface Project {
  name: string
  image: string
  description: string
  // The first link is also the destination of the project title.
  links: [ProjectLink, ...ProjectLink[]]
}

export const projects: Project[] = [
  {
    name: 'BoilerMate',
    image: '/images/boilermate.webp',
    description: 'typescript, postgreSQL, supabase, prisma, nestJS',
    links: [
      { type: 'link', url: 'https://boilermate.dinhhuytuan.dev/' },
      { type: 'github', url: 'https://github.com/Blobosle/boilermate' },
    ],
  },
  {
    name: 'slayterHIL',
    image: '/images/slayterHIL.webp',
    description: 'embedded C, C++, raspberry pi, RTOS',
    links: [
      { type: 'link', url: 'https://esap.dev/' },
      { type: 'github', url: 'https://github.com/embedded-purdue/slayterHIL' },
    ],
  },
  {
    name: 'ScreenCopy',
    image: '/images/screen-copy.webp',
    description: 'swift, electron, typescript, esbuild',
    links: [{ type: 'github', url: 'https://github.com/Blobosle/screen-copy' }],
  },
  {
    name: 'elite edge',
    image: '/images/elite-edge.webp',
    description: 'react, tailwindCSS, python, postgreSQL',
    links: [
      { type: 'link', url: 'https://www.eliteedge.one/' },
      {
        type: 'link',
        label: 'Medium article',
        url: 'https://medium.com/@maixuankhoi05/a-decade-of-college-basketball-9a0eaeb3806e',
      },
    ],
  },
  {
    name: 'automated minecraft journal',
    image: '/images/minecraft.webp',
    description: 'web assembly, C++, react, JS, shell',
    links: [
      { type: 'link', url: 'https://minecraft.blobosle.com/' },
      { type: 'github', url: 'https://github.com/Blobosle/wasm-myworld' },
    ],
  },
  {
    name: 'chip-8 emulator/interpreter',
    image: '/images/chip-8.webp',
    description: 'C, C++ (SDL2 graphics)',
    links: [{ type: 'github', url: 'https://github.com/blobosle/chip-8' }],
  },
  {
    name: 'macos neovim',
    image: '/images/macos-neovim.webp',
    description: 'bash, applescript',
    links: [{ type: 'github', url: 'https://github.com/Blobosle/macos-neovim' }],
  },
  {
    name: 'mintex',
    image: '/images/mintex.webp',
    description: 'latex, lua',
    links: [{ type: 'github', url: 'https://github.com/Blobosle/mintex.nvim' }],
  },
  {
    name: 'unity 2d: front to back',
    image: '/images/unity-book.webp',
    description: 'technical game dev publishing',
    links: [{
      type: 'amazon',
      url: 'https://www.amazon.com/Unity-2D-Front-Back-development-ebook/dp/B0BG1C3BZT',
    }],
  },
  {
    name: "benji's digital camera",
    image: '/images/digital.webp',
    description: 'javascript, html/css',
    links: [{ type: 'link', url: paths.digital }],
  },
  {
    name: 'boilerbyte',
    image: '/images/boilerbyte.webp',
    description: 'react, tailwindCSS, vite, vercel',
    links: [
      { type: 'link', url: 'https://boilerbyte.com/' },
      { type: 'github', url: 'https://github.com/Blobosle/boilerbyte' },
    ],
  },
  {
    name: 'planet gravity',
    image: '/images/planet-gravity.webp',
    description: 'C#, unity game engine',
    links: [{ type: 'github', url: 'https://github.com/WayraCodes/Planet-Gravity' }],
  },
  {
    name: 'interm.nvim',
    image: '/images/interm.webp',
    description: 'lua, vimscript',
    links: [{ type: 'github', url: 'https://github.com/Blobosle/interm.nvim' }],
  },
]

export const githubPreview = '/images/github.webp'
export const projectImages = [githubPreview, ...projects.map(project => project.image)]

export function previewSrcSet(image: string) {
  const base = image.replace('.webp', '')
  // Planet Gravity's 3x file is smaller than its 2x encode.
  const double = image === '/images/planet-gravity.webp' ? image : `${base}@2x.webp`
  return `${base}@1x.webp 1x, ${double} 2x, ${image} 3x`
}
