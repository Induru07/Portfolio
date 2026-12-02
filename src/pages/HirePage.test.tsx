import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ContactCTA } from '../components/ContactCTA';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { Projects } from '../components/Projects';
import { HirePage } from './HirePage';

const renderHirePage = () => renderToStaticMarkup(createElement(HirePage));

describe('HirePage', () => {
  it('renders the requested services and FAQ answers', () => {
    const markup = renderHirePage();

    expect(markup).toContain('Business Websites &amp; Landing Pages');
    expect(markup).toContain('Custom Web Apps &amp; MVPs');
    expect(markup).toContain('Speed &amp; Modernization Upgrades');
    expect(markup).toContain(
      'Scoped per project after a quick 15-minute call or brief message.',
    );
    expect(markup).toContain('Usually within 1–2 weeks depending on current availability.');
  });

  it('opens the booking and WhatsApp CTAs safely in a new tab', () => {
    const markup = renderHirePage();
    const externalLinks =
      markup.match(/<a\b[^>]*href="https:\/\/(?:cal\.com|wa\.me)[^"]*"[^>]*>/g) ??
      [];

    expect(externalLinks).toHaveLength(3);
    externalLinks.forEach((link) => {
      expect(link).toContain('target="_blank"');
      expect(link).toContain('rel="noopener noreferrer"');
    });
  });

  it('requires the project details while keeping budget optional', () => {
    const markup = renderHirePage();
    const fieldMarkup = (id: string) =>
      markup.match(new RegExp(`<input[^>]*id="${id}"[^>]*>`))?.[0] ?? '';

    expect(fieldMarkup('hire-name')).toMatch(/\brequired=/);
    expect(fieldMarkup('hire-email')).toMatch(/\brequired=/);
    expect(fieldMarkup('hire-budget')).not.toMatch(/\brequired=/);
    expect(markup).toMatch(/<select[^>]*id="hire-project-type"[^>]*required=/);
    expect(markup).toMatch(/<select[^>]*id="hire-timeline"[^>]*required=/);
    expect(markup).toMatch(/<textarea[^>]*id="hire-details"[^>]*required=/);
  });
});

describe('portfolio entry points to HirePage', () => {
  it('links the navbar and hero availability pill to /hire', () => {
    const navbar = renderToStaticMarkup(
      createElement(Navbar, { onOpenContact: () => undefined }),
    );
    const hero = renderToStaticMarkup(
      createElement(Hero, { onScrollToProjects: () => undefined }),
    );

    expect(navbar).toContain('href="/hire"');
    expect(navbar).toContain('Hire Me');
    expect(hero).toContain('href="/hire"');
    expect(hero).toContain('Available for freelance projects');
  });

  it('adds project and WhatsApp calls to action in their portfolio sections', () => {
    const projects = renderToStaticMarkup(
      createElement(Projects, { onSelectProject: () => undefined }),
    );
    const contact = renderToStaticMarkup(
      createElement(ContactCTA, { onOpenContact: () => undefined }),
    );

    expect(projects).toContain(
      'Need a fast website or custom web app for your business?',
    );
    expect(projects).toContain('href="/hire"');
    expect(projects).toContain('Let&#x27;s build it');
    expect(contact).toContain('href="https://wa.me/94710334085?text=');
    expect(contact).toContain('Chat on WhatsApp');
    expect(contact).toContain('target="_blank" rel="noopener noreferrer"');
  });
});
