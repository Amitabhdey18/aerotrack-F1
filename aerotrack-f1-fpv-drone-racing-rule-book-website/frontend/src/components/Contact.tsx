import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const organizers = [
    {
      name: 'Tarun Gupta',
      role: 'Event Coordinator',
      phone: '+91 88208 XXXXX',
      email: 'tarun@pushpakclub.in'
    },
    {
      name: 'Priya Sharma',
      role: 'Technical Head',
      phone: '+91 98765 XXXXX',
      email: 'priya@pushpakclub.in'
    },
    {
      name: 'Rahul Verma',
      role: 'Safety Officer',
      phone: '+91 87654 XXXXX',
      email: 'rahul@pushpakclub.in'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Contact Us</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
            <p className="text-muted-foreground text-lg">
              Have questions? Get in touch with our team
            </p>
          </div>

          {/* Venue Information */}
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                Event Venue
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg mb-2">RKG Institute of Technology</h4>
                <p className="text-muted-foreground">
                  5th Km Stone, Delhi-Meerut Road<br />
                  Ghaziabad, Uttar Pradesh 201003<br />
                  India
                </p>
              </div>
              <div className="pt-4 border-t border-border/50">
                <p className="text-sm text-muted-foreground">
                  The event will be held at the institute's sports ground with dedicated racing tracks and spectator areas.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Organizers */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center flex items-center justify-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              Event Organizers
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {organizers.map((organizer, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                >
                  <CardContent className="p-6 space-y-4 text-center">
                    <div>
                      <h4 className="font-bold text-lg text-primary">{organizer.name}</h4>
                      <p className="text-sm text-muted-foreground">{organizer.role}</p>
                    </div>
                    <div className="space-y-2 pt-4 border-t border-border/50">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start gap-2 border-primary/30 hover:bg-primary/10"
                        onClick={() => window.open(`tel:${organizer.phone}`, '_self')}
                      >
                        <Phone className="h-4 w-4" />
                        <span className="text-sm">{organizer.phone}</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start gap-2 border-primary/30 hover:bg-primary/10"
                        onClick={() => window.open(`mailto:${organizer.email}`, '_self')}
                      >
                        <Mail className="h-4 w-4" />
                        <span className="text-sm truncate">{organizer.email}</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* General Contact */}
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30">
            <CardContent className="p-8 text-center space-y-4">
              <h3 className="text-xl font-bold text-primary">General Inquiries</h3>
              <p className="text-foreground/90">
                For general questions about the event, registration, or sponsorship opportunities:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                <Button
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10"
                  onClick={() => window.open('mailto:info@pushpakclub.in', '_self')}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  info@pushpakclub.in
                </Button>
                <Button
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10"
                  onClick={() => window.open('tel:+911234567890', '_self')}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  +91 123 456 7890
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
