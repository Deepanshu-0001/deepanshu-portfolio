'use client';

import {
  useEffect,
  useState,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BriefcaseBusiness,
  Download,
  Mail,
} from 'lucide-react';
import { LinkedInIcon } from '@/components/brand-icons';
import { siteConfig } from '@/data/site';
import { TrackedLink } from '@/components/client-shell';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(
    function rotateRoles() {
      if (reduceMotion) {
        return;
      }

      const interval = window.setInterval(function updateRole() {
        setRoleIndex(function nextIndex(index) {
          return (index + 1) % siteConfig.roles.length;
        });
      }, 2600);

      return function clearRoleRotation() {
        window.clearInterval(interval);
      };
    },
    [reduceMotion]
  );

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)]">
      <div className="tech-grid absolute inset-0 opacity-55" aria-hidden="true" />
      <div
        className="absolute -left-32 top-20 size-96 rounded-full bg-sky-500/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 bottom-0 size-96 rounded-full bg-red-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-shell relative grid min-h-[calc(100svh-4.5rem)] items-center gap-14 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            Entrepreneur · Developer · Founder
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="max-w-5xl text-balance text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl"
          >
            Building Digital Products,{' '}
            <span className="gradient-text">AI Solutions</span> and Growth
            Systems
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-7 max-w-3xl text-pretty text-lg leading-8 text-[var(--muted)] sm:text-xl"
          >
            I&apos;m Deepanshu Kumar Prajapati — an entrepreneur,
            technology professional and founder of Scallar IT Solution. I
            help businesses transform ideas into scalable websites,
            applications, automation systems and measurable digital growth.
          </motion.p>

          <div className="mt-6 min-h-8 text-lg font-semibold text-[var(--accent)]">
            <span className="sr-only">Professional role:</span>
            {siteConfig.roles[roleIndex]}
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/projects" className="btn-primary">
              View my work
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Book a consultation
            </Link>
          </motion.div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <TrackedLink
              href={siteConfig.resumePath}
              download
              eventName="resume_download"
              className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <Download className="size-4" aria-hidden="true" />
              Download resume
            </TrackedLink>

            <TrackedLink
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              eventName="linkedin_click"
              className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <LinkedInIcon className="size-4" />
              Connect on LinkedIn
            </TrackedLink>

            {siteConfig.email ? (
              <TrackedLink
                href={'mailto:' + siteConfig.email}
                eventName="email_click"
                className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                <Mail className="size-4" aria-hidden="true" />
                Send an email
              </TrackedLink>
            ) : null}
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            className="absolute inset-5 rounded-[3rem] bg-gradient-to-br from-sky-400/30 to-red-500/25 blur-2xl"
            aria-hidden="true"
          />
          <div className="glass relative overflow-hidden rounded-[2.5rem] p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-900">
              <Image
                src={siteConfig.profileImage}
                alt={siteConfig.profileAlt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
            {siteConfig.profileImage.includes('placeholder') ? (
              <p className="px-3 pb-2 pt-4 text-center text-xs leading-5 text-[var(--muted)]">
                Professional photo placeholder. Replace it using the
                instructions in README.md.
              </p>
            ) : null}
          </div>

          <div className="surface absolute -bottom-5 -left-4 hidden max-w-64 items-center gap-3 p-4 sm:flex">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-400/12 text-sky-400">
              <BriefcaseBusiness className="size-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold">
              Founder of Scallar IT Solution
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
