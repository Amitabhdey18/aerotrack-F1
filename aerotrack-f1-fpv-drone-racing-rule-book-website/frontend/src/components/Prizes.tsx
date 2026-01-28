import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Medal, Award, Gift, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Prizes = () => {
  const prizes = [
    {
      icon: Trophy,
      position: '1st Place',
      prize: '₹25,000',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30',
      extras: ['Championship Trophy', 'Winner Certificate', 'Exclusive Merchandise']
    },
    {
      icon: Medal,
      position: '2nd Place',
      prize: '₹15,000',
      color: 'from-gray-400 to-gray-500',
      bgColor: 'bg-gray-400/10',
      borderColor: 'border-gray-400/30',
      extras: ['Runner-up Trophy', 'Certificate of Excellence', 'Event Merchandise']
    },
    {
      icon: Award,
      position: '3rd Place',
      prize: '₹10,000',
      color: 'from-orange-600 to-orange-700',
      bgColor: 'bg-orange-600/10',
      borderColor: 'border-orange-600/30',
      extras: ['Third Place Trophy', 'Certificate', 'Participation Kit']
    }
  ];

  const specialAwards = [
    'Fastest Lap Award: ₹5,000',
    'Best Rookie Pilot: ₹3,000',
    'Most Consistent Performer: ₹3,000',
    'Spirit of Racing Award: ₹2,000'
  ];

  const registrationUrl =
    'https://unstop.com/p/aerotrack-f1-fpv-drone-racing-competition-raj-kumar-goel-institute-of-technology-rkgit-ghaziabad-1623336?lb=xVIQ5sU&utm_medium=Share&utm_source=taranguj8820&utm_campaign=Competitions';

  return (
    <section id="prizes" className="py-20 relative overflow-hidden opacity-0">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      
      {/* Animated Trophy Icon */}
      <div className="absolute top-10 right-10 opacity-5 animate-pulse">
        <img
          src="/assets/generated/trophy-icon-transparent.dim_64x64.png"
          alt="Trophy"
          className="w-64 h-64 animate-float"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Prizes & Recognition</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto animate-pulse" />
            
            {/* Enhanced Prize Pool Display */}
            <div className="relative inline-block mt-6">
              <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse-glow" />
              <div className="relative px-8 py-4 rounded-2xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-2 border-primary/40 backdrop-blur-sm animate-glow">
                <div className="flex items-center justify-center gap-3">
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                  <p className="text-2xl md:text-3xl font-bold">
                    Total Prize Pool:{' '}
                    <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                      ₹ 2,25,000+
                    </span>
                  </p>
                  <Sparkles className="h-6 w-6 text-primary animate-pulse animation-delay-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Prizes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {prizes.map((prize, index) => (
              <Card
                key={index}
                className={`${prize.bgColor} backdrop-blur-sm ${prize.borderColor} hover:scale-105 transition-all duration-300 hover:shadow-glow-lg group relative overflow-hidden`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="text-center pb-4 relative z-10">
                  <div className="flex justify-center mb-4">
                    <div className={`p-6 rounded-full bg-gradient-to-br ${prize.color} shadow-lg group-hover:scale-110 transition-transform`}>
                      <prize.icon className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{prize.position}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4 relative z-10">
                  <div className={`text-4xl font-bold bg-gradient-to-r ${prize.color} bg-clip-text text-transparent`}>
                    {prize.prize}
                  </div>
                  <div className="pt-4 border-t border-border/50">
                    <ul className="space-y-2 text-sm text-foreground/80">
                      {prize.extras.map((extra, idx) => (
                        <li key={idx} className="flex items-center justify-center gap-2 hover:text-primary transition-colors">
                          <span className="text-primary">✓</span>
                          {extra}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Special Awards */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/30 transition-all hover:shadow-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl justify-center">
                <Gift className="h-6 w-6 text-primary animate-pulse" />
                Special Awards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specialAwards.map((award, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all hover:scale-105 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Award className="h-5 w-5 text-primary flex-shrink-0 group-hover:rotate-12 transition-transform" />
                    <span className="text-foreground/90 group-hover:text-primary transition-colors">{award}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Registration Info */}
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30 hover:border-primary/50 transition-all hover:shadow-glow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shimmer" />
            <CardContent className="p-8 text-center space-y-6 relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-3">Ready to Compete?</h3>
                <p className="text-foreground/90 text-lg mb-2">
                  Registration Fee: <span className="font-bold text-primary">₹500 per pilot</span>
                </p>
                <p className="text-muted-foreground">
                  Early bird discount available for registrations before February 28, 2026
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-glow-lg hover:shadow-glow-xl transition-all hover:scale-105 animate-pulse-glow relative overflow-hidden group"
                  onClick={() => window.open(registrationUrl, '_blank')}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Register on Unstop
                    <ExternalLink className="h-5 w-5" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                Limited slots available • First come, first served
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Prizes;
