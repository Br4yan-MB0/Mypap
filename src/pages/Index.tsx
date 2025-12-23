import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Users, Search, Shield, MessageSquare, Star } from "lucide-react";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Encontre o{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Profissional Perfeito
            </span>
            <br />
            Perto de Si
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up">
            Conectamos clientes a trabalhadores qualificados e verificados através de localização, 
            perfis detalhados e avaliações reais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link to="/auth?mode=signup">
              <Button size="lg" className="gradient-primary shadow-glow text-lg px-8 py-6">
                Começar Agora
              </Button>
            </Link>
            <Link to="/map">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                <MapPin className="mr-2 h-5 w-5" />
                Ver Mapa
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Como Funciona?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 shadow-glow">
                  <Search className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">Pesquise</h3>
                <p className="text-muted-foreground">
                  Use nosso mapa interativo ou sistema de busca avançado para encontrar 
                  profissionais por localização e serviço.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-colors hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg gradient-secondary flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">Verifique</h3>
                <p className="text-muted-foreground">
                  Todos os trabalhadores são verificados com documentação completa 
                  para sua segurança e confiança.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">Conecte-se</h3>
                <p className="text-muted-foreground">
                  Entre em contato direto através do chat, veja portfólios e 
                  solicite serviços facilmente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent mb-2">
                1000+
              </div>
              <p className="text-muted-foreground">Profissionais Verificados</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-secondary to-secondary-light bg-clip-text text-transparent mb-2">
                5000+
              </div>
              <p className="text-muted-foreground">Serviços Realizados</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent mb-2">
                4.8★
              </div>
              <p className="text-muted-foreground">Avaliação Média</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de clientes satisfeitos e profissionais qualificados.
          </p>
          <Link to="/auth?mode=signup">
            <Button size="lg" className="gradient-primary shadow-glow text-lg px-8 py-6">
              Criar Conta Grátis
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2025 Selworkap. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
