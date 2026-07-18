import Link from 'next/link';
import {
  Mail,
  MapPin,
} from 'lucide-react';
import { LinkedInIcon } from '@/components/brand-icons';
import {
  navigation,
  projects,
  services,
  siteConfig,
} from '@/data/site';
import {
  BackToTop,
  TrackedLink,
} from '@/components/client-shell';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-slate-950 pb-24 pt-16 text-slate-200 sm:pb-10">
      <div className="container-shell">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-5">
          <div className="xl:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 font-bold">
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-red-500 text-sm font-black text-slate-950">
                DKP
              </span>
              Deepanshu Kumar Prajapati
            </Link>
            <p className="mt-5 max-w-md leading-7 text-slate-400">
              Entrepreneur, web developer, AI and automation enthusiast,
              digital marketing strategist and founder of Scallar IT
              Solution.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="size-4" aria-hidden="true" />
              India
            </p>
            <div className="mt-6 flex gap-2">
              <TrackedLink
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                eventName="linkedin_click"
                className="icon-button border-slate-700 bg-slate-900"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="size-5" />
              </TrackedLink>
              {siteConfig.email ? (
                <TrackedLink
                  href={'mailto:' + siteConfig.email}
                  eventName="email_click"
                  className="icon-button border-slate-700 bg-slate-900"
                  aria-label="Email"
                >
                  <Mail className="size-5" aria-hidden="true" />
                </TrackedLink>
              ) : null}
            </div>
          </div>

          <div>
            <h2 className="font-bold text-white">Navigation</h2>
            <ul className="mt-4 grid gap-3 text-sm text-slate-400">
              {navigation.slice(0, 7).map(function renderItem(item) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-sky-300">
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-white">Services</h2>
            <ul className="mt-4 grid gap-3 text-sm text-slate-400">
              {services.slice(0, 6).map(function renderService(service) {
                return <li key={service.slug}>{service.title}</li>;
              })}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-white">Featured work</h2>
            <ul className="mt-4 grid gap-3 text-sm text-slate-400">
              {projects
                .filter(function featured(project) {
                  return project.featured;
                })
                .slice(0, 5)
                .map(function renderProject(project) {
                  return (
                    <li key={project.slug}>
                      <Link
                        href={'/projects/' + project.slug}
                        className="hover:text-sky-300"
                      >
                        {project.name}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-slate-800 pt-7 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} Deepanshu Kumar Prajapati. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-200">
              Terms
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-200">
              Sitemap
            </Link>
            <Link href="/rss.xml" className="hover:text-slate-200">
              RSS
            </Link>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
