import React from 'react';
import ProjectForm from './ProjectForm.js';
import Stars from '../Stars';
import versaLogo from '../assets/versapng.webp';
import './WorkExperience.scss';

const work = [
  {
    title: "Server Side Management",
    imgUrl: "/cloud.png",
    alt: "Rows of servers beneath a cloudy sky",
    desc: "Built and maintained robust connections between the mobile app, embedded devices, and Google Cloud services to ensure smooth data flow. Developed server-side logic with Express.js to handle API requests and managed the NoSQL database schema for efficient data operations. Integrated advanced AI models such as RAG and vector-based search for improved backend intelligence and system performance.",
  },
  {
    title: "Reliable Nutrition and Diverse Recipes",
    imgUrl: "/Board.png",
    alt: "Broccoli being chopped on a Versa Board beside its built-in display",
    desc: "Cleaned and formatted USDA nutritional data using Python for seamless integration into the company’s proprietary database with PostgreSQL support. Engineered a cloud-based AI recipe generator using Docker, Kubernetes, and Flask, while rigorously testing with Pytest to ensure recipe accuracy and user satisfaction.",
  },
  {
    title: "CES 2025 Exhibitor Personnel",
    imgUrl: "/Ces.jpg",
    alt: "The VersaWare team at their CES exhibition booth",
    desc: "Represented the company at CES 2025, showcasing the Versa Board and its companion mobile app to a wide audience. Engaged with prospective customers and investors, explaining the smart cutting board’s features and the seamless app integration.",
  },
  {
    title: "Optimized Queries and Image Quality",
    imgUrl: "/ingr.jpg",
    alt: "Fresh ingredients arranged around a cutting board",
    desc: "Improved database efficiency by restructuring code to run parallel WHERE queries, achieving a significant 30x reduction in query response time. Created a quality assurance script for AI-generated images with Midjourney, using user feedback and smarter prompts to boost image relevance for more than half of a 13,000-image dataset.",
  },
  {
    title: "Demo's for Investors",
    imgUrl: "/demo.png",
    alt: "A demonstration of the Versa Board at the VersaWare office",
    desc: "Led discussions with potential investors to present and demonstrate the Versa Board’s hands-free voice control features. Highlighted the product's innovative capabilities to secure interest and funding opportunities.",
  },
  {
    title: "Product Assembly and Manufacturing",
    imgUrl: "/manuf.png",
    alt: "A technician working on an assembly line",
    desc: "Assembled 10 prototype units at the manufacturing site for delivery to a hospital for early testing and feedback. This hands-on process ensured quality control and readiness for medical evaluation.",
  },
];

const WorkExperience = () => (
  <main id="main" tabIndex={-1} className="work-experience">
    <Stars />
    <div className="page-content">
      <header className="work-intro">
        <div>
          <h1 className="page-title">My Work at Versaware</h1>
          <p>Cook Smarter, Eat Healthier with VersaWare: VersaWare is your ultimate cooking and nutrition companion, combining the power of personalized AI with tailored nutrition to transform how you cook, eat, and live. Whether you're a seasoned chef or just starting your culinary journey, VersaWare empowers you with real-time guidance every step of the way.</p>
          <a href="https://www.versaware.io/" target="_blank" rel="noopener noreferrer">
            https://versaware.io
          </a>
        </div>
        <img src={versaLogo} width="395" height="46" alt="VersaWare" />
      </header>
      <div className="project-list">
        {work.map((item, index) => (
          <ProjectForm key={item.title} {...item} heading="h2" switchDirection={index % 2 === 1} />
        ))}
      </div>
    </div>
  </main>
);

export default WorkExperience;
