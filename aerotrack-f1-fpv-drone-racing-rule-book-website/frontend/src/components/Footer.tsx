import { Heart, ExternalLink } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX, SiLinkedin } from 'react-icons/si';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const socialLinks = [
    { icon: SiFacebook, url: 'https://facebook.com', label: 'Facebook' },
    { icon: SiInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: SiX, url: 'https://x.com', label: 'X (Twitter)' },
    { icon: SiLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' }
  ];

  return (
    <footer className="relative border-t border-primary/20 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/pushpak-logo-transparent.dim_200x200.png"
                alt="Pushpak Logo"
                className="h-12 w-12 object-contain"
              />
              <div>
                <h3 className="font-bold text-primary">Pushpak</h3>
                <p className="text-xs text-muted-foreground">The Flying Club</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Pioneering drone technology and FPV racing excellence at RKG Institute of Technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-primary">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Button
                variant="link"
                className="justify-start h-auto p-0 text-muted-foreground hover:text-primary"
                onClick={() => window.open('https://nexgen.rkgitedu.in', '_blank')}
              >
                NexGen RKGIT
                <ExternalLink className="ml-1 h-3 w-3" />
              </Button>
              <Button
                variant="link"
                className="justify-start h-auto p-0 text-muted-foreground hover:text-primary"
                onClick={() => window.open('https://rkgit.edu.in', '_blank')}
              >
                RKG Group of Institutions
                <ExternalLink className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="font-bold text-primary">Follow Us</h3>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="icon"
                  className="border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                  onClick={() => window.open(social.url, '_blank')}
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p className="flex items-center gap-1">
              © 2025. Built with{' '}
              <Heart className="h-4 w-4 text-destructive fill-destructive inline" /> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-semibold"
              >
                caffeine.ai
              </a>
            </p>
            <p>
              Organized by <span className="text-primary font-semibold">Pushpak – The Flying Club</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
