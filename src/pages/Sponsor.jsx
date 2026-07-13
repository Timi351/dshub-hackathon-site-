import { Link } from 'react-router-dom'

const TIERS = [
  {
    imgScr: '/health-tech2.png',
    name: 'Ember',
    price: '$25/mo',
    perks: ['Name on our site', 'Monthly newsletter shoutout'],
  },
  {
    imgScr: '/cyber-security1.png',
    name: 'Moss',
    price: '$100/mo',
    perks: ['Everything in Ember', 'Logo at repair days', 'Invite to annual dinner'],
  },
  {
    imgScr: '/logo3.png',
    name: 'Gold',
    price: '$500/mo',
    perks: ['Everything in Moss', 'Named program sponsor', 'Quarterly impact report'],
  },
]

export default function Sponsor() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Support the work</span>
          <h2>Sponsorship keeps the lights on</h2>
          <p>
            List of sponser thst supported in the course of this program
          </p>
        </div>

        <div className="grid-3">
          {TIERS.map(({ imgScr, name, price, perks }) => (
            <div key={name}>
              <img src={imgScr} alt="" className='w-[15em]'/>
              <div>
                <h3>{name}</h3>
              <div className="price">{price}</div>
              <ul>
                {perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
            </div>

              </div>
              
          ))}
        </div>

        <p style={{ marginTop: 48 }}>
          Ready to sponsor? <Link to="/contact" style={{ color: 'var(--ember)' }}>Reach out here</Link>.
        </p>
      </div>
    </section>
  )
}
