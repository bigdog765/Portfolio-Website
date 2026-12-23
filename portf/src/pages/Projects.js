import React from 'react';
import './Projects.scss';
import ProjectForm from './ProjectForm.js';
import Stars from '../Stars';
import projectData from '../assets/projects.json';

const categories = [
  { type: 'software', name: 'Software Development' },
  { type: 'creative', name: 'Creative Work' },
];

function Projects() {
  return (
    <main id="main" tabIndex={-1} className="projects">
      <Stars />
      <div className="page-content">
        <h1 className="page-title">Projects</h1>
        {categories.map(({ type, name }) => (
          <section key={type}>
            <h2 id={`${type}-section`} tabIndex={-1}>{name}</h2>
            <div className="project-list">
              {projectData.filter(project => project.type === type).map(project => (
                <ProjectForm key={project.title} {...project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

export default Projects;
