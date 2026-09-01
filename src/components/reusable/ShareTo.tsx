import Image from "next/image";

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/your-page",
    icon: "/images/shared/social/linkedin-glyph.svg",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/your-page",
    icon: "/images/shared/social/facebook-glyph.svg",
  },
  { name: "X", href: "https://x.com/your-page", icon: "/images/shared/social/x-glyph.svg" },
  {
    name: "YouTube",
    href: "https://youtube.com/@your-page",
    icon: "/images/shared/social/youtube-glyph.svg",
  },
];

export default function ShareTo({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-secondary-nestsms mb-2 text-sm">Share to</p>
      <div className="flex items-center gap-2">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="bg-secondary-nestsms flex h-9 w-9 items-center justify-center rounded-sm transition-opacity hover:opacity-80"
          >
            <Image src={social.icon} alt={social.name} width={20} height={20} />
          </a>
        ))}
      </div>
    </div>
  );
}
