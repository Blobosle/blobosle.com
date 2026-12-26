import { paths } from '../paths'
import CoursePage from './CoursePage'

const slides = [
  '01 Course Overview',
  '02 Runtime Expressions',
  '03 Asymptotic Runtime Analysis',
  '04 Recursive Algorithms',
  '05 Array',
  '06 Linked List',
  '07 Stack and Queue',
  '08 Tree',
  '09 Binary Heap',
  '10 Heapify',
  '11 Linearithmic Sorting',
  '12 More Linearithmic Sorting',
  '13 Linear Sorting',
  '14 Hashing',
  '15 Hash Table Chaining',
  '16 Hash Table Open Addressing',
  '17 Binary Search Tree',
  '18 B-Tree',
  '19 Red-Black Tree',
  '20 Insert in Red-Black Tree',
  '21 Introduction to Graphs',
  '22 Graph Traversals',
  '23 Directed Graph',
  '24 Transitive Closure',
  '25 Topological Ordering',
  '26 Strongly Connected Components',
  '27 Weighted Graph',
  '28 Bellman Ford',
  '29 Minimum Spanning Tree',
  '30 Kruskals Algorithm',
  '31 Union-Find',
  '32 String Pattern Matching',
  '33 Tries',
  '34 Huffman Coding',
  '35 Point-Region Quadtree',
  '36 Bintree and K-D Tree',
]

export default function CS251() {
  return (
    <CoursePage title="CS 251 Archive">
      <h2 className="course-heading">Course information</h2>
      <p>
        Spring 2025<br />
        CS 25100 Data Structures and Algorithms @ Purdue<br />
        Prof. Andrés Bejarano Posada
      </p>
      <div className="grid gap-8 border-b border-current/15 py-2.5 lg:grid-cols-4 lg:px-5">
        <section className="lg:col-span-3">
          <h2 className="course-heading">Slides</h2>
          <ol className="md:columns-2 md:gap-8">
            {slides.map(slide => (
              <li key={slide} className="break-inside-avoid pb-course">
                <a href={paths.cs251 + 'slides.cs251/' + slide + '.pdf'}>{slide}</a>
              </li>
            ))}
          </ol>
        </section>
        <aside className="space-y-course">
          <h2 className="course-heading">Exam Sheet</h2>
          <p><a href={paths.cs251 + 'extra.cs251/sheet.pdf'}>Final Exam Sheet</a></p>
          <h2 className="course-heading">PSOs</h2>
          <p><a href="https://justin-zhang.com/teaching/CS251" target="_blank">Justin Zhang Notes</a></p>
          <p><a href="https://github.com/arshmeets/251-PSO" target="_blank">Past PSO Archive</a></p>
          <h2 className="course-heading">Bejarano Notes</h2>
          <p><a href="https://bejaranonotes.github.io/cs251/F2024" target="_blank">Fall 2024 Notes</a></p>
          <p><a href="https://lofitea.github.io/BejanaroNotes/S2025" target="_blank">Spring 2025 Notes</a></p>
        </aside>
      </div>
    </CoursePage>
  )
}
