import React from 'react';
import './Contact.css';
import ContactForm from './ContactForm.tsx';
import { GitHub, LinkedIn } from '../IconInstances.tsx';
import RenderModel from '../RenderModel.tsx';

const contactModels = [
  '/linkedin_3d.glb',
  '/telephone_receiver_3d_icon.glb',
  '/github_3d.glb',
  '/Gmail.glb',
];

const Contact = () => {
  const panel = React.useRef<HTMLDivElement>(null);
  return (
    <main id="main" tabIndex={-1} className="contact-container">
      <div ref={panel} className="contact-content">
        <h1>Contact Me</h1>
        <ContactForm {...LinkedIn} />
        <ContactForm {...GitHub} />
        <ContactForm name="Phone Number" text="248-462-8423" href="tel:+12484628423" />
        <ContactForm name="Email" text="aidy.vg@gmail.com" href="mailto:aidy.vg@gmail.com" />
      </div>
      <div className="contact-background" aria-hidden="true">
        <RenderModel modelPaths={contactModels} contactPanel={panel} />
      </div>
    </main>
  );
};

export default Contact;
