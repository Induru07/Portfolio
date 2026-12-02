import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Gauge,
  Globe2,
  Layers3,
  Send,
  Workflow,
} from 'lucide-react';
import { Footer } from '../components/Footer';
import { portfolioData } from '../data/portfolioData';

type InquiryForm = {
  name: string;
  email: string;
  projectType: string;
  timeline: string;
  budget: string;
  details: string;
};

const initialForm: InquiryForm = {
  name: '',
  email: '',
  projectType: '',
  timeline: '',
  budget: '',
  details: '',
};

const services = [
  {
    title: 'Business Websites & Landing Pages',
    description:
      'Fast, mobile-first, SEO-ready websites designed to convert visitors into customers.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Custom Web Apps & MVPs',
    description:
      'Full-stack applications, dashboards, and scalable backends built for startups and growing teams.',
    icon: Layers3,
  },
  {
    title: 'Speed & Modernization Upgrades',
    description:
      'Rebuilding slow, outdated websites into modern, high-performance experiences.',
    icon: Gauge,
  },
];

const reasons = [
  {
    title: 'Performance-first engineering',
    description:
      'Fast load times are built in from the start—this portfolio itself loads in ~200ms.',
    icon: Gauge,
  },
  {
    title: 'Direct developer access',
    description:
      'Work directly with the engineer building your project, with no agency middlemen.',
    icon: Code2,
  },
  {
    title: 'End-to-end delivery',
    description:
      'UI, development, deployment, domain setup, and analytics handled cleanly.',
    icon: Workflow,
  },
  {
    title: 'Local & global friendly',
    description:
      'Comfortable working asynchronously across US/UK/SG timezones or collaborating locally in Sri Lanka.',
    icon: Globe2,
  },
];

const faqs = [
  {
    question: 'How does pricing work?',
    answer:
      'Scoped per project after a quick 15-minute call or brief message. Fixed-price milestones with no hidden fees.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'Local LKR bank transfers for Sri Lankan clients, and USD/GBP/SGD via Wise, Payoneer, or international transfer.',
  },
  {
    question: 'How quickly can we start?',
    answer: 'Usually within 1–2 weeks depending on current availability.',
  },
];

const fieldClassName =
  'w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-[#3b66ff] focus:outline-none focus:ring-2 focus:ring-[#3b66ff]/25';

const hirePageMetadata = [
  {
    attribute: 'name',
    key: 'description',
    content:
      'Hire Induru for fast, mobile-first business websites, high-converting landing pages, and custom full-stack web apps with performance-focused delivery.',
  },
  { attribute: 'property', key: 'og:type', content: 'website' },
  { attribute: 'property', key: 'og:url', content: 'https://induru.dev/hire' },
  {
    attribute: 'property',
    key: 'og:title',
    content: 'Hire Induru | Freelance Web & Full-Stack Developer',
  },
  {
    attribute: 'property',
    key: 'og:description',
    content:
      'Fast, mobile-first business websites and custom full-stack web apps, built for speed, clean UX, and reliability.',
  },
  {
    attribute: 'property',
    key: 'og:image',
    content: 'https://induru.dev/induru-potrait.jpeg',
  },
  {
    attribute: 'name',
    key: 'twitter:card',
    content: 'summary_large_image',
  },
  {
    attribute: 'name',
    key: 'twitter:url',
    content: 'https://induru.dev/hire',
  },
  {
    attribute: 'name',
    key: 'twitter:title',
    content: 'Hire Induru | Freelance Web & Full-Stack Developer',
  },
  {
    attribute: 'name',
    key: 'twitter:description',
    content:
      'Fast, mobile-first business websites and custom full-stack web apps, built for speed, clean UX, and reliability.',
  },
  {
    attribute: 'name',
    key: 'twitter:image',
    content: 'https://induru.dev/induru-potrait.jpeg',
  },
] as const;

