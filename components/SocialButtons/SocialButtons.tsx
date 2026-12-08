import { buttonVariants } from '@/components/ui/button';
import { youtubeUrl } from '@/lib/brand';
import { cn } from '@/lib/utils';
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
      className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'w-full sm:w-auto')}
      href={SocialProviderLinks[channel]}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon data-icon="inline-start" aria-hidden="true" />
      {channel}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

export function SocialButtons() {
  return (
    <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:justify-center">
      {Object.keys(SocialProviderLinks).map((channel) => (
        <SocialButton key={channel} channel={channel as keyof typeof SocialProviderLinks} />
      ))}
    </div>
  );
}
