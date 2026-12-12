import { youtubeUrl } from '@/lib/brand';
import {
  BriefcaseBusinessIcon,
  Code2Icon,
  MessageCircleIcon,
  RadioIcon,
  SendIcon,
  SquarePlayIcon,
} from 'lucide-react';

export const SocialProviderLinks = {
  LinkedIn: 'https://www.linkedin.com/in/anthonyphumphreys',
  GitHub: 'https://github.com/anthonyhumphreys',
  Twitter: 'https://twitter.com/aphumphreys',
  Discord: 'https://discord.gg/PAaPFVKbaF',
  Twitch: 'https://www.twitch.tv/anthonyhumphreys',
  YouTube: youtubeUrl,
};

const socialIcons = {
  LinkedIn: BriefcaseBusinessIcon,
  Twitter: SendIcon,
  GitHub: Code2Icon,
  Discord: MessageCircleIcon,
  Twitch: RadioIcon,
  YouTube: SquarePlayIcon,
};

export function SocialButton({ channel }: { channel: keyof typeof SocialProviderLinks }) {
  const Icon = socialIcons[channel];

  return (
    <a
      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary hover:underline"
      href={SocialProviderLinks[channel]}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon className="size-4" aria-hidden="true" />
      {channel}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

export function SocialButtons() {
  return (
    <div className="flex flex-wrap gap-x-5">
      {Object.keys(SocialProviderLinks).map((channel) => (
        <SocialButton key={channel} channel={channel as keyof typeof SocialProviderLinks} />
      ))}
    </div>
  );
}
