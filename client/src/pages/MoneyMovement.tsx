import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PacificGlobe } from "@/components/PacificGlobe";
import { CurrencySelector } from "@/components/CurrencySelector";
import {
  ArrowRight,
  Globe,
  Zap,
  Shield,
  Clock,
  Users,
  CreditCard,
  Smartphone,
  TrendingUp,
  DollarSign,
  Building,
  HeartHandshake,
  Banknote
} from "lucide-react";

export default function MoneyMovement() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");

  const currencies = [
    { code: "USD", name: "US Dollar", flag: "🇺🇸" },
    { code: "FJD", name: "Fijian Dollar", flag: "🇫🇯" },
    { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
    { code: "NZD", name: "New Zealand Dollar", flag: "🇳🇿" },
    { code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰" },
    { code: "TOP", name: "Tongan Paʻanga", flag: "🇹🇴" },
    { code: "WST", name: "Samoan Tala", flag: "🇼🇸" }
  ];

  const paymentTypes = [
    {
      title: "Bill Pay",
      description: "Simplify everyday bill payouts with speed and ease.",
      icon: <Banknote className="h-6 w-6" />,
      color: "text-primary"
    },
    {
      title: "Peer-to-Peer Transfers",
      description: "Facilitate quick and secure transfers between individuals.",
      icon: <Users className="h-6 w-6" />,
      color: "text-accent"
    },
    {
      title: "Payroll",
      description: "Disburse salaries on time, locally or globally, with real-time payments.",
      icon: <Building className="h-6 w-6" />,
      color: "text-pacific-ocean"
    },
    {
      title: "Disbursements",
      description: "Handle mass payouts efficiently with a scalable platform.",
      icon: <TrendingUp className="h-6 w-6" />,
      color: "text-pacific-teal"
    },
    {
      title: "Supplier Payments",
      description: "Enable payouts to vendors across domestic or international markets.",
      icon: <CreditCard className="h-6 w-6" />,
      color: "text-primary"
    },
    {
      title: "Insurance Payouts",
      description: "Expedite claim settlements directly to beneficiaries.",
      icon: <HeartHandshake className="h-6 w-6" />,
      color: "text-accent"
    }
  ];

  const endpoints = [
    { name: "Cards", icon: <CreditCard className="h-5 w-5" />, count: "15M+" },
    { name: "Accounts", icon: <Building className="h-5 w-5" />, count: "8.2M+" },
    { name: "Wallets", icon: <Smartphone className="h-5 w-5" />, count: "12M+" },
    { name: "Cash Agents", icon: <Users className="h-5 w-5" />, count: "50K+" }
  ];

  const features = [
    {
      title: "Built for Speed",
      description: "Instant settlement across Pacific borders. Your money moves at the speed of light.",
      icon: <Zap className="h-8 w-8 text-accent" />
    },
    {
      title: "Military-Grade Security",
      description: "Advanced encryption and biometric verification keep your funds completely protected.",
      icon: <Shield className="h-8 w-8 text-pacific-ocean" />
    },
    {
      title: "Universal Access",
      description: "From remote atolls to major cities, everyone can access secure financial services.",
      icon: <Globe className="h-8 w-8 text-primary" />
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
                Money Movement
              </Badge>
              <h1 className="text-responsive-4xl font-bold leading-tight mb-6">
                Move money <span className="pacific-text-gradient">without borders</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Experience the future of Pacific payments. Send money instantly across borders with military-grade security, 
                up to 70% cost savings, and zero hidden fees.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button className="btn-nymcard" size="lg" data-testid="button-get-started">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" data-testid="button-explore-apis">
                  Explore APIs
                </Button>
              </div>

              {/* Currency Selector */}
              <div className="flex items-center space-x-4 mb-8">
                <span className="text-sm font-medium text-muted-foreground">Select Currency:</span>
                <div className="flex space-x-2">
                  {currencies.slice(0, 5).map((currency) => (
                    <Button
                      key={currency.code}
                      variant={selectedCurrency === currency.code ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCurrency(currency.code)}
                      className="flex items-center space-x-1"
                      data-testid={`button-currency-${currency.code.toLowerCase()}`}
                    >
                      <span>{currency.flag}</span>
                      <span>{currency.code}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-3">
                      {feature.icon}
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Pacific Globe */}
            <div className="relative flex justify-center lg:justify-end">
              <PacificGlobe size="lg" className="fade-in" />
            </div>
          </div>
        </div>
      </section>

      {/* Domestic Payments */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-responsive-3xl font-bold mb-6">
                Domestic payments
              </h2>
              <h3 className="text-xl font-semibold text-accent mb-6">
                Efficient domestic payments for every transaction
              </h3>
              <p className="text-lg text-muted-foreground mb-8">
                Streamline local transfers with real-time solutions tailored to your needs. 
                Whether sending money to loved ones, managing payroll, or paying suppliers, 
                Manini Pay simplifies every step.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Clock className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="font-medium">Instant local transfers</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="font-medium">Lower fees than traditional banks</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Shield className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="font-medium">Bank-grade security</span>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Payment Flow Visualization */}
              <Card className="pacific-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                      <Zap className="h-4 w-4 text-primary" />
                    </div>
                    Salary Credit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <div className="font-medium">Maria Tavani</div>
                        <div className="text-sm text-muted-foreground">Software Engineer</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">+$3,200</div>
                        <div className="text-xs text-muted-foreground">Monthly Salary</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <div className="font-medium">James Koroi</div>
                        <div className="text-sm text-muted-foreground">Marketing Manager</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">+$2,800</div>
                        <div className="text-xs text-muted-foreground">Monthly Salary</div>
                      </div>
                    </div>

                    <div className="text-center pt-4 border-t">
                      <div className="text-sm text-muted-foreground">Processing Time</div>
                      <div className="font-bold text-accent">Instant Settlement</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-border Payments */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              {/* Cross-border Transfer Visualization */}
              <Card className="pacific-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Globe className="h-5 w-5 text-accent mr-2" />
                      Send Money Across Borders
                    </div>
                    <Badge variant="secondary">Live</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">🇦🇺</div>
                        <div>
                          <div className="font-medium">Australia</div>
                          <div className="text-sm text-muted-foreground">AUD 1,000</div>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground" />
                      <div className="flex items-center space-x-3">
                        <div>
                          <div className="font-medium">Fiji</div>
                          <div className="text-sm text-muted-foreground">FJD 2,250</div>
                        </div>
                        <div className="text-2xl">🇫🇯</div>
                      </div>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Exchange Rate</span>
                        <span className="font-bold text-green-600">1 AUD = 2.25 FJD</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm font-medium">Transfer Fee</span>
                        <span className="font-bold text-green-600">95% less than banks</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-sm text-muted-foreground">Estimated Arrival</div>
                      <div className="font-bold text-accent">Within seconds</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-responsive-3xl font-bold mb-6">
                Cross-border payments
              </h2>
              <h3 className="text-xl font-semibold text-accent mb-6">
                One integration, limitless cross-border payments
              </h3>
              <p className="text-lg text-muted-foreground mb-8">
                Break down barriers with a platform designed for global reach. 
                Leverage real-time payment processing and FX integration solutions 
                to ensure seamless scaling for international remittances, supplier payments, 
                and payroll across borders.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
                    <Globe className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Global Network</h4>
                    <p className="text-muted-foreground text-sm">
                      Access to 200+ countries and territories through our partner network.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <TrendingUp className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Real-time Rates</h4>
                    <p className="text-muted-foreground text-sm">
                      Live exchange rates updated every minute for transparent pricing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pacific-ocean/10 rounded-lg flex items-center justify-center mt-1">
                    <Shield className="h-4 w-4 text-pacific-ocean" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Compliance Built-in</h4>
                    <p className="text-muted-foreground text-sm">
                      Automatic regulatory compliance across all supported regions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Behind Every Transaction */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              Behind every seamless transaction
            </h2>
            <p className="text-xl text-muted-foreground">
              A robust infrastructure connecting partners, rails, and endpoints across the Pacific.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="pacific-card text-center">
              <CardHeader>
                <CardTitle className="text-primary">Partner</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Regional banks, governments, and financial institutions providing local expertise.
                </p>
              </CardContent>
            </Card>

            <Card className="pacific-card text-center">
              <CardHeader>
                <CardTitle className="text-accent">Manini Pay</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our unified platform orchestrating payments, compliance, and user experience.
                </p>
              </CardContent>
            </Card>

            <Card className="pacific-card text-center">
              <CardHeader>
                <CardTitle className="text-pacific-ocean">Rails</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Global and regional payment networks ensuring fast, secure transactions.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Global Endpoints */}
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-8">Global end-points</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {endpoints.map((endpoint, index) => (
                <Card key={index} className="pacific-card">
                  <CardContent className="pt-6 text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        {endpoint.icon}
                      </div>
                    </div>
                    <h4 className="font-semibold mb-1">{endpoint.name}</h4>
                    <p className="text-2xl font-bold text-primary">{endpoint.count}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Payment Types */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-responsive-3xl font-bold mb-6">
              Power every payment need
            </h2>
            <p className="text-xl text-muted-foreground">
              From individual transfers to enterprise-scale disbursements, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paymentTypes.map((type, index) => (
              <Card key={index} className="pacific-card hover:scale-105 transition-transform">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className={`w-10 h-10 bg-current/10 rounded-lg flex items-center justify-center mr-3 ${type.color}`}>
                      {type.icon}
                    </div>
                    {type.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{type.description}</p>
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
            Ready to transform payments?
          </h2>
          <p className="text-xl opacity-90 mb-10 max-w-3xl mx-auto">
            Let's simplify money movement together. With Manini Pay, you can scale your 
            payment operations while delighting your users.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-4"
              data-testid="button-cta-talk-to-us"
            >
              <Link href="/contact">Talk to us</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4"
              data-testid="button-cta-explore-docs"
            >
              Explore Documentation
            </Button>
          </div>
          
          <div className="mt-8 text-sm opacity-75">
            Free integration consultation • 24/7 developer support • Enterprise SLA available
          </div>
        </div>
      </section>
    </div>
  );
}
