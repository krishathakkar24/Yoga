
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { instructors, classSchedule } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Search, Clock, Calendar, Sparkles, Flame, Zap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function DirectoryPage() {
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  return (
    <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Class Schedule & Instructors</h1>
          <p className="text-lg text-muted-foreground mt-2">Find and book your next class or connect with an instructor.</p>
        </div>

      {/* Stats Section */}
      <section className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Your Practice Streak</CardTitle>
                    <Flame className="w-5 h-5 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">12 Days</div>
                    <p className="text-xs text-muted-foreground">Keep it up! Consistency is key.</p>
                </CardContent>
            </Card>
             <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Recent Session Summary</CardTitle>
                    <Zap className="w-5 h-5 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">250 kcal</div>
                    <p className="text-xs text-muted-foreground">From your 60-minute Vinyasa flow</p>
                </CardContent>
            </Card>
        </div>
      </section>

      {/* Weekly Class Schedule Section */}
      <section className="mb-20">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-8">Weekly Class Schedule</h2>
        <Tabs defaultValue="Monday" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-7 mb-6">
            {daysOfWeek.map(day => (
              <TabsTrigger key={day} value={day}>{day}</TabsTrigger>
            ))}
          </TabsList>
          {daysOfWeek.map(day => (
            <TabsContent key={day} value={day}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classSchedule
                  .filter(c => c.dayOfWeek === day)
                  .map(classInfo => {
                    const instructor = instructors.find(i => i.id === classInfo.instructorId);
                    return (
                      <Card key={classInfo.id} className="shadow-md">
                        <CardHeader>
                          <CardTitle className="font-headline text-xl">{classInfo.className}</CardTitle>
                          <p className="text-sm text-primary font-semibold">{classInfo.style}</p>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{classInfo.time}</span>
                          </div>
                          {instructor && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              <span>with {instructor.name}</span>
                            </div>
                          )}
                           <Button className="w-full mt-2">Book Now</Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                 {classSchedule.filter(c => c.dayOfWeek === day).length === 0 && (
                    <div className="md:col-span-2 lg:col-span-3 text-center text-muted-foreground py-10">
                        No classes scheduled for {day}.
                    </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Subscription Section */}
      <section className="mb-20">
        <Card className="bg-primary/10 border-primary/20 text-center p-8 md:p-12 shadow-lg">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Unlock Your Full Potential</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Subscribe to YogaZen Premium to get exclusive access to live classes, personalized plans, and our full library of guided meditations.
          </p>
          <Button size="lg" className="mt-6" asChild>
            <Link href="/pricing">View Plans</Link>
          </Button>
        </Card>
      </section>

       <div className="text-center mb-12">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">Find an Instructor</h2>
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
