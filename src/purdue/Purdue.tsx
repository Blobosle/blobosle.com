import { paths } from '../paths'
import CoursePage from './CoursePage'

export default function Purdue() {
  return (
    <CoursePage title="Purdue CS Resources">
      <ul className="space-y-course">
        <li><a href={paths.cs240}>CS 240 Programming in C Archive</a> (password required)</li>
        <li><a href={paths.cs250}>CS 250 Final Exam Notes</a></li>
        <li><a href={paths.cs251}>CS 251 Archive</a></li>
        <li><a href={paths.cs307}>CS 307 Final Exam Flashcards</a></li>
      </ul>
    </CoursePage>
  )
}
