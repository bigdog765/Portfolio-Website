import React from 'react';
import './ProjectForm.css';
import RenderModel from '../RenderModel.tsx';

function ProjectForm({ title, imgUrl, alt, imagePosition, subtitle, desc, link, switchDirection, heading: Heading = 'h3' }) {
  return (
    <article className={switchDirection ? 'projectform reverse' : 'projectform'}>
      <div className="project-media">
        <Heading>{title}</Heading>
        {subtitle && <p className="project-subtitle">{subtitle}</p>}
        <div className="project-picture">
          {imgUrl.endsWith('.glb') ? (
            <RenderModel modelPaths={[imgUrl]} label={alt} />
          ) : (
            <img src={imgUrl} alt={alt} loading="lazy" style={{ objectPosition: imagePosition }} />
          )}
        </div>
      </div>
      <div className="project-body">
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${title} – ${link}`}>
            {link}
          </a>
        )}
        <p>{desc}</p>
      </div>
    </article>
  );
}

export default ProjectForm;
