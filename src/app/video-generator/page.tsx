'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateVideo } from '@/ai/flows/generate-video-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader, Sparkles, Video } from 'lucide-react';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please describe the video you want to create in at least 10 characters.'),
});

export default function VideoGeneratorPage() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setVideoUrl(null);
    try {
      const result = await generateVideo(values);
      setVideoUrl(result.videoUrl);
      toast({
        title: 'Video Generated!',
        description: 'Your video has been successfully created.',
      });
    } catch (error) {
      console.error('Error generating video:', error);
      toast({
        title: 'Video Generation Failed',
        description: 'Could not generate the video. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Homepage Video Generator</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Create short, animated videos for your homepage using AI. Describe what you want to see, and let the AI bring it to life.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-start">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Video Prompt</CardTitle>
            <CardDescription>Describe the video you want to create.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Video description</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 'A majestic dragon soaring over a mystical forest'"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader className="animate-spin mr-2" />
                  ) : (
                    <Sparkles className="mr-2" />
                  )}
                  Generate Video
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="space-y-8">
            {isLoading && (
                 <Card className="shadow-lg">
                    <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px] text-muted-foreground">
                        <Loader className="w-10 h-10 animate-spin mb-4" />
                        <p>Generating your video... This may take a minute.</p>
                    </CardContent>
                 </Card>
            )}

            {videoUrl && (
              <Card className="shadow-lg animate-in fade-in-50">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Generated Video</CardTitle>
                </CardHeader>
                <CardContent>
                  <video src={videoUrl} controls autoPlay loop className="w-full rounded-md" />
                   <p className="text-xs text-muted-foreground mt-2">Right-click the video and select 'Save video as...' to download it.</p>
                </CardContent>
              </Card>
            )}

            {!isLoading && !videoUrl && (
                <Card className="shadow-lg border-dashed">
                    <CardContent className="p-6 flex flex-col items-center justify-center min-h-[300px] text-center text-muted-foreground">
                        <Video className="w-10 h-10 mb-4" />
                        <p>Your generated video will appear here.</p>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
