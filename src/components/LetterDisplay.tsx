export default function LetterDisplay({ word }: { word: string }) {
  return Array.from(word, (letter, index) => (
    <span
      key={index}
      className="hero-letter font-intersemibold text-banner-mobile/[60px]
        md:text-tablet-name lg:text-desktop-name xl:text-wide-name"
    >
      {letter}
    </span>
  ))
}
