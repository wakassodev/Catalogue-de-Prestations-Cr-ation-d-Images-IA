import { Zap, DollarSign, Palette, Camera } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const advantages = [
  {
    icon: Zap,
    title: "Rapidité",
    description: "Livraison en 24–72h, bien plus vite qu'un shooting traditionnel."
  },
  {
    icon: DollarSign,
    title: "Économie",
    description: "Aucun coût de studio ou de décor."
  },
  {
    icon: Palette,
    title: "Variété illimitée",
    description: "Vos produits présentés sous plusieurs angles et ambiances."
  },
  {
    icon: Camera,
    title: "Simplicité",
    description: "Vous envoyez seulement des photos nettes du produit, nous faisons le reste."
  }
];

export function AdvantagesSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">✅ Avantages Clés</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Découvrez pourquoi nos services d'images générées par IA sont la solution 
            idéale pour valoriser vos produits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{advantage.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{advantage.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}