import { paths } from '../paths'
import CoursePage from './CoursePage'

export default function CS307() {
  return (
    <CoursePage title="CS 307 Final Exam Flashcards">
      <p className="course-heading">
        <a href={paths.cs307 + 'cs307final.apkg'} download>Download</a>
      </p>
      <p>
        Fall 2025<br />
        CS 30700 Software Engineering I @ Purdue<br />
        Prof. Jeffrey Alan Turkstra
      </p>
      <p>Flashcards are made for Anki and must be imported into local machine for use.</p>
      <p><strong>Notes based on Turkstra's slides and additional reading material.</strong></p>
    </CoursePage>
  )
}
