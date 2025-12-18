import { Mail } from 'lucide-react';
import { env } from '@/lib/env';
import Container from '@/components/container';

const companyName = env.NEXT_PUBLIC_SITE_NAME || 'Mim Watson';

const pageLinks = [
  { text: 'How It Works', href: '#how-it-works' },
  { text: 'Social Proof', href: '#social-proof' },
  { text: 'Our Approach', href: '#about-approach' },
  { text: 'FAQ', href: '#faq' },
];

const contactInfo = [
  { icon: Mail, text: 'Book a Strategy Call', href: '#final-cta' },
];

export default function Footer4Col() {
  return (
    <footer className="relative mt-16 w-full place-self-end rounded-t-xl bg-gradient-to-b from-background via-background to-muted/30">
      {/* Subtle green accent gradient overlay */}
      <div className="absolute inset-0 rounded-t-xl bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
      <Container className="relative z-10 pt-16 pb-6 lg:pt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <div className="text-primary flex justify-center gap-2 sm:justify-start">
              <span className="text-2xl font-semibold">
                {companyName}
              </span>
            </div>

            <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">
              I help B2B founders turn YouTube into a predictable inbound sales channel
              without chasing views, posting daily, or running ads.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-2">
            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Quick Links</p>
              <ul className="mt-8 space-y-4 text-sm">
                {pageLinks.map(({ text, href }) => (
                  <li key={text}>
                    <a
                      className="text-secondary-foreground/70 hover:text-foreground transition"
                      href={href}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Get Started</p>
              <ul className="mt-8 space-y-4 text-sm">
                {contactInfo.map(({ icon: Icon, text, href }) => (
                  <li key={text}>
                    <a
                      className="flex items-center justify-center gap-1.5 sm:justify-start text-secondary-foreground/70 hover:text-foreground transition"
                      href={href}
                    >
                      <Icon className="text-primary size-5 shrink-0" />
                      <span>{text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-6">
          <div className="text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-sm">
              <span className="block sm:inline">All rights reserved.</span>
            </p>

            <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
              &copy; 2025 {companyName}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

