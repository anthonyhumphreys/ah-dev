import { SocialProviderLinks } from '@/components/SocialButtons/SocialButtons';
import { ArrowUpRightIcon } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Anthony Humphreys about independent projects, open-source work and professional enquiries.',
};

const socialLinks = [
  {
    name: 'LinkedIn',
    handle: 'Anthony Humphreys',
    description: 'Send a message or a connection request.',
  },
  {
    name: 'GitHub',
    handle: '@anthonyhumphreys',
    description: 'Report a bug or suggest a change to one of my projects.',
  },
  {
    name: 'Twitter',
    handle: '@aphumphreys',
    description: 'Ask a quick question or share a link.',
  },
  {
    name: 'Discord',
    handle: 'Community invite',
    description: 'Join the community to discuss a project.',
  },
  {
    name: 'Twitch',
    handle: 'anthonyhumphreys',
    description: 'Watch me code live and ask questions in chat.',
  },
] as const;

export default function Contact() {
  return (
    <main
      id="main-content"
      className="mx-auto w-[calc(100%-2rem)] max-w-4xl py-10 md:w-[calc(100%-3rem)] md:py-16"
    >
      <h1 className="page-title">Contact</h1>
      <p className="mt-5 max-w-prose text-lg leading-relaxed md:text-xl">
        You can reach me here about independent projects, roles and collaborations.
      </p>
      <p className="mt-3 max-w-prose leading-7 text-muted-foreground">
        For university work, please use Lancaster University&apos;s official contact or support
        channels.
      </p>
      <ul aria-label="Contact channels" className="mt-8 divide-y border-y md:mt-12">
        {socialLinks.map(({ name, handle, description }) => (
          <li key={name}>
            <a
              href={SocialProviderLinks[name]}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 md:grid-cols-[16rem_1fr_auto] md:py-6"
            >
              <span>
                <span className="block text-xl font-semibold tracking-tight text-primary underline decoration-primary/35 underline-offset-4 group-hover:decoration-current">
                  {name}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{handle}</span>
              </span>
              <span className="col-start-1 text-pretty leading-7 md:col-auto">{description}</span>
              <ArrowUpRightIcon
                aria-hidden="true"
                className="col-start-2 row-start-1 size-5 text-primary md:col-start-3"
              />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
