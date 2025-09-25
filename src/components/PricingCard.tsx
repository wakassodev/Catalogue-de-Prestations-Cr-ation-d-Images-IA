import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Check, Clock, Sparkles } from "lucide-react";

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  deliveryTime: string;
  bonus?: string;
  isPopular?: boolean;
  isMonthly?: boolean;
}

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const handleWhatsAppClick = () => {
    const whatsappNumber = "+971555514820";

    // Create message content with pack details
    const message = `Bonjour! Je suis intéressé par le pack "${plan.name}".

 *Pack sélectionné :* ${plan.name}
 *Prix :* ${plan.price}${plan.period ? ` ${plan.period}` : ""}
 *Description :* ${plan.description}
 *Délai de livraison :* ${plan.deliveryTime}

${plan.bonus ? `  *Bonus :* ${plan.bonus}` : ""}

Pourriez-vous me donner plus d'informations sur ce pack ?`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);

    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(
      /\D/g,
      ""
    )}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Card
      className={`relative h-full ${
        plan.isPopular ? "border-primary shadow-lg scale-105" : ""
      }`}
    >
      {plan.isPopular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
          <Sparkles className="w-3 h-3 mr-1" />
          Plus populaire
        </Badge>
      )}

      <CardHeader className="text-center">
        <CardTitle className="text-xl">{plan.name}</CardTitle>
        <CardDescription className="text-sm">
          {plan.description}
        </CardDescription>
        <div className="mt-4">
          <span className="text-3xl font-bold text-primary">{plan.price}</span>
          {plan.period && (
            <span className="text-muted-foreground ml-1">{plan.period}</span>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="w-4 h-4 mr-2" />
          Livraison : {plan.deliveryTime}
        </div>

        <ul className="space-y-2">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start text-sm">
              <Check className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {plan.bonus && (
          <div className="bg-accent/50 p-3 rounded-lg">
            <p className="text-sm font-medium text-accent-foreground mb-1">
              🎁 Bonus valeur :
            </p>
            <p className="text-sm text-muted-foreground">{plan.bonus}</p>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          variant={plan.isPopular ? "default" : "outline"}
          onClick={handleWhatsAppClick}
        >
          Choisir ce pack
        </Button>
      </CardFooter>
    </Card>
  );
}
