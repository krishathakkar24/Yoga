'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestYogaFlows } from '@/ai/flows/suggest-yoga-flows-based-on-user-goals';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader, Sparkles } from 'lucide-react';

const formSchema = z.object({
  goals: z.string().min(10, 'Please describe your goals in at least 10 characters.'),
});

type Suggestion = {
  suggestedFlow: string;
  guidedMeditations: string;
};

export default function FlowSuggesterPage() {
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      goals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestYogaFlows(values);
      setSuggestion(result);
    } catch (error) {
      console.error('Error suggesting yoga flows:', error);
      toast({
        title: 'Suggestion Failed',
        description: 'Could not get suggestions from the AI. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Find Your Flow</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Tell us your goals, and our AI will suggest a personalized yoga flow and guided meditations just for you.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-start">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Your Goals</CardTitle>
            <CardDescription>What do you want to achieve with your practice?</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="goals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>My goals are...</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'reduce stress and improve flexibility', 'build core strength', 'find better sleep'"
                          className="min-h-[120px]"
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
                  Suggest a Flow
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="space-y-8">
            {isLoading && (
                 <Card className="shadow-lg">
                    <CardContent className="p-6 flex flex-col items-center justify-center min-h-[200px] text-muted-foreground">
                        <Loader className="w-10 h-10 animate-spin mb-4" />
                        <p>Generating your personalized flow...</p>
                    </CardContent>
                 </Card>
            )}

            {suggestion && (
                <>
                <Card className="shadow-lg animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
                    <CardHeader>
                    <CardTitle className="font-headline text-2xl">Suggested Yoga Flow</CardTitle>
                    <CardDescription>{suggestion.suggestedFlow}</CardDescription>
                    </CardHeader>
                </Card>
                <Card className="shadow-lg animate-in fade-in-50 slide-in-from-bottom-5 duration-500 delay-150">
                    <CardHeader>
                    <CardTitle className="font-headline text-2xl">Guided Meditations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {suggestion.guidedMeditations.split('\n').map((meditation, index) => (
                                meditation.trim() && <li key={index}>{meditation.replace(/^- /, '')}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                </>
            )}

            {!isLoading && !suggestion && (
                <Card className="shadow-lg border-dashed">
                    <CardContent className="p-6 flex flex-col items-center justify-center min-h-[200px] text-center text-muted-foreground">
                        <Sparkles className="w-10 h-10 mb-4" />
                        <p>Your personalized flow and meditation suggestions will appear here.</p>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
