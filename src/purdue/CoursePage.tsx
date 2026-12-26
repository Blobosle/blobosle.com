import type { ReactNode } from 'react'

export default function CoursePage({ title, children }: { title: string, children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white text-[#373c44] dark:bg-[#13171f] dark:text-[#c2c7d0]
                     [&_a]:text-[#0172ad] [&_a]:underline [&_a]:hover:text-[#015887]
                     dark:[&_a]:text-[#01aaff] dark:[&_a]:hover:text-[#79c0ff]">
      <title>{`${title} | Purdue University`}</title>
      <link rel="icon" href="/purdue/img/favicon.ico" />
      <div className="mx-auto space-y-course p-course min-[576px]:max-w-[510px] min-[576px]:px-0 min-[576px]:text-[17px]
                      md:max-w-[700px] md:text-lg/normal lg:max-w-[950px] lg:text-[19px]
                      xl:max-w-[1200px] xl:text-xl/normal 2xl:max-w-[1450px] 2xl:text-[21px]">
        <header>
          <h1 className="text-[2em] leading-[1.125] font-bold text-[#2d3138] dark:text-[#f0f1f3]">{title}</h1>
          <p className="mt-1 text-[#646b79] dark:text-[#969eaf]">Benjamin Lobos Lertpunyaroj</p>
        </header>
        {children}
      </div>
    </main>
  )
}
