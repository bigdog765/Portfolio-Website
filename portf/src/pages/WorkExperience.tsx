import React from 'react';
import ProjectForm from './ProjectForm.js';
import Stars from '../Stars';
import gmLogo from '../assets/GM-logo.png';
import versaLogo from '../assets/versapng.webp';
import { generalMotors, versaIntern, versaLead } from './employment.ts';
import './WorkExperience.scss';

const gmWork = [
  {
    title: 'Deployment reporting',
    imgUrl: '/gm-ota.jpg',
    alt: 'Wireless signals illustrated around connected vehicles on a highway',
    desc: 'I build SQL and Databricks pipelines that turn vehicle app transactions into Power BI reports. Teams can compare installation counts and success rates across model years and track failure trends day by day or week by week.',
  },
  {
    title: 'Platform migration',
    imgUrl: '/gm-ct5-v-blackwing.avif',
    alt: 'A Cadillac CT5-V Blackwing on the road at sunset',
    desc: 'I led a cross-functional team of data analysts as GM moved to an automated deployment platform. We backfilled missing records, cleaned up inconsistencies and reconciled the data across both systems to preserve deployment history.',
  },
  {
    title: 'App certification',
    imgUrl: '/gm-lyriq.jpg',
    alt: 'A driver selecting the OnStar AI Assistant on a Cadillac LYRIQ display',
    imagePosition: '90% center',
    desc: 'I built the analytics module for an AI-powered onboarding portal. It uses Databricks, JavaScript and Python to show teams where each Android app package (APK) stands, from intake and certification through deployment.',
  },
];

const versaWork = [
  {
    title: 'Cloud services for connected devices',
    imgUrl: '/cloud.png',
    alt: 'Rows of servers beneath a cloudy sky',
    desc: 'I connected the mobile app and embedded devices to Google Cloud. I built Express.js routes to handle API requests, managed the NoSQL database schema and integrated retrieval-augmented generation (RAG), vector search and classification.',
  },
  {
    title: 'Nutrition data and recipe generation',
    imgUrl: '/Board.png',
    alt: 'Broccoli being chopped on a Versa Board beside its built-in display',
    desc: 'I used Python to clean USDA nutrition records and prepare them for PostgreSQL. I also built a cloud-based AI recipe generator with Docker, Kubernetes and Flask, and used pytest to check recipe accuracy.',
  },
  {
    title: 'Exhibiting at CES 2025',
    imgUrl: '/Ces.jpg',
    alt: 'The VersaWare team at their CES exhibition booth',
    desc: 'I represented VersaWare at CES 2025, demonstrating the Versa Board and its companion app. I showed prospective customers and investors how the smart cutting board and mobile app work together.',
  },
  {
    title: 'Faster queries and better food images',
    imgUrl: '/ingr.jpg',
    alt: 'Fresh ingredients arranged around a cutting board',
    desc: 'I made database queries about 30 times faster by running independent WHERE queries in parallel. I also built a quality assurance script that used feedback to refine Midjourney prompts, improving image relevance for more than half of a 13,000-image collection.',
  },
  {
    title: 'Investor demonstrations',
    imgUrl: '/demo.png',
    alt: 'A demonstration of the Versa Board at the VersaWare office',
    desc: 'I led demonstrations for potential investors, showing how cooks could use voice commands to control the Versa Board while keeping their hands free for food preparation.',
  },
  {
    title: 'Product assembly and manufacturing',
    imgUrl: '/manuf.png',
    alt: 'A technician working on an assembly line',
    desc: 'I assembled 10 prototype units at the manufacturing site for delivery to a hospital, where staff could test the units and provide feedback.',
  },
];

type WorkItem = {
  title: string;
  imgUrl: string;
  alt: string;
  imagePosition?: string;
  desc: string;
};

const WorkCards = ({ items }: { items: WorkItem[] }) => (
  <div className="project-list">
    {items.map((item, index) => (
      <ProjectForm key={item.title} {...item} switchDirection={index % 2 === 1} />
    ))}
  </div>
);

const WorkExperience = () => (
  <main id="main" tabIndex={-1} className="work-experience">
    <Stars />
    <div className="page-content">
      <h1 className="visually-hidden">Work Experience</h1>
      <section aria-labelledby="gm-title">
        <header className="work-intro">
          <div>
            <h2 className="page-title" id="gm-title">{generalMotors.company}</h2>
            <p className="work-role">{generalMotors.title}</p>
            <p>{generalMotors.dates} · {generalMotors.location}</p>
            <p className="work-summary">
              I analyze how vehicle apps move from certification to over-the-air (OTA) installation.
              I build the tools GM teams use to follow each rollout and investigate failed updates.
            </p>
          </div>
          <img className="gm-logo" src={gmLogo} width="1280" height="720" alt="" />
        </header>
        <WorkCards items={gmWork} />
      </section>

      <section aria-labelledby="versa-title">
        <header className="work-intro">
          <div>
            <h2 className="page-title" id="versa-title">{versaLead.company}</h2>
            <p className="work-role">{versaLead.title}</p>
            <p>{versaLead.dates} · {versaLead.location}</p>
            <p className="work-summary">
              I joined VersaWare as a {versaIntern.title} ({versaIntern.dates}) and went on to lead
              data engineering for the Versa Board, a smart cutting board that pairs with a mobile app
              to provide nutrition information and personalized recipes.
            </p>
            <a href="https://www.versaware.io/" target="_blank" rel="noopener noreferrer">
              https://versaware.io
            </a>
          </div>
          <img src={versaLogo} width="395" height="46" alt="" />
        </header>
        <WorkCards items={versaWork} />
      </section>
    </div>
  </main>
);

export default WorkExperience;
