import Hero from "../components/Hero";

const PROGRAMS = [
  {
    imgScr: "/img1.png",
    tag: "Save lives with innovation",
    title: "HealthTech",
    body: "Can AI transform healthcare in Africa? Absolutely.In this track, you’ll tackle challenges such as improving diagnosis with AI, building apps that connect patients to doctors in real-time, designing affordable telemedicine solutions for rural communities, and creating digital health records that are secure and accessible. Whether it’s reducing maternal mortality, advancing predictive health analytics, or making healthcare more inclusive, your solution could change how millions access care.",
  },
  {
    imgScr: "/img2.png",
    tag: "Smarter farms, stronger food security",
    title: "AgriTech",
    body: "Food is the future, and technology is the key to ensuring no one goes hungry. In this track, you’ll reimagine agriculture using drones, sensors, and data. Build tools that help farmers predict weather changes, use AI to fight crop diseases, or develop platforms that link farmers directly with markets. From farm-to-table traceability to smarter irrigation systems, your innovation can help solve Africa’s food security challenges and revolutionize the way we grow, share, and consume food.",
  },
  {
    imgScr: "/img3.png",
    tag: "Every innovation needs protection",
    title: "Cybersecurity",
    body: "As the world becomes more digital, threats grow stronger. In this track, you’ll design solutions that keep people, businesses, and nations safe online. Build AI-driven tools to detect fraud, create platforms to fight misinformation, design authentication systems that protect sensitive data, or strengthen digital infrastructures against cyberattacks. This is your chance to safeguard the future of digital Africa, ensuring trust in every innovation.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Why dshub Hackathon</h2>
            <div className="flex justify-between items-center">
              <p>
                This is not just an hackathon, it is where tomorrow begins.
                Dshub hackathon 225 is a program where innovators, dreamers, and
                problem solvers turn idea into reality
              </p>
              <img src="/logo3.png" alt="" className="animate-pulse w-[18em]" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Tracks</h2>
            <p>Here are the tracks available at the hackathon</p>
          </div>

          <div className="grid-3">
            {PROGRAMS.map(({ tag, title, body, imgScr }) => (
              <div className="card" key={title}>
                <div>
                  <img src={imgScr} alt="" />
                </div>
                <span className="tag">{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
