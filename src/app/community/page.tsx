import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { communityArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CommunityPage() {
  return (
    <div className="bg-secondary/50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Community & Resources</h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Explore articles on wellness, mindfulness, and personal stories from our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {communityArticles.map((article) => {
            const articleImage = PlaceHolderImages.find((img) => img.id === article.id);
            return (
              <Card key={article.id} className="flex flex-col group overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {articleImage && (
                  <div className="overflow-hidden">
                    <Link href={`/community/${article.slug}`} className="block">
                      <Image
                        src={articleImage.imageUrl}
                        alt={articleImage.description}
                        width={400}
                        height={250}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={articleImage.imageHint}
                      />
                    </Link>
                  </div>
                )}
                <CardHeader>
                  <Badge variant="secondary" className="mb-2 w-fit">{article.date}</Badge>
                  <CardTitle className="font-headline text-2xl leading-tight">
                    <Link href={`/community/${article.slug}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{article.excerpt}</p>
                </CardContent>
                <CardFooter>
                   <Link href={`/community/${article.slug}`} className="flex items-center text-sm font-semibold text-primary group-hover:underline">
                      Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
