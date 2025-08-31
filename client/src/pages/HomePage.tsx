import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PacificGlobe } from "@/components/PacificGlobe";
import { PartnerCarousel } from "@/components/PartnerCarousel";
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Globe, 
  Users, 
  CreditCard, 
  Smartphone,
  CheckCircle,
  TrendingUp,
  Lock,
  Clock,
  DollarSign
} from "lucide-react";

export default function HomePage() {
  const [stats, setStats] = useState({
    unbanked: 50,
    market: 600,
    feeReduction: 95,
    earlyAdopters: 2847
  });

  useEffect(() => {
    // Animate statistics on page load
    const animateStats = () => {
      const targets = { unbanked: 50, market: 600, feeReduction: 95, earlyAdopters: 2847 };
      const duration = 2000;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        setStats({
          unbanked: Math.floor(targets.unbanked * progress),
          market: Math.floor(targets.market * progress),
          feeReduction: Math.floor(targets.feeReduction * progress),
          earlyAdopters: Math.floor(targets.earlyAdopters * progress)
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    };

    const timer = setTimeout(animateStats, 500);
    return () => clearTimeout(timer);
  }, []);

  const challenges = [
    {
      problem: "Financial Exclusion",
      solution: "Secure Access Unlocked",
      description: "Millions vulnerable to high fees and exclusion—lacking accounts, literacy, or entry to the economy.",
      solutionDesc: "Manini Pay delivers secure access that unlocks potential! Universal banking for everyone, everywhere.",
      icon: <CreditCard className="h-6 w-6" />
    },
    {
      problem: "Geographic Isolation",
      solution: "Distance Eliminated",
      description: "Remote atolls and outbacks—costly, disconnected. Traditional banking can't reach these communities.",
      solutionDesc: "Our hybrid tech extends reach, eliminating distances with real-time efficiency! Your phone is now your bank.",
      icon: <Globe className="h-6 w-6" />
    },
    {
      problem: "Fee Overload",
      solution: "Costs Vanquished",
      description: "26% cuts? Hidden charges? Delays? Traditional remittance services taking huge chunks from families.",
      solutionDesc: "Instant settlements slash costs, channeling more to families and futures. Up to 70% savings on every transfer!",
      icon: <DollarSign className="h-6 w-6" />
    },
    {
      problem: "Limited Choices",
      solution: "Innovation Upgraded",
      description: "Unreliable options? Subpar service? Basic tools? Current systems fail to meet modern needs.",
      solutionDesc: "Innovative, user-centric features redefine what's possible. Premium services accessible to all!",
      icon: <TrendingUp className="h-6 w-6" />
    },
    {
      problem: "ID Obstacles",
      solution: "Access Streamlined",
      description: "Documentation gaps? Verification roadblocks? Millions can't access services due to ID requirements.",
      solutionDesc: "Seamless, compliant onboarding that works for everyone. No documentation barriers, just instant inclusion!",
      icon: <Users className="h-6 w-6" />
    },
    {
      problem: "Security Risks",
      solution: "Military-Grade Defense",
      description: "Cash vulnerabilities? No records? Fraud threats? Physical money creates countless risks.",
      solutionDesc: "Shielded with military-grade defenses and real-time monitoring! Your money is safer than ever.",
      icon: <Shield className="h-6 w-6" />
    }
  ];

  const features = [
    {
      title: "Real-Time Exchange Rates",
      description: "Always get the most accurate rates, instantly, for seamless currency conversion.",
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      title: "Military-Grade Security",
      description: "Our platform is hack-proof with military-grade encryption, ensuring your money and data are always protected.",
      icon: <Shield className="h-5 w-5" />
    },
    {
      title: "Borderless Payments",
      description: "Send and receive funds across borders instantly—anywhere in the Pacific, without barriers.",
      icon: <Globe className="h-5 w-5" />
    },
    {
      title: "Biometric Verification",
      description: "Secure onboarding without IDs—done within seconds using cutting-edge biometric technology.",
      icon: <Lock className="h-5 w-5" />
    },
    {
      title: "Instant Settlement",
      description: "Experience instant settlement of your transactions—no delays, just immediate access to your money.",
      icon: <Zap className="h-5 w-5" />
    },
    {
      title: "Phone-to-Phone Transfers",
      description: "Effortlessly transfer funds directly to loved ones, anywhere in the Pacific or beyond.",
      icon: <Smartphone className="h-5 w-5" />
    }
  ];

  const testimonials = [
    {
      name: "Maria Tavani",
      role: "Small Business Owner, Suva",
      content: "Manini Pay has revolutionized how I send money to my family in outer islands. No more expensive bank transfers!",
      avatar: "MT"
    },
    {
      name: "James Koroi",
      role: "Remittance User, Brisbane",
      content: "Finally, a service that understands Pacific communities. The savings are incredible and transfers are instant.",
      avatar: "JK"
    },
    {
      name: "Salote Vuki",
      role: "Community Leader, Tonga",
      content: "This platform is bringing financial inclusion to our most remote villages. It's truly transformative.",
      avatar: "SV"
    }
  ];

  const useCases = [
    {
      title: "Family Remittances",
      description: "Send money home instantly with 95% lower fees",
      image: "👨‍👩‍👧‍👦"
    },
    {
      title: "Business Payments",
      description: "Pay suppliers and receive payments in real-time",
      image: "🏢"
    },
    {
      title: "Emergency Transfers",
      description: "Critical funds when every second counts",
      image: "🚨"
    },
    {
      title: "Tourism Payments",
      description: "Seamless transactions for Pacific tourism",
      image: "🏝️"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-pacific-ocean/10 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="slide-in-up">
              <Badge variant="secondary" className="mb-4">
                MVP Launching October 24th, 2025!
              </Badge>
              <h1 className="text-responsive-4xl font-bold leading-tight mb-6">
                Manini Pay: The <span className="pacific-text-gradient">First Hybrid Payment Platform</span> in the Pacific!
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                A cloud-based wallet platform that lets anyone-mobile phone user-receive, hold, convert, spend or cash-out money in seconds, 
                Empowering Financial Inclusion. Connecting the Pacific. Empowering Communities. Building the Future.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button className="btn-nymcard" size="lg" data-testid="button-join-early-impact">
                  <Link href="/contact" className="flex items-center">
                    Join Early Impact
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" data-testid="button-share-story">
                  Share Your Story
                </Button>
                <Button variant="ghost" size="lg" data-testid="button-learn-more">
                  Learn More
                </Button>
              </div>

              {/* Key Statistics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stats.unbanked}M+</div>
                  <div className="text-sm text-muted-foreground">Asia-Pacific unbanked remained invisible to finance</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">${stats.market}B+</div>
                  <div className="text-sm text-muted-foreground">Annual Remittance Market Opportunity</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pacific-ocean mb-1">{stats.feeReduction}%</div>
                  <div className="text-sm text-muted-foreground">Average Fee Reduction vs Traditional Methods</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pacific-teal mb-1">{stats.earlyAdopters}+</div>
                  <div className="text-sm text-muted-foreground">Early adopters joined</div>
                </div>
              </div>
            </div>

            {/* Interactive Pacific Globe */}
            <div className="relative flex justify-center lg:justify-end">
              <PacificGlobe size="lg" className="fade-in" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-responsive-3xl font-bold mb-6">
            MANINI PAY IS ENDING FINANCIAL EXCLUSION
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto">
            Connecting the Pacific. Empowering Communities. Building the Future. We're not just building another fintech app—we're creating a bridge between traditional banking and the communities that need it most.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="pacific-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary mr-3" />
                  Bridge Builders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Extending Banking's Reach with Unmatched Innovation! Banking should be a partnership, not a replacement.
                </p>
              </CardContent>
            </Card>

            <Card className="pacific-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-center">
                  <Globe className="h-8 w-8 text-accent mr-3" />
                  Universal Inclusion
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  No Exceptions! From Fiji's heartlands to Australia's First Peoples. Built specifically for Pacific communities.
                </p>
              </CardContent>
            </Card>

            <Card className="pacific-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-center">
                  <Shield className="h-8 w-8 text-pacific-ocean mr-3" />
                  Security Supreme
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ironclad Protection for All! Military-grade security with biometric verification, ensuring safe transactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              The Challenge We're Addressing
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              These aren't mere hurdles—they're systemic chains we're breaking! Across Pacific islands and Australia's vast landscapes, 
              over 50% of First Peoples face financial isolation.
            </p>
          </div>

          <div className="space-y-16">
            {challenges.map((challenge, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <Card className="bg-destructive/5 border-destructive/20">
                  <CardHeader>
                    <CardTitle className="flex items-center text-destructive">
                      {challenge.icon}
                      <span className="ml-3">{challenge.problem}?</span>
                    </CardTitle>
                    <div className="text-destructive font-semibold">Overpowered!</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{challenge.description}</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Limited access to financial services</li>
                      <li>• High costs and hidden fees</li>
                      <li>• Slow processing times</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                  <CardHeader>
                    <CardTitle className="flex items-center text-green-700 dark:text-green-400">
                      <CheckCircle className="h-6 w-6" />
                      <span className="ml-3">{challenge.solution}!</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{challenge.solutionDesc}</p>
                    <div className="flex items-center space-x-6 text-sm font-medium">
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Instant
                      </div>
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Secure
                      </div>
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Affordable
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              Envision the Triumph
            </h2>
            <p className="text-xl text-muted-foreground">
              Real-Time Empowerment, Delivered! This is not just convenience—it's economic justice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="pacific-card hover:scale-105 transition-transform">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                      {feature.icon}
                    </div>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-responsive-3xl font-bold mb-6">
                Technology & How It Works
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Cutting-edge technology designed specifically for Pacific communities.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
                    <Lock className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Biometric Verification</h4>
                    <p className="text-muted-foreground text-sm">
                      Secure onboarding without IDs—done within seconds using advanced biometric technology.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <Zap className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Blockchain & AI</h4>
                    <p className="text-muted-foreground text-sm">
                      Ensuring transparent, safe transactions with cutting-edge distributed ledger technology.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pacific-ocean/10 rounded-lg flex items-center justify-center mt-1">
                    <Globe className="h-4 w-4 text-pacific-ocean" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Multilingual & Culturally Sensitive UI</h4>
                    <p className="text-muted-foreground text-sm">
                      Supporting local languages and dialects with culturally appropriate design.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pacific-teal/10 rounded-lg flex items-center justify-center mt-1">
                    <Clock className="h-4 w-4 text-pacific-teal" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Real-Time Payments</h4>
                    <p className="text-muted-foreground text-sm">
                      Send and receive money instantly, anywhere in the region with sub-second processing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Mobile App Mockup */}
              <div className="relative mx-auto w-80 h-96 bg-card rounded-3xl border border-border shadow-2xl overflow-hidden">
                <div className="bg-primary h-6 flex items-center justify-center">
                  <div className="w-16 h-1 bg-primary-foreground rounded-full"></div>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <h4 className="font-semibold text-lg mb-1">Virtual Cards is Now Active</h4>
                    <p className="text-sm text-muted-foreground">Ready for instant transactions</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white mb-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-sm opacity-90">•••• •••• •••• 3854</div>
                        <div className="text-lg font-bold mt-2">Maria Tavani</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">VISA</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full" variant="outline" data-testid="button-request-physical-card">
                      Request Physical Card
                    </Button>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white" data-testid="button-add-to-wallet">
                      🍃 Add to Apple Wallet
                    </Button>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-muted-foreground">
                      Tap to pay at any contactless terminal worldwide
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-pacific-coral/20 rounded-full flex items-center justify-center float-animation">
                <Smartphone className="h-8 w-8 text-pacific-coral" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-pacific-teal/20 rounded-full flex items-center justify-center float-animation" style={{ animationDelay: "1s" }}>
                <Shield className="h-6 w-6 text-pacific-teal" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              <span className="pacific-text-gradient">Your Gateway to Early Impact!</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              From community pioneers to industry leaders, Manini Pay serves every Pacific stakeholder.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="pacific-card hover:scale-105 transition-transform">
                <CardHeader>
                  <div className="text-6xl mb-4">{useCase.image}</div>
                  <CardTitle className="text-xl mb-4">{useCase.title}</CardTitle>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {useCase.benefits?.map((benefit, i) => (
                      <div key={i} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              Partnerships & Regional Collaboration
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Building Bridges, Not Walls. We Forge Alliances with Forward-Thinkers—Extending Ecosystems, Elevating Communities!
            </p>
          </div>

          <PartnerCarousel />
          
          <div className="mt-16 text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Our approach: Collaborate, extend, and build trust—without replacing existing systems.
            </p>
            <Button className="btn-nymcard" size="lg" data-testid="button-become-partner">
              <Link href="/contact">Become a Partner</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              Real Impact Through Partnerships
            </h2>
            <p className="text-xl text-muted-foreground">
              Hear from Pacific communities already experiencing the transformation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="pacific-card">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary via-accent to-pacific-ocean text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-responsive-3xl font-bold mb-6">
            Ready to Amplify Your Impact?
          </h2>
          <p className="text-xl opacity-90 mb-10 max-w-3xl mx-auto">
            Join thousands of others shaping the future of financial access. Be among the first to experience Manini Pay when we launch.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-4"
              data-testid="button-cta-join-early-impact"
            >
              <Link href="/contact">Join Early Impact</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4"
              data-testid="button-cta-share-insights"
            >
              Share Insights
            </Button>
          </div>
          
          <div className="flex items-center justify-center space-x-8 text-sm opacity-75">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Free to join</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Early access benefits</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Community-driven</span>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-lg font-semibold">
              Early Access Progress: {stats.earlyAdopters} joined • {6153 - stats.earlyAdopters} spots left
            </p>
            <div className="w-full max-w-md mx-auto mt-4 bg-white/20 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full transition-all duration-1000" 
                style={{ width: `${(stats.earlyAdopters / 6153) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
