import { Link } from 'react-router-dom';
import './App.css';
import Card from './Card.tsx';
import software from './assets/software.png';
import graphics from './assets/graphics.png';
import wayneLogo from './assets/wayne-logo.png';
import database from './assets/db-icon.png';
import versaLogo from './assets/versapng.webp';
import { GitHub, LinkedIn } from './IconInstances.tsx';

export default function MyApp() {
  return (
    <div className="home">
      <main id="main" tabIndex={-1} className="page-content">
        <h1 className="visually-hidden">Aidan's Portfolio</h1>
        <div className="cards">
          <Card
            title="Software Development"
            imgUrl={software}
            body="Work that shows off the talent of my programming skills containing applications, scripts and more."
            scrollTo="software-section"
          />
          <Card
            title="Creative Work"
            imgUrl={graphics}
            body="An assortment of artistic creations across different forms and styles, including environmental design, modeling 3D objects and rendering work."
            scrollTo="creative-section"
          />
        </div>

        <section className="about">
          <h2 className="page-title">About Me</h2>
          <div className="about-row">
            <p>
              Greetings! My name is <b>Aidan Van Gessel</b>, and I am a Computer Science graduate from <b>Wayne State University</b>.
              I am deeply passionate about the art of developing unique and innovative software programs. As a <b>level-headed worker</b>,
              I am constantly seeking opportunities to enhance my personal and career skills.
              My programming skills are primarily focused on object-oriented languages such as <b>C++</b> and <b>Java</b>.
              Additionally, I am experienced in working with Python, SQL, JavaScript, and HTML, allowing me to take on a wide range of
              programming tasks with confidence.
            </p>
            <img src={wayneLogo} width="1200" height="1097" alt="" />
          </div>
          <div className="about-row">
            <p>
              Now working as <b>Head Data Engineer at Versaware</b>, a nutritional intelligence-based startup.
              Proficient in <b>backend frameworks and data pipeline architecture</b>, including emerging technologies like RAG-based data, vector databases, and machine learning principles.
              Hands-on experience with the <b>Qt for MCU </b>developer environment, organizing the data architecture of an embedded device from the low-level up to the cloud.
            </p>
            <img className="versa-logo" src={versaLogo} width="395" height="46" alt="" />
          </div>
          <div className="about-row about-projects">
            <img src={database} width="450" height="450" alt="" />
            <div>
              <p>
                Throughout my academic and professional career, I have developed a diverse skill set that has allowed me to take on a wide range of professional projects.
                I have worked on everything from <b>game development</b> to <b>RESTful web services</b> to <b>database management</b>, and each project has challenged me to grow both personally and professionally.
              </p>
              <Link to="/projects" className="see-projects">See Projects <span aria-hidden="true">&gt;</span></Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bottom-nav">
        <span>portfolio-aidanvg-beta.vercel.app</span>
        <div className="icons">
          {[GitHub, LinkedIn].map(({ name, href, icon }) => (
            <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
              {icon}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
