import { paths } from '../../paths'
import Schedule from './Schedule'

const docs = paths.cs240 + 'docs/'
const images = paths.cs240 + 'images/'

export default function Archive() {
  return (
    <div className="mx-auto max-w-[886px] text-[0.6rem] leading-[1.8]">
      <header className="bg-black text-white">
        <p className="h-[71px] bg-[url(/purdue/cs240/images/preheader.jpg)] bg-bottom pt-13 pr-5 text-right md:pr-17.5">
          I am a mandalore wannabe :/
        </p>
        <div className="flex min-h-[78px] items-center justify-between gap-2 bg-[url(/purdue/cs240/images/header.jpg)] bg-bottom px-5 md:pr-19 md:pl-21">
          <div className="font-bold leading-tight">
            <h1 className="text-xl sm:text-[3em]">
              <a href={paths.cs240}>CS 240 - Programming in C</a>
            </h1>
            <p className="text-[1.6em]">Mandalore Underground Archive</p>
          </div>
          <img src={images + 'cs.png'} alt="Purdue Computer Science" className="-mt-6 size-21 shrink-0" />
        </div>
      </header>
      <div className="bg-white px-4 pt-4 text-[1.6em] leading-tight [&_a]:text-archive [&_a]:underline [&_a]:hover:text-[#647b6d]
                      min-[886px]:bg-[url(/purdue/cs240/images/bg.jpg)] min-[886px]:pr-[95px] min-[886px]:pl-[85px]">
        <h2 className="archive-heading">About</h2>
        <p className="py-1.25">
          Welcome to the CS 240 Underground Archive! This website provides resources to West Lafayette Purdue
          University students for acquiring and refining C programming &amp; UNIX related topics.
        </p>
        <p className="py-1.25">If you are not affiliated with CS 240 you are not allowed to use the resources shown in this website.</p>
        <div className="my-2.5 grid gap-4 border-y border-[#eee] py-2 sm:grid-cols-2 sm:gap-0">
          <section>
            <h2 className="archive-heading">Course Resources</h2>
            <ul className="ml-10 list-disc">
              <li><a href={docs + 'syllabus.pwl.pdf'}>Syllabus</a></li>
              <li><a href={docs + 'codestandard.pwl.pdf'}>Code Standard</a></li>
              <li><a href={docs + 'bgc.pdf'}>Beej's Guide to C Programming</a></li>
              <li><a href={docs + 'template.pdf'}>Quiz Template</a></li>
              <li><a href="https://edstem.org/us/join/nRphkc">Ed Discussion (S2025)</a></li>
              <li><a href={docs + 'gdb-tutorial.pdf'}>GDB Tutorial</a></li>
            </ul>
          </section>
          <section>
            <h2 className="archive-heading">Student Resources</h2>
            <ul className="ml-10 list-disc">
              <li><a href="https://www.amazon.com/Programming-Language-2nd-Brian-Kernighan/dp/0131103628">The C Programming Language (K&amp;R)</a></li>
              <li><a href="https://turkeyland.net/projects/overflow/intro.php">Buffer Overflows &amp; You</a></li>
              <li><a href="https://web.archive.org/web/20110604141506/http://www.ualberta.ca/CNS/RESEARCH/LinuxClusters/mem.html">Understanding Memory</a></li>
              <li><a href="https://www.youtube.com/watch?v=H4SDPLiUnv4">Overview on Syscalls</a></li>
              <li><a href="https://gcc.gnu.org/onlinedocs/gcc-3.2/gcc/Optimize-Options.html">GCC Optimization Flags</a></li>
              <li><a href="https://valgrind.org/docs/manual/quick-start.html">Valgrind Quick Start Guide</a></li>
              <li><a href="https://www.youtube.com/watch?v=nfRxGE1Tk0M">Vim Week (Kian Kasad)</a></li>
            </ul>
          </section>
        </div>
        <h2 className="archive-heading">Course Progression</h2>
        <h3 className="my-2.5 text-[1.1em] text-archive">
          Jeffrey A. Turkstra <i>(S2025)</i> &amp; Christopher K. May <i>(F2024)</i>
        </h3>
        <Schedule />
      </div>
      <footer className="bg-[url(/purdue/cs240/images/footer.jpg)] bg-top bg-no-repeat px-4 pt-10 text-center text-[1.2em] leading-normal text-[#555]">
        <img src={images + 'anim_written_in_vi.gif'} width="88" height="31" alt="Written in VI" className="mx-auto my-2" />
        © 2025<br />All rights reserved.<br />
        All materials on this site are intended solely for the use of students enrolled in CS 240 at the Purdue University West Lafayette campus.<br />
        Downloading, copying, or reproducing any of the copyrighted materials posted on this site for anything other than educational purposes is forbidden.
      </footer>
    </div>
  )
}