export function HirePage() {
  const [form, setForm] = useState(initialForm);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Hire Induru | Freelance Web & Full-Stack Developer';

    const previousMeta = hirePageMetadata.map(
      ({ attribute, key, content }) => {
        const selector = `meta[${attribute}="${key}"]`;
        const existing = document.head.querySelector<HTMLMetaElement>(selector);
        const tag = existing ?? document.createElement('meta');
        const previousContent = existing?.getAttribute('content') ?? null;

        if (!existing) {
          tag.setAttribute(attribute, key);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);

        return { tag, existing, previousContent };
      },
    );

    const canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const canonicalLink = canonical ?? document.createElement('link');
    const previousCanonical = canonical?.getAttribute('href') ?? null;
    if (!canonical) {
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = 'https://induru.dev/hire';

    return () => {
      document.title = previousTitle;
      previousMeta.forEach(({ tag, existing, previousContent }) => {
        if (!existing) {
          tag.remove();
        } else if (previousContent === null) {
          tag.removeAttribute('content');
        } else {
          tag.setAttribute('content', previousContent);
        }
      });

      if (!canonical) {
        canonicalLink.remove();
      } else if (previousCanonical === null) {
        canonicalLink.removeAttribute('href');
      } else {
        canonicalLink.href = previousCanonical;
      }
    };
  }, []);

  const updateField = (
    field: keyof InquiryForm,
    value: string,
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    setNotice('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Project inquiry from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project type: ${form.projectType}`,
      `Timeline: ${form.timeline}`,
      `Estimated budget: ${form.budget || 'Not provided'}`,
      '',
      'Project details:',
      form.details,
    ].join('\n');

    window.location.href = `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice(
      `Your email app should open with your inquiry. Send the email to complete it, or write to ${portfolioData.profile.email}.`,
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-neutral-900 selection:bg-[#3b66ff] selection:text-white">
      <div className="hero-bg-studio relative overflow-hidden">
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-6 sm:px-8 sm:pt-8 lg:px-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-tight text-white transition-colors hover:text-white/75 sm:text-sm"
          >
            <span className="font-sans">©</span>
            <span>Code by {portfolioData.profile.firstName}</span>
          </a>
          <a
            href="#inquiry"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white sm:text-sm"
          >
            Start a project <ArrowUpRight className="h-4 w-4" />
          </a>
        </header>

        <section className="mx-auto flex min-h-[68vh] w-full max-w-7xl flex-col justify-center px-6 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for new projects
            </div>

            <h1 className="text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Fast websites and custom web apps built for businesses and startups
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
              From high-converting business sites to full-stack web
              applications—built for speed, clean UX, and reliability.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://cal.com/induru-adeesha-jv3nfs/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#3b66ff] px-6 py-3 text-sm font-semibold text-white shadow-glow-blue transition-all hover:bg-[#2851eb] active:scale-[0.98]"
              >
                Book a 15-Min Call <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/94710334085?text=Hi%20Induru%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-colors hover:bg-white hover:text-neutral-900 active:scale-[0.98]"
              >
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </div>

      <main>
        <section
          id="services"
          className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12"
        >
          <div className="mb-10 max-w-2xl sm:mb-14">
            <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-[#3b66ff]">
              What I can build
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
              Practical solutions, built to last.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {services.map(({ title, description, icon: Icon }, index) => (
              <article
                key={title}
                className="group rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-xl sm:p-8"
              >
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3b66ff]/10 text-[#3b66ff] transition-colors group-hover:bg-[#3b66ff] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mb-3 block font-mono text-[11px] text-neutral-400">
                  0{index + 1} / SERVICE
                </span>
                <h3 className="text-lg font-bold leading-snug tracking-tight text-neutral-900 sm:text-xl">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#09090b] px-6 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
          <div className="pointer-events-none absolute left-1/2 top-1/4 h-80 w-[min(800px,90vw)] -translate-x-1/2 rounded-full bg-[#3b66ff]/10 blur-[140px]" />
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <div className="mb-10 max-w-2xl sm:mb-14">
              <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-[#6f8cff]">
                A thoughtful process
              </span>
              <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Built with care.
                <br className="hidden sm:block" /> Delivered with clarity.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="glass-card-dark flex gap-4 rounded-3xl p-5 sm:p-7"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3b66ff]/15 text-[#7892ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold tracking-tight text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="inquiry"
          className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:pt-4">
              <span className="mb-3 block font-mono text-xs font-semibold uppercase tracking-widest text-[#3b66ff]">
                Project inquiry
              </span>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl">
                Tell me what you&apos;re building.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Share a few details and I&apos;ll get back to you. Prefer a quick
                conversation?{' '}
                <a
                  href="https://cal.com/induru-adeesha-jv3nfs/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#3b66ff] underline underline-offset-4 hover:text-[#2851eb]"
                >
                  Book a 15-minute call
                </a>
                .
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm text-neutral-600">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-neutral-700">
                  <Check className="h-4 w-4" />
                </span>
                No pressure—just a clear conversation about your project.
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-neutral-800 bg-neutral-900 p-5 text-white shadow-2xl sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hire-name"
                    className="mb-2 block text-xs font-mono text-neutral-300"
                  >
                    Name <span className="text-[#8da2ff]">*</span>
                  </label>
                  <input
                    id="hire-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className={fieldClassName}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hire-email"
                    className="mb-2 block text-xs font-mono text-neutral-300"
                  >
                    Email <span className="text-[#8da2ff]">*</span>
                  </label>
                  <input
                    id="hire-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className={fieldClassName}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hire-project-type"
                    className="mb-2 block text-xs font-mono text-neutral-300"
                  >
                    Project Type <span className="text-[#8da2ff]">*</span>
                  </label>
                  <select
                    id="hire-project-type"
                    name="projectType"
                    required
                    value={form.projectType}
                    onChange={(event) =>
                      updateField('projectType', event.target.value)
                    }
                    className={`${fieldClassName} appearance-none`}
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    <option>Business Website</option>
                    <option>Custom Web App / MVP</option>
                    <option>Redesign &amp; Speed Upgrade</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hire-timeline"
                    className="mb-2 block text-xs font-mono text-neutral-300"
                  >
                    Timeline <span className="text-[#8da2ff]">*</span>
                  </label>
                  <select
                    id="hire-timeline"
                    name="timeline"
                    required
                    value={form.timeline}
                    onChange={(event) =>
                      updateField('timeline', event.target.value)
                    }
                    className={`${fieldClassName} appearance-none`}
                  >
                    <option value="" disabled>
                      Select a timeline
                    </option>
                    <option>ASAP</option>
                    <option>Within 1 month</option>
                    <option>1–3 months</option>
                    <option>Flexible</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="hire-budget"
                    className="mb-2 block text-xs font-mono text-neutral-300"
                  >
                    Estimated Budget{' '}
                    <span className="text-neutral-500">(optional)</span>
                  </label>
                  <input
                    id="hire-budget"
                    name="budget"
                    value={form.budget}
                    onChange={(event) =>
                      updateField('budget', event.target.value)
                    }
                    className={fieldClassName}
                    placeholder="Optional — e.g. LKR or USD range"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="hire-details"
                    className="mb-2 block text-xs font-mono text-neutral-300"
                  >
                    Project Details <span className="text-[#8da2ff]">*</span>
                  </label>
                  <textarea
                    id="hire-details"
                    name="details"
                    required
                    rows={5}
                    value={form.details}
                    onChange={(event) =>
                      updateField('details', event.target.value)
                    }
                    className={`${fieldClassName} resize-y`}
                    placeholder="What are you looking to build? Include any goals, features, or context that would help."
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p
                  role="status"
                  aria-live="polite"
                  className="max-w-sm text-xs leading-relaxed text-neutral-400"
                >
                  {notice ||
                    'Submitting opens your email app with the project details pre-filled.'}
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#3b66ff] px-5 py-2.5 text-sm font-semibold text-white shadow-glow-blue transition-all hover:bg-[#2851eb] active:scale-[0.98]"
                >
                  Send inquiry <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-[#3b66ff]">
                Quick FAQ
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                A few helpful details.
              </h2>
            </div>

            <div className="divide-y divide-neutral-200 border-y border-neutral-200">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-neutral-900 marker:content-none sm:text-lg">
                    {question}
                    <span className="text-xl font-normal text-[#3b66ff] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-3xl pt-3 text-sm leading-relaxed text-neutral-600">
                    {answer}
                  </p>
                </details>
              ))}
            </div>

            <a
              href="/"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 transition-colors hover:text-[#3b66ff]"
            >
              <ArrowUpRight className="h-4 w-4 rotate-[225deg]" />
              Back to portfolio
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
