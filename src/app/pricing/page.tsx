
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
      
      <div className="text-center mt-16">
        <h3 className="text-lg font-semibold text-muted-foreground">Accepted Payment Methods</h3>
        <div className="flex justify-center items-center gap-4 mt-4">
          <VisaIcon className="w-12 h-auto" />
          <MastercardIcon className="w-12 h-auto" />
          <AmexIcon className="w-12 h-auto" />
        </div>
      </div>
    </div>
  );
}


function VisaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.3 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.7 0 35 0Z" fill="#282828"/>
      <path d="M25.2 18.2L22.9 6.2H25.8L28.1 18.2H25.2ZM16.3 6.2L12.5 14.5L12.2 12.4C11.9 11.1 10.9 8.2 8.4 7.2C9.8 6.7 11.5 6.4 12.9 6.4C14.4 6.4 15.6 6.8 16.3 7.5L16.6 6.2H16.3H20.1V18.2H17.4L17.5 10C17.5 8.7 17.1 8 16.4 8C16.1 8 15.8 8.1 15.6 8.3L13.1 18.2H10.2L6.4 6.2H9.4L11.5 13.1L13.7 6.2H16.3ZM34.3 12.1C34.3 11.2 34.5 10.5 34.9 10C35.3 9.5 35.9 9.3 36.6 9.3C37.3 9.3 37.8 9.5 38 9.8L37.8 11.2C37.5 11 37.1 10.9 36.7 10.9C36.2 10.9 35.8 11.1 35.6 11.4C35.4 11.7 35.3 12.1 35.3 12.6V13.2H38V14.6H35.3V15.2C35.3 16.1 35.6 16.5 36.1 16.5C36.4 16.5 36.8 16.4 37.1 16.3L37.3 17.6C36.9 17.8 36.4 17.9 35.8 17.9C34.7 17.9 34.3 17.1 34.3 15.9V12.1ZM28.9 6.2L27.1 12.3L28.8 18.2H31.7C32 17.1 33.1 13.9 34.3 11.5V6.2H28.9Z" fill="white"/>
    </svg>
  );
}

function MastercardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.3 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.7 0 35 0Z" fill="#282828"/>
      <circle cx="15" cy="12" r="7" fill="#EB001B"/>
      <circle cx="23" cy="12" r="7" fill="#F79E1B"/>
      <path d="M20 12C20 14.7614 17.7614 17 15 17C12.2386 17 10 14.7614 10 12C10 9.23858 12.2386 7 15 7C17.7614 7 20 9.23858 20 12Z" fill="#FF5F00"/>
    </svg>
  );
}

function AmexIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 0H3C1.3 0 0 1.3 0 3V21C0 22.7 1.3 24 3 24H35C36.7 24 38 22.7 38 21V3C38 1.3 36.7 0 35 0Z" fill="#006FCF"/>
      <path d="M11 15H14L15.1 12.2L16.2 15H19L15.6 7.9H14.4L11 15ZM26.3 12.5H22.6V14.3H26.3C25.9 15.3 24.8 15.8 23.5 15.8C21.6 15.8 20.2 14.5 20.2 12.5C20.2 10.5 21.6 9.2 23.5 9.2C24.8 9.2 25.9 9.8 26.3 10.7H22.6V12.5ZM26.3 10.7C26.5 10.2 26.9 9.9 27.4 9.8L27.1 8.5C26.5 8.7 26.1 9.1 25.7 9.4L25.4 8.7H28.9V16.3H25.4L25.7 15.6C26.1 15.9 26.5 16.3 27.1 16.5L27.4 15.2C26.9 15.1 26.5 14.8 26.3 14.3H28.9V12.5H26.7V10.7H28.9V8.7H25.4L26.3 10.7Z" fill="white"/>
    </svg>
  );
}
