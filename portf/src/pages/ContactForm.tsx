import React from 'react';

type ContactProps = {
  name: string;
  href: string;
  icon?: React.ReactNode;
  text?: string;
};

const ContactForm = ({ name, href, icon, text }: ContactProps) => (
  <a
    className="contact-form"
    href={href}
    target={icon ? '_blank' : undefined}
    rel={icon ? 'noopener noreferrer' : undefined}
  >
    <span className="contact-name">{name}</span>
    {icon || <span className="contact-value">{text}</span>}
  </a>
);

export default ContactForm;
