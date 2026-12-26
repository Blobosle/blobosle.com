import CoursePage from './CoursePage'

export default function CS250() {
  return (
    <CoursePage title="CS 250 Final Exam Notes">
      <p className="course-heading">
        <a href="https://raw.githubusercontent.com/Blobosle/CS250-Notes/main/main.pdf" download="blobosle-cs250-notes.pdf">
          Download
        </a>
      </p>
      <p>
        Spring 2025<br />
        CS 25000 Computer Architecture @ Purdue<br />
        Prof. George B. Adams III
      </p>
      <p>
        Any suggestions for additions email <a href="mailto:blobosle@purdue.edu">blobosle@purdue.edu</a>,
        or create a <a href="https://github.com/Blobosle/CS250-Notes">pull request</a>.
      </p>
      <p><strong>Notes based on Adam's slides and "Computer Organization and Design"</strong></p>
    </CoursePage>
  )
}
