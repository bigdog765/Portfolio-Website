import React from 'react';
import { GitHub, LinkedIn } from '../IconInstances.tsx';
import { generalMotors, versaIntern, versaLead } from './employment.ts';
import './Resume.css';

const experience = [
  {
    ...generalMotors,
    highlights: [
      'Designed and optimized SQL and Databricks pipelines that process vehicle app transactions. The pipelines feed Power BI reports on installation volumes, success rates and failure trends by model year, week and day.',
      'Led a cross-functional team of analysts during the move from a legacy app deployment platform to an automated system. Backfilled, cleaned, reconciled and validated historical records to preserve reporting continuity.',
      'Built the software certification and deployment analytics module for an AI-powered onboarding portal. Connected Databricks aggregations to JavaScript and Python dashboards for Android app package (APK) intake, certification and deployment monitoring.',
    ],
  },
  {
    ...versaLead,
    highlights: [
      'Connected mobile apps and embedded devices to Google Cloud. Built Express.js API routes, managed the NoSQL schema and integrated retrieval-augmented generation (RAG), vector search and classification.',
      'Cleaned USDA nutrition records with Python and integrated them into PostgreSQL. Built a cloud-based AI recipe generator with Flask, Docker and Kubernetes, and tested recipes with pytest.',
      'Made database queries about 30 times faster by running independent filters in parallel. Built a quality assurance script that used feedback to refine prompts for Midjourney food images.',
    ],
  },
  {
    ...versaIntern,
    highlights: [
      'Set up the Firebase backend and organized data from connected hardware using Google Cloud, JavaScript, SQL and REST APIs.',
    ],
  },
];

const skills = [
  ['Data & analytics', 'SQL, Databricks, Power BI, DAX, ETL, BigQuery'],
  ['Programming', 'Python, JavaScript, TypeScript, C#, C++, C'],
  ['Cloud & databases', 'Google Cloud Platform (GCP), Firebase, PostgreSQL, MongoDB, NoSQL'],
  ['AI & search', 'LangChain, RAG, vector databases, OpenAI API, Gemini API, Elasticsearch, Algolia, OpenCode'],
  ['DevOps & tools', 'Docker, Kubernetes, Git'],
  ['3D & graphics', 'WebGL, OpenGL, Unity, Blender, Vulkan, AutoCAD'],
  ['Industry & teamwork', 'Automotive software, IoT devices, startups, leadership, integration, data analysis'],
];

const Resume = () => (
  <main id="main" tabIndex={-1} className="resume-background">
    <article className="resume">
      <header>
        <h1>Aidan Van Gessel</h1>
        <p><strong>Data Engineer, Analytics Engineer and Business Intelligence Developer</strong></p>
        <p>Royal Oak, Michigan</p>
        <div className="resume-contact">
          <a href="mailto:aidy.vg@gmail.com">aidy.vg@gmail.com</a>
          <a href="tel:+12484628423">248-462-8423</a>
          <a href={LinkedIn.href}>LinkedIn</a>
          <a href={GitHub.href}>GitHub</a>
          <a href="https://portfolio-aidanvg-beta.vercel.app">Portfolio</a>
        </div>
      </header>

      <section>
        <h2>About</h2>
        <p>
          I’m an {generalMotors.title} at {generalMotors.company}, where I track how over-the-air (OTA)
          app updates perform across vehicles. I spent three years at VersaWare building cloud services
          and data pipelines for connected kitchen devices. My work spans business intelligence,
          database architecture, vector search and AI agent workflows.
        </p>
      </section>

      <section className="experience">
        <h2>Experience</h2>
        {experience.map(job => (
          <div className="resume-job" key={job.title}>
            <h3>{job.title}</h3>
            <div className="resume-job-details">
              <span><strong>{job.company}</strong> · {job.location}</span>
              <span>{job.dates}</span>
            </div>
            <ul>
              {job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="education">
        <h2>Education</h2>
        <h3>Wayne State University</h3>
        <p>Bachelor of Science in Computer Science · Aug 2019 – Aug 2023</p>
        <p>Detroit, MI · GPA 3.76</p>
        <p>Society of Computer Developers, Club Tennis, Chess Club and hackathons</p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <dl>
          {skills.map(([category, tools]) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="honors">
        <h2>Honors &amp; Awards</h2>
        <ul>
          <li>Wayne State Engineering Dean’s List for five semesters from winter 2021 through winter 2023.</li>
          <li>
            VersaWare featured my work on LinkedIn in a{' '}
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7079412608243494912">2023 employee highlight</a> and a{' '}
            <a href="https://www.linkedin.com/posts/versaware-technologies_versaware-employeehighlight-teamversaware-activity-7210987398782926849-i0cP/">2024 anniversary post</a>.
          </li>
        </ul>
      </section>

      <section className="organizations">
        <h2>Organizations</h2>
        <h3>Society of Computer Developers</h3>
        <p>Member · Wayne State University · Sep 2021 – Aug 2023</p>
        <p>
          Participated in hackathons, learned programming frameworks in club meetings and
          attended seminars on emerging technologies.
        </p>
        <h3>Oakland Church</h3>
        <p>Volunteer · Rochester, MI</p>
        <p>
          Helped the Bread of Life group deliver food, clothing and water to people in Detroit.
          Ran the weekly Sunday service slides using ProPresenter.
        </p>
      </section>
    </article>
  </main>
);

export default Resume;
