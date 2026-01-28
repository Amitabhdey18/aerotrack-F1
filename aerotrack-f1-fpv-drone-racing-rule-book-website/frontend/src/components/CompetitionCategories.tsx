import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CompetitionCategories = () => {
  const categories = [
    {
      id: 'round-1',
      title: 'Round 1: Qualifying Heats',
      badge: 'Time Trial',
      description: 'Initial qualification round to determine the fastest pilots',
      details: [
        {
          subtitle: 'Format',
          content: 'Individual time trials on a standardized course with multiple gates and obstacles.'
        },
        {
          subtitle: 'Objective',
          content: 'Complete the course in the shortest time possible while passing through all designated gates.'
        },
        {
          subtitle: 'Rules',
          content: 'Each pilot gets 3 attempts. Best time counts. Missing a gate adds 5-second penalty. Crashing requires restart from last checkpoint.'
        },
        {
          subtitle: 'Advancement',
          content: 'Top 16 pilots with the fastest times advance to Round 2.'
        }
      ]
    },
    {
      id: 'round-2',
      title: 'Round 2: Head-to-Head Elimination',
      badge: 'Knockout',
      description: 'Direct competition between pilots in bracket-style racing',
      details: [
        {
          subtitle: 'Format',
          content: '1v1 races in a bracket tournament. Pilots race simultaneously on parallel tracks.'
        },
        {
          subtitle: 'Objective',
          content: 'Beat your opponent by completing the course faster or forcing them to crash.'
        },
        {
          subtitle: 'Rules',
          content: 'Best of 3 races per matchup. Winner advances, loser is eliminated. Contact between drones results in re-race.'
        },
        {
          subtitle: 'Advancement',
          content: 'Winners of each matchup advance through quarterfinals and semifinals to reach the finals.'
        }
      ]
    },
    {
      id: 'round-3',
      title: 'Round 3: Championship Finals',
      badge: 'Grand Final',
      description: 'The ultimate showdown for the championship title',
      details: [
        {
          subtitle: 'Format',
          content: 'Top 4 pilots compete in a multi-lap race on the championship course.'
        },
        {
          subtitle: 'Objective',
          content: 'Complete the most laps in the allocated time (5 minutes) or be the first to complete 10 laps.'
        },
        {
          subtitle: 'Rules',
          content: 'All pilots start simultaneously. Lap only counts if all gates are passed correctly. Crashes require pit restart with 10-second penalty.'
        },
        {
          subtitle: 'Winning Criteria',
          content: 'Pilot with most completed laps wins. In case of tie, fastest total time determines winner.'
        }
      ]
    }
  ];

  return (
    <section id="categories" className="py-20 relative opacity-0">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-primary/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Competition Format</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto animate-pulse" />
            <p className="text-muted-foreground text-lg">
              Three rounds of intense competition to crown the champion
            </p>
          </div>

          {/* Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {categories.map((category, index) => (
              <AccordionItem
                key={category.id}
                value={category.id}
                className="border border-primary/20 rounded-lg overflow-hidden bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all hover:shadow-glow"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline group">
                  <div className="flex items-center gap-4 text-left">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {category.title}
                        </h3>
                        <Badge variant="outline" className="border-primary/50 text-primary group-hover:bg-primary/10 transition-colors">
                          {category.badge}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4 pt-4">
                    {category.details.map((detail, idx) => (
                      <Card key={idx} className="bg-background/50 border-primary/10 hover:border-primary/30 transition-all">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-primary mb-2">{detail.subtitle}</h4>
                          <p className="text-foreground/80 leading-relaxed">{detail.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default CompetitionCategories;
