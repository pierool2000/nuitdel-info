import background from '../assets/back-ground-test.png'

function About() {
  return (
    <section
      className="about-page"
      style={{ backgroundImage: `url(${background})` }}
    >
      <h1>À propos</h1>
    </section>
  )
}

export default About
