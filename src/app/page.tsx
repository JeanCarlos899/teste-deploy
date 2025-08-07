"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  BarChart3,
  Bus,
  Car,
  CheckCircle,
  Globe,
  Mail,
  MapPin,
  Phone,
  Route,
  Star,
  Ticket,
  TrendingUp,
  Users,
  Users2,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const features = [
    {
      icon: <Route className="h-8 w-8" />,
      title: "Gestão de Rotas",
      description:
        "Crie e gerencie rotas personalizadas com paradas, horários e veículos específicos.",
      color: "text-primary",
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Controle de Paradas",
      description:
        "Gerencie pontos de parada com informações detalhadas e localização precisa.",
      color: "text-primary",
    },
    {
      icon: <Ticket className="h-8 w-8" />,
      title: "Sistema de Passagens",
      description:
        "Venda e controle de passagens com diferentes tipos e preços.",
      color: "text-primary",
    },
    {
      icon: <Bus className="h-8 w-8" />,
      title: "Gestão de Viagens",
      description:
        "Monitore viagens em tempo real com status e informações detalhadas.",
      color: "text-primary",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Gestão de Motoristas",
      description:
        "Cadastre e gerencie motoristas com informações completas e documentos.",
      color: "text-primary",
    },
    {
      icon: <Car className="h-8 w-8" />,
      title: "Controle de Veículos",
      description:
        "Gerencie frota de veículos com manutenção, documentos e status.",
      color: "text-primary",
    },
  ];

  const benefits = [
    "Interface intuitiva e responsiva",
    "Relatórios detalhados em tempo real",
    "Sistema de notificações automáticas",
    "Integração com mapas e GPS",
    "Backup automático de dados",
    "Suporte técnico especializado",
    "Atualizações gratuitas",
    "Multi-empresa com isolamento de dados",
  ];

  const testimonials = [
    {
      name: "Carlos Silva",
      company: "Expresso Macedo",
      text: "O ViaBus revolucionou nossa operação. Agora temos controle total sobre rotas e passageiros.",
      rating: 5,
    },
    {
      name: "Maria Santos",
      company: "Transportes Santos",
      text: "Interface muito fácil de usar e relatórios que nos ajudam a tomar melhores decisões.",
      rating: 5,
    },
    {
      name: "João Oliveira",
      company: "Viação Oliveira",
      text: "Excelente sistema! Reduziu nossos custos operacionais em 30% no primeiro mês.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold text-foreground">ViaBus</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="outline">Entrar</Button>
            </Link>
            <Link href="/login">
              <Button>Começar Agora</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6">
            <Zap className="h-4 w-4 mr-2" />
            Sistema Completo de Gestão de Transporte
          </Badge>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Gerencie seu
            <span className="text-primary"> transporte</span>
            <br />
            com eficiência
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            ViaBus é a solução completa para empresas de transporte. Gerencie
            rotas, veículos, motoristas e passageiros em uma única plataforma.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="text-lg px-8 py-6">
                Começar Gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              <Phone className="mr-2 h-5 w-5" />
              Falar com Especialista
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Funcionalidades Principais
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tudo que você precisa para gerenciar sua empresa de transporte de
            forma eficiente
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300"
            >
              <CardHeader>
                <div className={`${feature.color} mb-4`}>{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-muted/50 py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Por que escolher o ViaBus?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Nossa plataforma foi desenvolvida pensando nas necessidades
                reais das empresas de transporte, oferecendo soluções práticas e
                eficientes.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">
                    Dashboard Intuitivo
                  </CardTitle>
                  <CardDescription>
                    Visualize todas as informações importantes em um só lugar
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        <span className="font-semibold text-primary">
                          Relatórios
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Análises detalhadas
                      </p>
                    </div>
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <span className="font-semibold text-primary">
                          Performance
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Métricas em tempo real
                      </p>
                    </div>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Users2 className="h-5 w-5 text-muted-foreground" />
                      <span className="font-semibold text-foreground">
                        Gestão Completa
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Rotas, veículos e pessoas
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-xl text-muted-foreground">
            Empresas que confiam no ViaBus para gerenciar suas operações
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-4">
            Pronto para transformar sua empresa?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Junte-se a centenas de empresas que já confiam no ViaBus para
            gerenciar suas operações de transporte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-6"
              >
                Começar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Link href="/demo">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                <Mail className="mr-2 h-5 w-5" />
                Solicitar Demonstração
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card text-card-foreground py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-xl font-bold">ViaBus</span>
              </div>
              <p className="text-muted-foreground">
                Sistema completo de gestão para empresas de transporte.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Produto</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Funcionalidades</li>
                <li>Preços</li>
                <li>Integrações</li>
                <li>API</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Central de Ajuda</li>
                <li>Documentação</li>
                <li>Contato</li>
                <li>Status</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Sobre nós</li>
                <li>Blog</li>
                <li>Carreiras</li>
                <li>Privacidade</li>
              </ul>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground">
              © 2025 ViaBus. Todos os direitos reservados.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <Globe className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <Phone className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
