import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, AlertCircle, Scale } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const Rules = () => {
  const generalRules = [
    'All participants must be registered through Unstop platform',
    'Participants must be present 30 minutes before their scheduled heat',
    'Each pilot is responsible for their own equipment and safety',
    'Organizers reserve the right to modify rules if necessary for safety',
    'All decisions made by race officials are final',
    'Pilots must follow instructions from race marshals at all times',
    'Unsportsmanlike conduct will not be tolerated'
  ];

  const disqualificationCriteria = [
    {
      title: 'Equipment Violations',
      items: [
        'Drone exceeds weight limit (>250g)',
        'Using prohibited frequencies or power levels',
        'Failure to pass pre-flight safety inspection',
        'Removing mandatory safety equipment (propeller guards)'
      ]
    },
    {
      title: 'Racing Violations',
      items: [
        'Intentional interference with other pilots',
        'Flying outside designated racing boundaries',
        'Ignoring safety signals or marshal instructions',
        'Starting before the official start signal'
      ]
    },
    {
      title: 'Conduct Violations',
      items: [
        'Aggressive or unsportsmanlike behavior',
        'Tampering with other participants equipment',
        'Providing false information during registration',
        'Being under the influence of alcohol or drugs'
      ]
    }
  ];

  return (
    <section id="rules" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Rules & Regulations</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
          </div>

          {/* General Rules */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                General Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {generalRules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary mt-1 font-bold">▸</span>
                    <span className="text-foreground/90">{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Warning Alert */}
          <Alert className="border-destructive/50 bg-destructive/10">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <AlertDescription className="text-foreground/90">
              <strong className="text-destructive">Warning:</strong> Any violation of the rules below will result in immediate disqualification from the competition. Serious violations may lead to a ban from future events.
            </AlertDescription>
          </Alert>

          {/* Disqualification Criteria */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">Disqualification Criteria</h3>
            
            {disqualificationCriteria.map((category, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-destructive/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="p-2 rounded-lg bg-destructive/10">
                      <XCircle className="h-5 w-5 text-destructive" />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-destructive mt-1">✕</span>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Fair Play Notice */}
          <Card className="bg-primary/5 border-primary/30">
            <CardContent className="p-6 text-center">
              <h4 className="text-xl font-bold text-primary mb-3">Fair Play Commitment</h4>
              <p className="text-foreground/90 leading-relaxed">
                AEROTRACK F1 is committed to providing a fair, safe, and enjoyable competition for all participants. 
                We expect all pilots to compete with integrity, respect fellow competitors, and uphold the spirit of drone racing.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Rules;
