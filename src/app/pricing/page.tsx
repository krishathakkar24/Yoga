
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Weekly',
    price: '$10',
    frequency: '/week',
    description: 'Perfect for trying things out.',
    features: [
      'Access to all basic classes',
      'Limited access to on-demand library',
      'Community forum access',
    ],
    cta: 'Start Weekly',
  },
  {
    name: 'Monthly',
    price: '$30',
    frequency: '/month',
    description: 'Our most popular plan for regular practitioners.',
    features: [
      'Access to all basic & premium classes',
      'Unlimited access to on-demand library',
      'Personalized progress tracking',
      '1 monthly guest pass',
    ],
    cta: 'Start Monthly',
    isPopular: true,
  },
  {
    name: 'Yearly',
    price: '$300',
    frequency: '/year',
    description: 'Save big with an annual commitment.',
    features: [
        'All features from the Monthly plan',
        'Access to exclusive workshops',
        '20% off all retreats',
        'Priority booking for classes',
    ],
    cta: 'Start Yearly',
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Membership Plans</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Choose the plan that's right for your practice and your goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {pricingTiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-primary shadow-2xl' : 'shadow-lg'}`}>
            {tier.isPopular && (
              <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-semibold rounded-t-lg">
                Most Popular
              </div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl">{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
              <div className="text-center mb-6">
                <span className="text-5xl font-bold">{tier.price}</span>
                <span className="text-muted-foreground">{tier.frequency}</span>
              </div>
              <ul className="space-y-4">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={tier.isPopular ? 'default' : 'outline'}>
                {tier.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
