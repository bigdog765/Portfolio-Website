import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import '@fontsource-variable/manrope';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/geist';
import './index.css';
import App from './App';
import WorkExperience from './pages/WorkExperience.tsx';
import Contact from './pages/Contact.tsx';
import Resume from './pages/Resume.tsx';
import Projects from './pages/Projects.js';
import Nav from './Nav';
import reportWebVitals from './reportWebVitals';

export default function Main() {
  return (
    <BrowserRouter>
      <div className="navWrapper">
        <Routes>
          <Route path="/" element={<Nav title="Aidan's Portfolio" />}>
            <Route index element={<App />} />
            <Route path="work" element={<WorkExperience />} />
            <Route path="contact" element={<Contact />} />
            <Route path="resume" element={<Resume />} />
            <Route path="projects" element={<Projects />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Main />);

reportWebVitals();
