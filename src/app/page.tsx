import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MoveRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { yogaStyles, poseOfTheDay } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');
  const poseImage = PlaceHolderImages.find(img => img.id === poseOfTheDay.id);
  const seatedPosesImage = PlaceHolderImages.find(img => img.id === 'seated-yoga-poses');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-4 px-4 md:gap-6">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Find Your Inner Zen
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Discover the transformative power of yoga. Strengthen your body, calm your mind, and connect with your inner self.
          </p>
          <Button asChild size="lg" className="group">
            <Link href="/flow-suggester">
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* What is Yoga Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">What is Yoga?</h2>
              <p className="text-muted-foreground text-lg">
                Yoga is a holistic practice that originated in ancient India. It combines physical postures (asanas), breathing techniques (pranayama), and meditation or relaxation. It's not just about flexibility; it's a path to overall well-being.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <MoveRight className="text-primary w-5 h-5" />
                  <span>Improves strength, balance, and flexibility.</span>
                </li>
                <li className="flex items-center gap-2">
                  <MoveRight className="text-primary w-5 h-5" />
                  <span>Reduces stress and promotes relaxation.</span>
                </li>
                <li className="flex items-center gap-2">
                  <MoveRight className="text-primary w-5 h-5" />
                  <span>Increases energy and vitality.</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {PlaceHolderImages.filter(img => img.id.startsWith('what-is-yoga-')).map(img => (
                  <Image
                    key={img.id}
                    src={img.imageUrl}
                    alt={img.description}
                    width={300}
                    height={300}
                    className="rounded-lg object-cover aspect-square shadow-lg"
                    data-ai-hint={img.imageHint}
                  />
                ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Pose of the Day */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center font-headline text-3xl md:text-4xl font-bold mb-8">Pose of the Day</h2>
            <Card className="overflow-hidden md:grid md:grid-cols-2 md:items-center shadow-xl">
              {poseImage && (
                <Image
                  src={poseImage.imageUrl}
                  alt={poseImage.description}
                  width={600}
                  height={400}
                  className="w-full h-64 md:h-full object-cover"
                  data-ai-hint={poseImage.imageHint}
                />
              )}
              <div className="p-6 md:p-8">
                <CardHeader className="p-0">
                  <CardTitle className="font-headline text-3xl">{poseOfTheDay.name}</CardTitle>
                  <CardDescription className="text-lg">{poseOfTheDay.sanskritName}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <p className="text-muted-foreground">{poseOfTheDay.tip}</p>
                  <Button asChild variant="link" className="px-0 group mt-4">
                    <Link href="/pose-analysis">
                      Analyze your pose
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Seated Yoga Poses Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Seated Poses for Flexibility</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-12">
              Explore a variety of seated postures designed to increase flexibility in your hips, hamstrings, and spine. These poses are great for all levels and can be done anywhere.
            </p>
            {seatedPosesImage && (
              <div className="max-w-5xl mx-auto">
                <Image
                  src={seatedPosesImage.imageUrl}
                  alt={seatedPosesImage.description}
                  width={1000}
                  height={600}
                  className="rounded-lg shadow-xl"
                  data-ai-hint={seatedPosesImage.imageHint}
                />
              </div>
            )}
        </div>
      </section>

      {/* Yoga Styles */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-headline text-3xl md:text-4xl font-bold mb-12">
            Explore Yoga Styles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {yogaStyles.map((style) => {
              const styleImage = PlaceHolderImages.find(img => img.id === style.id);
              return (
              <Card key={style.name} className="flex flex-col group overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {styleImage && (
                  <div className="overflow-hidden">
                    <Image
                      src={styleImage.imageUrl}
                      alt={styleImage.description}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={styleImage.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{style.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{style.description}</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
}
