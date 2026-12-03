import {
  ArrowUpRight,
  Cpu,
  Database,
  Globe2,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const services = [
  {
    title: 'Web Application Development',
    description:
      'Useful, responsive experiences for customers and teams across devices.',
    outcomes: [
      'Responsive websites and web interfaces',
      'Interactive web applications',
      'Full-stack application features',
      'Frontend and backend integration',
    ],
    projectId: 'resqlink',
    Icon: Globe2,
  },
  {
    title: 'Backend & API Development',
    description:
      'Reliable server-side features that connect your application and its data.',
    outcomes: [
      'REST API implementation',
      'Database design and integration',
      'Server-side application logic',
      'API integrations and backend features',
    ],
    projectId: 'snip-me',
    Icon: Database,
  },
  {
    title: 'Python Automation & Development Tools',
    description:
      'Small, focused tools that help reduce manual and repetitive work.',
    outcomes: [
      'Custom automation scripts',
      'Data processing and small utilities',
      'Repetitive workflow automation',
      'Task-specific development tools',
    ],
    projectId: 'amr-warehouse-sim',
    Icon: Terminal,
  },
  {
    title: 'Embedded Systems & IoT Prototyping',
    description:
      'Early-stage hardware and software prototypes to explore an engineering idea.',
    outcomes: [
      'Microcontroller programming',
      'Sensor integration and hardware-software interfacing',
      'ESP32/Arduino-based prototypes where appropriate',
      'Early-stage IoT and engineering prototypes',
    ],
    projectId: 'micromouse-robot',
    Icon: Cpu,
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#09090b] px-6 py-16 text-white sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl sm:mb-14">
          <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-widest text-[#9badff]">
            Selected freelance work
          </span>
          <h2
            id="services-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            What I Can Build for You
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            I take on selected freelance projects focused on practical software
            and engineering—from web applications and backend tools to
            automation and embedded prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {services.map(({ title, description, outcomes, projectId, Icon }) => {
            const project = portfolioData.projects.find(
              (item) => item.id === projectId,
            );

            return (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/20 sm:p-7"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#9badff]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {description}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-neutral-200">
                  {outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9badff]"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
                {project && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-1.5 border-b border-white/20 pb-1 text-xs font-medium text-neutral-300 transition-colors hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
                  >
                    Related project: {project.title}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:mt-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
              Have a project in mind?
            </h3>
            <p className="mt-1 text-sm text-neutral-300">
              Project links above show personal, academic, and competition work.
            </p>
          </div>
          <a
            href="/hire"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          >
            Discuss a Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
