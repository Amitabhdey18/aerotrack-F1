import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, AlertTriangle, Wrench, Shield } from 'lucide-react';

const Instructions = () => {
  const requirements = [
    'FPV drone with working camera and video transmitter',
    'FPV goggles or monitor for piloting',
    'Fully charged batteries (minimum 2 packs recommended)',
    'Radio transmitter with minimum 4 channels',
    'Propeller guards (mandatory for safety)',
    'Spare propellers and basic repair tools',
    'Valid registration confirmation from Unstop'
  ];

  const safetyRules = [
    'All drones must pass pre-flight safety inspection',
    'Propeller guards are mandatory during all flights',
    'No flying outside designated racing area',
    'Immediate landing required when safety signal is given',
    'Pilots must maintain line of sight with spotter',
    'LiPo batteries must be stored in fireproof bags',
    'No modifications to drone during active competition rounds'
  ];

  const preparation = [
    'Arrive at least 1 hour before your scheduled heat',
    'Complete registration and receive your pilot number',
    'Attend mandatory safety briefing',
    'Test your equipment in the practice area',
    'Familiarize yourself with the course layout',
    'Ensure all batteries are fully charged',
    'Have backup equipment ready'
  ];

  return (
    <section id="instructions" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Instructions & Requirements</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
          </div>

          {/* Drone Requirements */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                Drone Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/90">{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Safety Regulations */}
          <Card className="bg-card/50 backdrop-blur-sm border-destructive/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-destructive/10">
                  <Shield className="h-6 w-6 text-destructive" />
                </div>
                Safety Regulations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                  <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground/90">
                    <strong className="text-destructive">Important:</strong> Violation of safety rules will result in immediate disqualification and potential ban from future events.
                  </p>
                </div>
                <ul className="space-y-3">
                  {safetyRules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-destructive mt-1 font-bold">▸</span>
                      <span className="text-foreground/90">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Pre-Event Preparation */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                Pre-Event Preparation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {preparation.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Instructions;
