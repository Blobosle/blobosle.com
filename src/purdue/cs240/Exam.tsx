import { paths } from '../../paths'

const midtermPapers = {
  f18: 'Fall 2018',
  s24: 'Spring 2024',
  f24: 'Fall 2024',
  s25prac: 'Spring 2025 Practice',
  s25: 'Spring 2025',
  qs: 'Practice Questions',
}

const exams = {
  midterm1: {
    title: 'Midterm Exam 1',
    papers: midtermPapers,
    solutions: {},
  },
  midterm2: {
    title: 'Midterm Exam 2',
    papers: midtermPapers,
    solutions: { f18sol: 'Fall 2018', s25pracsol: 'Spring 2025 Practice' },
  },
  final: {
    title: 'Final Exam',
    papers: {
      f18: 'Fall 2018',
      f21: 'Fall 2021',
      s25prac: 'Spring 2025 Practice',
      s25: 'Spring 2025',
      student: 'Student-Made Practice',
    },
    solutions: {
      f21sol: 'Fall 2021',
      s25pracsol: 'Spring 2025 Practice',
      s25: 'Spring 2025',
      studentsol: 'Student-Made Practice',
    },
  },
}

export default function Exam({ name }: { name: keyof typeof exams }) {
  const { title, papers, solutions } = exams[name]

  function links(files: Record<string, string>, prefix = '') {
    return Object.entries(files).map(([file, label]) => (
      <a key={file} className="block" target="_blank" href={`${paths.cs240}exams/${name}-${file}.pdf`}>
        {prefix}{label}
      </a>
    ))
  }

  return (
    <>
      {title}<br />
      Duration: 2 Hours
      {links(papers)}
      {Object.keys(solutions).length > 0 && (
        <div className="mt-4">
          Solutions &amp; Annotations
          {links(solutions, '[Solutions] ')}
        </div>
      )}
    </>
  )
}
