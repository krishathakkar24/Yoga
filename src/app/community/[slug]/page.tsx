import { notFound } from 'next/navigation';
import Image from 'next/image';
import { communityArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = communityArticles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const articleImage = PlaceHolderImages.find((img) => img.id === article.id);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
       <Link href="/community" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Community
      </Link>
      
      <article>
        <header className="mb-8">
          <Badge variant="secondary" className="mb-2">{article.date}</Badge>
          <h1 className="font-headline text-4xl md:text-5xl font-bold leading-tight">{article.title}</h1>
          <p className="text-muted-foreground mt-2">By {article.author}</p>
        </header>

        {articleImage && (
          <Image
            src={articleImage.imageUrl}
            alt={articleImage.description}
            width={1200}
            height={600}
            className="w-full rounded-lg shadow-lg mb-8"
            data-ai-hint={articleImage.imageHint}
          />
        )}

        <div 
          className="prose prose-lg max-w-none" 
          dangerouslySetInnerHTML={{ __html: article.content }} 
        />
      </article>
    </div>
  );
}
