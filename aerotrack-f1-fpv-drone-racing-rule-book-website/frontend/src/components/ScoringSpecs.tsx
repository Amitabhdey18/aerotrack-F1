import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gauge, Weight, Zap, Radio, Timer, Award } from 'lucide-react';

const ScoringSpecs = () => {
  const specs = [
    {
      icon: Weight,
      title: 'Weight Limit',
      value: '≤ 250g',
      description: 'Maximum drone weight including battery'
    },
    {
      icon: Gauge,
      title: 'Frame Size',
      value: '3-5 inch',
      description: 'Propeller diameter range'
    },
    {
      icon: Zap,
      title: 'Battery',
      value: '3S - 4S LiPo',
      description: 'Recommended battery configuration'
    },
    {
      icon: Radio,
      title: 'Frequency',
      value: '5.8 GHz',
      description: 'Video transmission frequency'
    }
  ];

  const scoringRules = [
    {
      icon: Timer,
      title: 'Time-Based Scoring',
      points: [
        'Fastest lap time: 100 points',
        'Each second slower: -5 points',
        'Gate penalty (missed): -25 points',
        'Crash penalty: -15 points'
      ]
    },
    {
      icon: Award,
      title: 'Performance Bonuses',
      points: [
        'Clean run (no penalties): +20 points',
        'Fastest qualifying time: +30 points',
        'Consecutive clean laps: +10 points each',
        'Championship win: +100 points'
      ]
    }
  ];

  return (
    <section id="specs" className="py-20 relative opacity-0">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Drone Specifications</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto animate-pulse" />
          </div>

          {/* Drone Specifications */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8">Technical Requirements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {specs.map((spec, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-glow hover:-translate-y-2 group text-center"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all group-hover:scale-110 group-hover:rotate-12">
                      <spec.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">{spec.title}</h4>
                      <p className="text-2xl font-bold text-primary mb-2">{spec.value}</p>
                      <p className="text-sm text-muted-foreground">{spec.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Drone Specs Image */}
          <div className="flex justify-center">
            <Card className="bg-card/30 backdrop-blur-sm border-primary/20 overflow-hidden max-w-2xl hover:border-primary/40 transition-all hover:shadow-glow">
              <CardContent className="p-0">
                <img
                  src="/assets/generated/drone-specs.dim_600x400.png"
                  alt="Drone Specifications Diagram"
                  className="w-full h-auto hover:scale-105 transition-transform duration-500"
                />
              </CardContent>
            </Card>
          </div>

          {/* Scoring System */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8">Scoring System</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {scoringRules.map((rule, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all hover:shadow-glow"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <rule.icon className="h-6 w-6 text-primary" />
                      </div>
                      {rule.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {rule.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 hover:text-primary transition-colors">
                          <span className="text-primary mt-1 font-bold">▸</span>
                          <span className="text-foreground/90">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScoringSpecs;
