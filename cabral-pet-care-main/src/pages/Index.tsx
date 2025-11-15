import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-pet-owner.jpg";
import viaLimpaImage from "@/assets/via-limpa.jpg";
import viaSujaImage from "@/assets/via-suja.jpg";
import cleanNeighborhoodImage from "@/assets/clean-neighborhood.jpg";
import howToGuideImage from "@/assets/how-to-guide.jpg";
import qrCodeImage from "@/assets/qrcode-pet-consciente.png";
import { AlertCircle, Heart, Shield, Users, Leaf, CheckCircle, X, AlertTriangle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="container mx-auto px-4 py-16 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <Badge className="bg-primary text-primary-foreground">Bairro Cabral</Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Pet Consciente
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground">
                Cuide do nosso bairro: recolha as fezes do seu pet!
              </p>
              <p className="text-lg text-foreground">
                Um ato simples de respeito que protege a saúde de todos e mantém nossa comunidade limpa e saudável.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                  <a href="#atencao-saude">Saiba Mais</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#como-vc-pode-ajudar">Como Ajudar</a>
                </Button>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
              <img
                src={heroImage}
                alt="Pessoa passeando com pet de forma responsável"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <Card className="p-6 text-center space-y-2 border-primary/20 hover:border-primary transition-colors">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold text-primary">80%</p>
              <p className="text-sm text-muted-foreground">das doenças podem ser evitadas</p>
            </Card>
            <Card className="p-6 text-center space-y-2 border-secondary/20 hover:border-secondary transition-colors">
              <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <p className="text-3xl font-bold text-secondary">100%</p>
              <p className="text-sm text-muted-foreground">de proteção para crianças</p>
            </Card>
            <Card className="p-6 text-center space-y-2 border-success/20 hover:border-success transition-colors">
              <div className="mx-auto w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-success" />
              </div>
              <p className="text-3xl font-bold text-success">24h</p>
              <p className="text-sm text-muted-foreground">para decompor fezes pode levar semanas</p>
            </Card>
            <Card className="p-6 text-center space-y-2 border-accent/20 hover:border-accent transition-colors">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <p className="text-3xl font-bold text-accent">Todos</p>
              <p className="text-sm text-muted-foreground">juntos por um bairro melhor</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Health Risks Section */}
      <section id="atencao-saude" className="py-16 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <Badge className="bg-primary text-primary-foreground">Cuidar do seu pet inclui cuidar do nosso bairro</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Por que recolher as fezes do seu pet?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pequenos gestos transformam um bairro inteiro. Recolher o cocô do seu pet é um ato de respeito, higiene e amor pela comunidade.
            </p>
          </div>

          {/* Comparação Visual */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="overflow-hidden border-success/30">
              <img
                src={viaLimpaImage}
                alt="Via limpa e organizada no bairro Cabral"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 bg-success/10">
                <h3 className="font-bold text-2xl mb-2 text-foreground flex items-center gap-2">
                  <CheckCircle className="text-success" />
                  Quando todos fazem a sua parte
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>🌿 Ruas mais limpas</li>
                  <li>✨ Ambientes mais bonitos</li>
                  <li>🧒 Crianças com mais liberdade para brincar</li>
                  <li>🐶 Pets mais saudáveis</li>
                </ul>
              </div>
            </Card>

            <Card className="overflow-hidden border-destructive/30">
              <img
                src={viaSujaImage}
                alt="Via suja com problemas de higiene"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 bg-destructive/10">
                <h3 className="font-bold text-2xl mb-2 text-foreground flex items-center gap-2">
                  <AlertTriangle className="text-destructive" />
                  O que acontece quando ninguém recolhe?
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>⚠ As chuvas espalham microrganismos por todo o bairro</li>
                  <li>⚠ Crianças podem pisar e levar contaminação para casa</li>
                  <li>⚠ Aumenta a presença de moscas e mau cheiro</li>
                  <li>⚠ Diminui a qualidade de vida de todos os moradores</li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Problemas */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Por que isso é um problema?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-l-4 border-destructive">
                <div className="flex items-start gap-3">
                  <X className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-foreground">Atraem moscas e insetos</h4>
                    <p className="text-muted-foreground">
                      Que transmitem bactérias e espalham doenças
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-destructive">
                <div className="flex items-start gap-3">
                  <X className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-foreground">Contaminação</h4>
                    <p className="text-muted-foreground">
                      Podem contaminar o solo, a água e até outros animais
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-destructive">
                <div className="flex items-start gap-3">
                  <X className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-foreground">Risco à saúde</h4>
                    <p className="text-muted-foreground">
                      Afetam diretamente a saúde de crianças e idosos
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-destructive">
                <div className="flex items-start gap-3">
                  <X className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-foreground">Degradação visual</h4>
                    <p className="text-muted-foreground">
                      Degradam o visual das ruas do Cabral e do condomínio Nápoli
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-destructive md:col-span-2">
                <div className="flex items-start gap-3">
                  <X className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-foreground">Gastos extras</h4>
                    <p className="text-muted-foreground">
                      Geram gastos extras com limpeza que poderiam ser evitados
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* O que você pode fazer */}
          <Card id="como-vc-pode-ajudar" className="p-8 bg-gradient-to-br from-success/10 to-primary/10 border-success/30 scroll-mt-16">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
              O que você pode fazer?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-semibold">Leve sempre um saquinho quando sair com seu pet</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-semibold">Use as garrafas PET com sacolinhas instaladas nas ruas internas do Nápoli</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-semibold">Deposite o material no lixo comum imediatamente</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <p className="text-foreground font-semibold">Compartilhe essa ideia com vizinhos — o exemplo transforma!</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* How To Guide Section */}
      <section id="como-ajudar" className="bg-card py-16 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <Badge className="bg-primary text-primary-foreground">Passo a Passo</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Como fazer a sua parte
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              É simples, rápido e faz toda a diferença para nossa comunidade
            </p>
          </div>
          <div className="max-w-4xl mx-auto mb-12">
            <img
              src={howToGuideImage}
              alt="Guia passo a passo para recolher fezes do pet"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-bold text-xl text-foreground">Prepare-se</h3>
              <p className="text-muted-foreground">
                Leve sempre saquinhos ao passear com seu pet. Use as garrafas PET do bairro!
              </p>
            </Card>
            <Card className="p-6 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-secondary">2</span>
              </div>
              <h3 className="font-bold text-xl text-foreground">Recolha</h3>
              <p className="text-muted-foreground">
                Use o saquinho para coletar as fezes imediatamente após o pet fazer suas necessidades
              </p>
            </Card>
            <Card className="p-6 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-success">3</span>
              </div>
              <h3 className="font-bold text-xl text-foreground">Descarte</h3>
              <p className="text-muted-foreground">
                Amarre bem o saquinho e descarte em uma lixeira apropriada
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="como-ajudar-doacoes" className="py-16 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <Badge className="bg-accent text-white">Como Você Pode Ajudar</Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Doe Sacolinhas Plásticas
              </h2>
              <p className="text-xl text-muted-foreground">
                Sua contribuição faz toda a diferença para manter nosso bairro limpo
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 space-y-4 border-accent/30 hover:border-accent transition-all hover:shadow-lg">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Leaf className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-bold text-2xl text-center text-foreground">
                  Diretamente nas Garrafas PET
                </h3>
                <p className="text-center text-muted-foreground text-lg">
                  Coloque as sacolinhas diretamente nas garrafas PET distribuídas nas vias públicas do bairro
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 border-primary/30 hover:border-primary transition-all hover:shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-2xl text-center text-foreground">
                  Na Portaria do Condomínio
                </h3>
                <p className="text-center text-muted-foreground text-lg">
                  Entregue suas sacolinhas na portaria do Condomínio Nápoli
                </p>
              </Card>
            </div>

            <Card className="mt-8 p-6 bg-gradient-to-br from-accent/10 to-primary/10 border-accent/30">
              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-2">
                    Cada doação conta!
                  </h4>
                  <p className="text-muted-foreground">
                    Com sua ajuda, garantimos que todos os donos de pets tenham acesso fácil às sacolinhas 
                    necessárias para manter nosso bairro limpo e saudável. Juntos, criamos um ambiente melhor para todos!
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Clean Neighborhood Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-success text-white">Nosso Objetivo</Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Um bairro limpo e saudável para todos
              </h2>
              <p className="text-lg text-muted-foreground">
                Quando todos fazem sua parte, criamos um ambiente melhor para crianças brincarem, 
                famílias passearem e pets se divertirem com segurança.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Crianças seguras</h4>
                    <p className="text-muted-foreground">Espaços limpos onde as crianças podem brincar sem riscos</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Meio ambiente preservado</h4>
                    <p className="text-muted-foreground">Solo e água protegidos da contaminação</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Convivência harmoniosa</h4>
                    <p className="text-muted-foreground">Respeito entre todos os moradores do bairro</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-success/20 to-primary/20 rounded-3xl blur-3xl" />
              <img
                src={cleanNeighborhoodImage}
                alt="Bairro limpo e feliz"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="bg-gradient-to-br from-primary via-primary/90 to-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Leaf className="w-16 h-16 text-primary-foreground mx-auto" />
              <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">
                Acesse esta página pelo celular
              </h2>
              <p className="text-xl text-primary-foreground/90">
                Aponte a câmera do seu celular para o QR Code abaixo ou nos panfletos espalhados pelo bairro
              </p>
            </div>
            <Card className="p-8 max-w-sm mx-auto">
              <img
                src={qrCodeImage}
                alt="QR Code para acessar a campanha Pet Consciente"
                className="w-full h-auto"
              />
              <p className="text-sm text-muted-foreground mt-4">
                Compartilhe com seus vizinhos!
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center space-y-6 bg-gradient-to-br from-card to-muted border-primary/20">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Juntos, fazemos a diferença!
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Use as sacolinhas disponíveis nas garrafas PET instaladas pelo bairro e ajude a manter 
              nossos espaços limpos e saudáveis para todos. 🐾
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Faça Sua Parte
              </Button>
              <Button size="lg" variant="outline">
                Compartilhar Campanha
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h3 className="text-xl font-bold text-foreground">
            Juntos, podemos transformar o Cabral
          </h3>
          <p className="text-muted-foreground">
            Cabral mais limpo. Cabral mais saudável. Cabral mais nosso. 💚
          </p>
          <p className="text-sm text-muted-foreground">
            © 2025 Cabral Pet Care — Conscientização e cuidado com o bairro 🐾
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
