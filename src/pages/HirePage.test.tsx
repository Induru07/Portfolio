import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ContactCTA } from '../components/ContactCTA';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { Projects } from '../components/Projects';
import { Services } from '../components/Services';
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
  it('keeps a single Hire Me CTA in the hero alongside the availability link', () => {
    const navbar = renderToStaticMarkup(
      createElement(Navbar, { onOpenContact: () => undefined }),
    );
    const hero = renderToStaticMarkup(
      createElement(Hero, { onScrollToProjects: () => undefined }),
    );

    expect(navbar).not.toContain('Hire Me');
    expect(hero).toContain('href="/hire"');
    expect(hero).toContain('Open to selected freelance projects');
    expect(hero).toContain('View Projects');
    expect(hero).toContain('Hire Me');
    expect(hero.match(/<span>Hire Me<\/span>/g)).toHaveLength(1);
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
    expect(contact).toContain('Discuss a Project');
    expect(contact).toContain('href="/hire"');
  });

  it('shows the four services with evidence links and a direct hiring CTA', () => {
    const services = renderToStaticMarkup(createElement(Services));

    expect(services).toContain('What I Can Build for You');
    expect(services).toContain('Web Application Development');
    expect(services).toContain('Backend &amp; API Development');
    expect(services).toContain('Python Automation &amp; Development Tools');
    expect(services).toContain('Embedded Systems &amp; IoT Prototyping');
    expect(services).toContain(
      'href="https://github.com/Induru07/ResQlink"',
    );
    expect(services).toContain(
      'href="https://github.com/MDSCJ/SNIP_ME"',
    );
    expect(services).toContain(
      'href="https://github.com/Induru07/pybulletLAb"',
    );
    expect(services).toContain(
      'href="https://github.com/Induru07/micromouse-robot"',
    );
    expect(services).toContain('href="/hire"');
    expect(services).toContain('Discuss a Project');
  });
});
