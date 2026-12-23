import { Link } from 'react-router-dom';
import './App.css';
import Card from './Card.tsx';
import software from './assets/software.png';
import graphics from './assets/graphics.png';
import gmLogo from './assets/GM-logo.png';
import wayneLogo from './assets/wayne-logo.png';
import database from './assets/db-icon.png';
import versaLogo from './assets/versapng.webp';
import { GitHub, LinkedIn } from './IconInstances.tsx';
import { generalMotors, versaIntern, versaLead } from './pages/employment.ts';

export default function MyApp() {
  return (
    <div className="home">
      <main id="main" tabIndex={-1} className="page-content">
        <h1 className="visually-hidden">Aidan's Portfolio</h1>
        <div className="cards">
          <Card
            title="Software Development"
            imgUrl={software}
            body="Explore my software projects, from an AI recipe generator to a Raspberry Pi display for stargazing."
            scrollTo="software-section"
          />
          <Card
            title="Creative Work"
            imgUrl={graphics}
            body="Browse my game environments, 3D models made in Blender and a procedural mesh generator for Unity."
            scrollTo="creative-section"
          />
        </div>

        <section className="about">
          <h2 className="page-title">About Me</h2>
          <div className="about-row">
            <p>
              Hi, I’m <strong>Aidan Van Gessel</strong>, an <strong>{generalMotors.title} at {generalMotors.company}</strong>.
              I build data pipelines in SQL and Databricks to track over-the-air app updates across GM vehicles.
              My Power BI reports help teams spot spikes in installation failures and see which model years are affected.
            </p>
            <img className="gm-logo" src={gmLogo} width="512" height="512" alt="" />
          </div>
          <div className="about-row about-row--image-left">
            <img className="versa-logo" src={versaLogo} width="395" height="46" alt="" />
            <p>
              Before joining GM, I worked at <strong>{versaLead.company}</strong>, where I went
              from {versaIntern.title} to <strong>{versaLead.title}</strong>. I built cloud services for the
              Versa Board, a smart cutting board, and its mobile app. I also used Python and PostgreSQL
              to prepare USDA nutrition data for an AI recipe generator.
            </p>
          </div>
          <div className="about-row">
            <p>
              I earned my bachelor’s degree in computer science at <strong>Wayne State University</strong>.
              For our senior project, my classmates and I built Mica, an interactive doll.
              I wrote the software that helped Mica recognize objects on camera.
              It was my first time running an AI model locally.
            </p>
            <img src={wayneLogo} width="1200" height="1097" alt="" />
          </div>
          <div className="about-row about-row--image-left">
            <img src={database} width="450" height="450" alt="" />
            <div>
              <p>
                Outside of work, I like building tools for my hobbies. I made a <strong>Raspberry Pi</strong> display
                for my telescope so I can check cloud cover and see which planets are visible at night.
                I also design <strong>game environments</strong> and build 3D models in Blender.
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
