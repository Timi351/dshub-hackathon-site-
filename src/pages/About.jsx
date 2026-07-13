const VALUES = [
  { tag: '01', title: 'Neighbors first', body: 'Every program is designed and run by people who live on the block, not outside staff.' },
  { tag: '02', title: 'No gatekeeping', body: 'Help doesn\u2019t require paperwork, proof, or a means test. If you need it, it\u2019s yours.' },
  { tag: '03', title: 'Repair over replace', body: 'We fix what\u2019s broken \u2014 tools, furniture, and trust \u2014 instead of throwing it out.' },
]

export default function About() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Our story</span>
          <h2>Started on one porch, five years ago</h2>
          <p>
           We're not just an internship program. We're a launchpad for your tech career with structured learning,
            real-world experience, and a supportive community.
          </p>
        </div>

        <div className="grid-3">
          {VALUES.map(({ tag, title, body }) => (
            <div className="card" key={title}>
              <span className="tag">{tag}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
