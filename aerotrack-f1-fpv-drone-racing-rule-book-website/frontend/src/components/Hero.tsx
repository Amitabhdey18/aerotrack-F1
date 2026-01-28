import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const Hero = () => {
  const registrationUrl =
    'https://unstop.com/p/aerotrack-f1-fpv-drone-racing-competition-raj-kumar-goel-institute-of-technology-rkgit-ghaziabad-1623336?lb=xVIQ5sU&utm_medium=Share&utm_source=taranguj8820&utm_campaign=Competitions';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <img
          src="/assets/generated/hero-drone.dim_1200x600.png"
          alt="Drone Racing"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Animated Racing Pattern */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="/assets/generated/racing-pattern.dim_800x400.png"
            alt="Racing Pattern"
            className="w-full h-full object-cover animate-pulse"
          />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          {/* Pushpak Logo */}
          <div className="flex justify-center mb-4">
            <img
              src="/assets/generated/pushpak-logo-transparent.dim_200x200.png"
              alt="Pushpak Logo"
              className="h-24 w-24 object-contain animate-in zoom-in duration-700"
            />
          </div>

          {/* Event Badge */}
          <div className="inline-block">
            <div className="px-6 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm animate-pulse-glow">
              <p className="text-primary font-semibold text-sm tracking-wider">
                PUSHPAK – THE FLYING CLUB PRESENTS
              </p>
            </div>
          </div>

          {/* Main Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                AEROTRACK F1
              </span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-foreground/90">
              FPV Drone Racing Competition
            </h2>
          </div>

          {/* Event Details with Animated Icons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/assets/generated/calendar-icon-neon.dim_64x64.png"
                  alt="Calendar"
                  className="h-8 w-8 animate-float"
                />
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
              </div>
              <span className="text-lg font-medium group-hover:text-primary transition-colors">
                18 March 2026
              </span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-primary/50 animate-pulse" />
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/assets/generated/clock-icon-neon.dim_64x64.png"
                  alt="Clock"
                  className="h-8 w-8 animate-float animation-delay-200"
                />
                <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full animate-pulse animation-delay-200" />
              </div>
              <span className="text-lg font-medium group-hover:text-primary transition-colors">
                10:00 AM Onwards
              </span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-primary/50 animate-pulse" />
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/assets/generated/location-icon-neon.dim_64x64.png"
                  alt="Location"
                  className="h-8 w-8 animate-float animation-delay-400"
                />
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse animation-delay-400" />
              </div>
              <span className="text-lg font-medium group-hover:text-primary transition-colors">
                RKGIT, Ghaziabad
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-glow-lg hover:shadow-glow-xl transition-all hover:scale-105 animate-pulse-glow relative overflow-hidden group"
              onClick={() => window.open(registrationUrl, '_blank')}
            >
              <span className="relative z-10 flex items-center gap-2">
                Register Now
                <ExternalLink className="h-5 w-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/30 hover:bg-primary/10 px-8 py-6 text-lg hover:border-primary/60 transition-all hover:scale-105"
              onClick={() => {
                const element = document.getElementById('overview');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              View Rulebook
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-primary/50 rounded-full mx-auto flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
