import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { instructors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Search } from 'lucide-react';

export default function DirectoryPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Find an Instructor</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Connect with certified yoga instructors in your area or online.
        </p>
      </div>

      <div className="max-w-lg mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search by name, style, or location..." className="pl-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {instructors.map((instructor) => {
          const instructorImage = PlaceHolderImages.find((img) => img.id === instructor.id);
          return (
            <Card key={instructor.id} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 flex flex-col items-center">
                <Avatar className="w-24 h-24 mb-4 border-4 border-primary/20">
                  {instructorImage && (
                    <AvatarImage src={instructorImage.imageUrl} alt={instructor.name} data-ai-hint={instructorImage.imageHint}/>
                  )}
                  <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="font-headline text-xl font-semibold">{instructor.name}</h3>
                <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{instructor.location}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  {instructor.styles.map((style) => (
                    <Badge key={style} variant="outline">{style}</Badge>
                  ))}
                </div>
                <Button className="mt-6 w-full">View Profile</Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
