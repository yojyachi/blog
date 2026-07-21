import PageShell from '../components/PageShell'

function About() {
  return (
    <PageShell eyebrow="About AURA" title="The brand behind the pages." description="AURA is a fictional streetwear label rooted in underground culture, modern minimalism, and the energy of the city after dark.">
      <section className="about-grid">
        <div>
          <h2>Story</h2>
          <p>AURA began as a quiet reaction to loud fashion: a label that values restraint, craft, and cultural memory over disposable hype.</p>
        </div>
        <div>
          <h2>Mission</h2>
          <p>To create durable, expressive garments that feel collectible, personal, and relevant across generations.</p>
        </div>
        <div>
          <h2>Vision</h2>
          <p>To build an editorial space where fashion, community, and personal style meet in one grounded language.</p>
        </div>
        <div>
          <h2>Team</h2>
          <p>Mina Sato, Noah Reed, Kaya Chen, and Leo Ortiz shape the brand across design, styling, storytelling, and culture.</p>
        </div>
      </section>
    </PageShell>
  )
}

export default About
