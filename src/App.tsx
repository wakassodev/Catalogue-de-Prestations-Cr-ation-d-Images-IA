import React from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { PricingCard } from "./components/PricingCard";
import { AdvantagesSection } from "./components/AdvantagesSection";
import { ContactSection } from "./components/ContactSection";
import { InfiniteCarousel } from "./components/InfiniteCarousel";
import { Badge } from "./components/ui/badge";
import { Sparkles, Image } from "lucide-react";

const pricingPlans = [
  {
    id: "decouverte",
    name: "Pack Découverte",
    price: "20 000 FCFA",
    description: "Idéal pour tester la qualité IA",
    features: [
      "6 visuels haute résolution générés par IA",
      "2 styles différents (fond neutre élégant + décor lifestyle)",
      "Retouche couleur et lumière pour sublimer la texture du produit",
    ],
    deliveryTime: "24 heures",
    bonus: "1 photo optimisée en format carré pour Instagram",
  },
  {
    id: "standard",
    name: "Pack Standard",
    price: "45 000 FCFA",
    description: "Pour dynamiser vos réseaux",
    features: [
      "20 visuels IA professionnels",
      "4 styles créatifs (studio, extérieur, ambiance urbaine, décor naturel)",
      "Intégration discrète de votre logo ou nom de marque sur chaque image",
    ],
    deliveryTime: "48 heures",
    bonus:
      "Conseil gratuit sur les meilleures heures de publication Facebook/Instagram pour booster la visibilité",
    isPopular: true,
  },
  {
    id: "premium",
    name: "Pack Premium Marque",
    price: "90 000 FCFA",
    description: "Pour une collection complète",
    features: [
      "40 visuels IA haute définition",
      "6 variations de style (saisons, couleurs, décors thématiques)",
      "Ajustement précis des couleurs pour correspondre à votre identité visuelle",
    ],
    deliveryTime: "3 jours ouvrés",
    bonus:
      "3 suggestions de textes courts (captions) prêts à publier pour accompagner les images sur vos réseaux",
  },
  {
    id: "vedette",
    name: "Option Produit Vedette",
    price: "25 000 FCFA",
    description: "Mettre l'accent sur un article phare",
    features: [
      "15 visuels hyper-réalistes d'un produit de votre choix",
      "3 ambiances premium (fond luxueux, lumière naturelle, style magazine)",
      "Recadrages multiples (portrait, paysage, carré) pour tous les réseaux",
    ],
    deliveryTime: "24 heures",
    bonus: "Formats optimisés pour tous les réseaux sociaux",
  },
  {
    id: "mensuel",
    name: "Abonnement Mensuel",
    price: "140 000 FCFA",
    period: "/ mois",
    description: "Présence continue et cohérente",
    features: [
      "45 visuels IA par mois (10 par semaine)",
      "Styles variés selon les tendances et les saisons",
      "Réunion rapide chaque semaine pour ajuster les besoins",
      "Livraison de 10 photos tous les 3 jours",
    ],
    deliveryTime: "Continue",
    bonus:
      "Gagnez du temps et assurez une présence régulière et professionnelle en ligne",
    isMonthly: true,
  },
];

// Local images for the carousel
const showcaseImages = [
  {
    id: "1",
    src: "/images/Gemini Generated Image.png",
    alt: "Image générée par IA - Gemini",
    title: "Génération IA Gemini",
  },
  {
    id: "2",
    src: "/images/Gemini Generated Image (2).png",
    alt: "Image générée par IA - Style moderne",
    title: "Style Moderne",
  },
  {
    id: "3",
    src: "/images/Gemini Generated Image (3).png",
    alt: "Image générée par IA - Design élégant",
    title: "Design Élégant",
  },
  {
    id: "4",
    src: "/images/Gemini Generated Image (15).png",
    alt: "Image générée par IA - Créativité",
    title: "Créativité IA",
  },
  {
    id: "5",
    src: "/images/Gemini Generated Image (18).png",
    alt: "Image générée par IA - Innovation",
    title: "Innovation",
  },
  {
    id: "6",
    src: "/images/Gemini Generated Image (26).png",
    alt: "Image générée par IA - Qualité premium",
    title: "Qualité Premium",
  },
  {
    id: "7",
    src: "/images/Gemini Generated Image (27).png",
    alt: "Image générée par IA - Excellence",
    title: "Excellence",
  },
  {
    id: "8",
    src: "/images/Google Gemini Generated Image (1).png",
    alt: "Image générée par Google Gemini",
    title: "Google Gemini",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-4 h-4 mr-2" />
              Intelligence Artificielle
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Catalogue de Prestations
              <span className="block text-primary">Création d'Images IA</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              💡 Vos créations sont déjà uniques. Avec notre service d'images
              générées par intelligence artificielle, nous pouvons transformer
              de simples photos de vos produits en visuels attractifs et variés,
              parfaits pour vos réseaux sociaux, catalogues ou affiches.
            </p>

            <div className="bg-accent/30 p-6 rounded-xl max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-3">
                <Image className="w-5 h-5 text-primary mr-2" />
                <span className="font-medium">Processus simple</span>
              </div>
              <p className="text-sm text-muted-foreground">
                ➡️ Il nous suffit seulement de recevoir des photos nettes de vos
                produits pour commencer : pas besoin de séance photo coûteuse.
              </p>
            </div>
          </div>
        </div>

        {/* Hero Images */}
        <div className="container mx-auto px-4 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="/images/Frame 5.jpg"
                alt="IA génération d'images produit"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-medium">Images générées par IA</p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="/images/Frame 8.jpg"
                alt="Studio de design produit"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-medium">Qualité professionnelle</p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="/images/Frame 7.jpg"
                alt="Studio de design produit"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-medium">Photos Magiques</p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="/images/Frame 6.jpg"
                alt="Studio de design produit"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-medium">Rêve Numérique</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Carousel Section
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Exemples de Nos Créations
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Découvrez la qualité de nos images générées par IA. Chaque visuel
              est optimisé pour captiver votre audience.
            </p>
          </div>

          <InfiniteCarousel
            images={showcaseImages}
            speed={25}
            direction="left"
            pauseOnHover={true}
            className="bg-white/50 p-6 rounded-2xl shadow-sm"
            imageClassName="w-72 h-56"
          />
        </div>
      </section> */}

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Nos Formules
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choisissez la formule qui correspond le mieux à vos besoins.
              Chaque pack est conçu pour vous offrir des visuels de qualité
              professionnelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <AdvantagesSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 border-t bg-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2025 Wakasso – Product Designer. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
