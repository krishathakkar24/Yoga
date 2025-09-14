
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { yogaRetreats } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, MapPin, Wallet } from 'lucide-react';

export default function RetreatsPage() {
  return (
    <div className="bg-secondary/50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Retreats & Workshops</h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
            Immerse yourself in transformative experiences. Join our exclusive retreats and workshops to deepen your practice and connect with the community.
          </p>
        </div>

        <div className="space-y-12">
          {yogaRetreats.map((retreat) => {
            const retreatImage = PlaceHolderImages.find((img) => img.id === retreat.id);
            return (
              <Card key={retreat.id} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 md:grid md:grid-cols-3">
                <div className="md:col-span-1 overflow-hidden">
                  {retreatImage && (
                    <Image
                      src={retreatImage.imageUrl}
                      alt={retreatImage.description}
                      width={600}
                      height={400}
                      className="w-full h-64 md:h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={retreatImage.imageHint}
                    />
                  )}
                </div>
                <div className="md:col-span-2">
                  <CardHeader>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {retreat.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                    </div>
                    <CardTitle className="font-headline text-3xl">{retreat.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary"/>
                            <span>{retreat.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary"/>
                            <span>{retreat.location}</span>
                        </div>
                         <div className="flex items-center gap-2">
                            <Wallet className="w-5 h-5 text-primary"/>
                            <span>${retreat.price}</span>
                        </div>
                    </div>
                    <p className="text-muted-foreground">{retreat.description}</p>
                    <h4 className="font-semibold text-foreground mt-4 mb-2">Itinerary:</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                        {retreat.itinerary.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button size="lg">Book Your Spot</Button>
                  </CardFooter>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
