import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import App from './App';
import Nav from './Nav';
import Projects from './pages/Projects';
import Contact from './pages/Contact.tsx';

jest.mock('./RenderModel.tsx', () => () => null);

function renderPortfolio(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Nav title="Aidan's Portfolio" />}>
          <Route index element={<App />} />
          <Route path="projects" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  window.matchMedia = jest.fn(() => ({ matches: true }));
  Element.prototype.scrollIntoView = jest.fn();
});

test.each(['Software Development', 'Creative Work'])('the %s card focuses its project section', name => {
  renderPortfolio();
  userEvent.click(screen.getByRole('link', { name }));
  const heading = screen.getByRole('heading', { level: 2, name });
  expect(heading).toHaveFocus();
  expect(heading.scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto' });
  expect(screen.getByRole('link', { name: /projects/i, current: 'page' })).toBeInTheDocument();
});

test('the previous software section URL still works', () => {
  renderPortfolio('/projects#sfw-section');
  expect(screen.getByRole('heading', { name: 'Software Development' })).toHaveFocus();
});

test('each contact method has one named link', () => {
  renderPortfolio('/contact');
  const contact = within(screen.getByRole('main'));
  expect(contact.getAllByRole('link')).toHaveLength(4);
  expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', expect.stringContaining('linkedin.com'));
  expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', expect.stringContaining('github.com'));
  expect(contact.getByRole('link', { name: /phone number/i })).toHaveAttribute('href', 'tel:+12484628423');
  expect(contact.getByRole('link', { name: /email/i })).toHaveAttribute('href', 'mailto:aidy.vg@gmail.com');
});
