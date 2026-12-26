import { paths } from '../../paths'
import Exam from './Exam'

const lectures = [
  { week: 1, title: 'Course Introduction' },
  { week: 1, title: 'Compiling, Object Files, Linking, and Execution' },
  { week: 2, title: 'File I/O' },
  { week: 3, title: 'More on File I/O' },
  { week: 3, title: 'The assert() Macro, Random-access File I/O, typedef, Structures' },
  { week: 4, title: 'More Structures, Declaration vs. Definition, String Functions' },
  { week: 4, title: 'Arrays, Memory Layout of Data' },
  { week: 5, title: 'Memory Layout of Data, Padding, Binary File I/O' },
  { week: 5, title: 'Bitfields, Unions, and Enums; Endianness and Bitwise Operations' },
  { week: 6, title: 'Introduction to Pointers' },
  { week: 6, title: 'More Pointers, Debugging Introduction' },
  { week: 7, title: 'Midterm 1 Review, malloc() and free()' },
  { week: 8, title: 'Linked Lists', exam: <Exam name="midterm1" /> },
  { week: 8, title: 'Doubly-Linked Lists and Pointers to Pointers' },
  { week: 9, title: 'Pointers to Pointers, Many Faces of Zero, Pointers to Functions' },
  { week: 9, title: 'Pointers to Functions, Recursion' },
  { week: 11, title: 'Trees, Dynamic 2D Arrays' },
  { week: 11, title: 'Types, Type Qualifiers, Storage Classes, C Preprocessor' },
  { week: 12, title: 'The C Preprocessor, Casts, Void, and Callbacks' },
  { week: 12, title: 'void *, Callbacks, and Midterm 2 Review' },
  { week: 13, title: 'Callbacks Wrap-up, Libraries, Large-scale Development', exam: <Exam name="midterm2" /> },
  { week: 13, title: 'Large-Scale Development, Random Number Generation, Graphical Programming' },
  { week: 14, title: 'Graphics Wrap-up, Buffer Overflows, System Calls' },
  { week: 14, title: 'Buffer Overflows, Core Files, goto, and Makefiles' },
  { week: 15, title: 'Core Files and goto, Makefiles, Networking/Graphics' },
  { week: 16, title: 'Interfacing with Hardware', extra: <a href="https://turkeyland.net/play.php?vid=11">Squirrel Lecture</a> },
  { week: 16, title: 'Networking Wrap-up, Final Exam Review' },
]

export default function Schedule() {
  return (
    <table className="w-full border-2 border-lecture bg-[#eee] text-left text-[0.84em] font-bold text-lecture
                      [&_td]:border [&_td]:px-0.5 [&_td]:py-0.75 [&_th]:p-0.75">
      <thead className="bg-[#456056] text-[15px] text-white">
        <tr className="divide-x-2 divide-[#d0e4f5]">
          <th className="w-[6%]">Week</th>
          <th>Class</th>
          <th className="w-1/4">Exams &amp; HWs</th>
        </tr>
      </thead>
      <tbody className="*:even:bg-[#cee0cc]">
        {lectures.map(({ week, title, exam, extra }, index) => {
          const number = index + 1
          const file = 'LEC-' + String(number).padStart(2, '0')
          return (
            <tr key={file}>
              <td>{lectures[index - 1]?.week !== week && `Week ${week}`}</td>
              <td>
                Lecture {number} - {title}<br />
                <a href={`${paths.cs240}lectures.pwl/${file}.pdf`}>Color</a>,{' '}
                <a href={`${paths.cs240}lectures.pwl/${file}-BWN.pdf`}>B&amp;W Handout</a>,{' '}
                <a href={`${paths.cs240}may.pwl/${file}.pdf`}>Alternate</a>
                {extra && <>, {extra}</>}
              </td>
              <td>{exam}</td>
            </tr>
          )
        })}
        <tr>
          <td>Week 17</td>
          <td />
          <td><Exam name="final" /></td>
        </tr>
      </tbody>
    </table>
  )
}
