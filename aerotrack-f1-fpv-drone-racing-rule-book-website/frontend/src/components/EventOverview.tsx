import { Zap, Trophy, Users, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const EventOverview = () => {
  const highlights = [
    {
      icon: Zap,
      title: 'High-Speed Racing',
      description: 'Experience the thrill of FPV drone racing at breakneck speeds'
    },
    {
      icon: Trophy,
      title: 'Competitive Format',
      description: 'Multiple rounds with elimination and championship stages'
    },
    {
      icon: Users,
      title: 'Open to All',
      description: 'Individual and team categories for all skill levels'
    },
    {
      icon: Target,
      title: 'Precision Flying',
      description: 'Test your piloting skills through challenging courses'
    }
  ];

  return (
    <section id="overview" className="py-20 relative opacity-0">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Event Overview</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto animate-pulse" />
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-glow hover:-translate-y-1 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all group-hover:scale-110 group-hover:rotate-3">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Description */}
          <div className="prose prose-invert max-w-none">
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20 hover:border-primary/30 transition-all">
              <CardContent className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-4">About AEROTRACK F1</h3>
                  <p className="text-foreground/90 leading-relaxed">
                    AEROTRACK F1 is the premier FPV (First Person View) drone racing competition organized by 
                    <strong className="text-primary"> Pushpak – The Flying Club</strong> at RKG Institute of Technology. 
                    This high-octane event brings together drone racing enthusiasts, pilots, and technology lovers 
                    for an unforgettable experience of speed, precision, and aerial mastery.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-primary mb-3">Competition Format</h4>
                  <p className="text-foreground/90 leading-relaxed">
                    Participants will compete through multiple rounds including <strong>Qualifying Heats</strong>, 
                    <strong> Elimination Rounds</strong>, and the ultimate <strong>Championship Finals</strong>. 
                    Each round is designed to test different aspects of drone piloting skills, from raw speed 
                    to technical precision and strategic racing.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-primary mb-3">What to Expect</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li className="flex items-start gap-2 hover:text-primary transition-colors">
                      <span className="text-primary mt-1">▸</span>
                      <span>Professionally designed racing tracks with challenging obstacles</span>
                    </li>
                    <li className="flex items-start gap-2 hover:text-primary transition-colors">
                      <span className="text-primary mt-1">▸</span>
                      <span>Real-time FPV racing experience with immersive goggles</span>
                    </li>
                    <li className="flex items-start gap-2 hover:text-primary transition-colors">
                      <span className="text-primary mt-1">▸</span>
                      <span>Competitive atmosphere with skilled pilots from across the region</span>
                    </li>
                    <li className="flex items-start gap-2 hover:text-primary transition-colors">
                      <span className="text-primary mt-1">▸</span>
                      <span>Exciting prizes and recognition for top performers</span>
                    </li>
                    <li className="flex items-start gap-2 hover:text-primary transition-colors">
                      <span className="text-primary mt-1">▸</span>
                      <span>Networking opportunities with drone racing community</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventOverview;
