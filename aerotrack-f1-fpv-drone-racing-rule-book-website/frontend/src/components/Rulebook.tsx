import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ExternalLink, CheckCircle2 } from 'lucide-react';

const Rulebook = () => {
  const majorRules = [
    'All participants must register before the deadline (10 February 2026)',
    'Drones must meet technical specifications: Weight ≤ 250g, Frame size 3-7 inch',
    'Battery configuration: 3S - 4S LiPo only',
    'Mandatory safety gear: Goggles, protective equipment for pilots',
    'Online qualifying round on 21 February 2026',
    'Race day format: Qualifying Heats, Elimination Rounds, Championship Finals',
    'Strict adherence to safety protocols and fair play guidelines',
    'Disqualification for rule violations or unsafe conduct'
  ];

  return (
    <section id="rulebook" className="py-20 relative opacity-0">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 mb-4 animate-pulse-glow">
              <FileText className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Competition Rulebook</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Essential guidelines and regulations for AEROTRACK F1 FPV Drone Racing Competition
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto animate-pulse" />
          </div>

          {/* Major Rules Summary */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow">
            <CardContent className="p-8 space-y-6">
              <h3 className="text-2xl font-bold text-center mb-6">Major Competition Guidelines</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {majorRules.map((rule, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-background/50 hover:bg-primary/5 transition-all group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <p className="text-sm text-foreground/90">{rule}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Download Full Rulebook */}
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Complete Rulebook</h3>
              <p className="text-muted-foreground">
                Download the full PDF rulebook for detailed competition rules, technical specifications, and safety guidelines
              </p>
            </div>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-glow-lg hover:shadow-glow-xl transition-all hover:scale-105 relative overflow-hidden group"
              onClick={() => window.open('/assets/Event_Brochure_.pdf', '_blank')}
            >
              <span className="relative z-10 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Download Full Rulebook (PDF)
                <ExternalLink className="h-5 w-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </Button>
          </div>

          {/* Important Notice */}
          <Card className="bg-accent/10 border-accent/30 hover:border-accent/50 transition-all">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-accent/20">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-accent">Important Notice</h4>
                  <p className="text-sm text-foreground/80">
                    All participants are required to read and understand the complete rulebook before registration. 
                    Failure to comply with any rule may result in disqualification from the competition.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Rulebook;
