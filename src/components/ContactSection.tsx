import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function ContactSection() {
  return (
    <section className="py-16 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Contactez-nous</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Prêt à transformer vos produits en visuels époustouflants ? 
            Contactez Wakasso pour discuter de vos besoins.
          </p>
        </div>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-center">Wakasso – Product Designer</CardTitle>
            <p className="text-center text-muted-foreground text-sm">
              Originaire du Niger, basé à Dubaï
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Email</p>
                <a 
                  href="mailto:wakassodesign@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  wakassodesign@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Téléphone</p>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div className="flex items-center space-x-2">
                    <span>🇦🇪</span>
                    <a href="tel:+971555514820" className="hover:text-primary transition-colors">
                      +971 555 514 820
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>🇳🇪</span>
                    <a href="tel:+22791373032" className="hover:text-primary transition-colors">
                      +227 913 730 32
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}