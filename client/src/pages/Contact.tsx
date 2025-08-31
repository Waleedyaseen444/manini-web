import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  insertContactSubmissionSchema, 
  insertEarlyAccessSignupSchema,
  insertCommunityStorySchema,
  type InsertContactSubmission,
  type InsertEarlyAccessSignup,
  type InsertCommunityStory 
} from "@shared/schema";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Users, 
  Heart, 
  Rocket, 
  CheckCircle,
  Building,
  Globe,
  ArrowRight
} from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("early-access");

  // Get early access count
  const { data: earlyAccessData } = useQuery({
    queryKey: ["/api/early-access/count"],
  });

  // Early Access Form
  const earlyAccessForm = useForm<InsertEarlyAccessSignup>({
    resolver: zodResolver(insertEarlyAccessSignupSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      country: "",
      referralSource: undefined,
    },
  });

  const earlyAccessMutation = useMutation({
    mutationFn: async (data: InsertEarlyAccessSignup) => {
      const response = await apiRequest("POST", "/api/early-access", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Welcome to Early Access!",
        description: data.message,
      });
      earlyAccessForm.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/early-access/count"] });
    },
    onError: (error: any) => {
      toast({
        title: "Signup Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  // Contact Form
  const contactForm = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      industry: undefined,
      message: "",
      submissionType: "general",
      isNewsletterSubscribed: false,
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: data.message,
      });
      contactForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Send Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  // Community Story Form
  const storyForm = useForm<InsertCommunityStory>({
    resolver: zodResolver(insertCommunityStorySchema),
    defaultValues: {
      name: "",
      email: "",
      location: "",
      story: "",
      challengesFaced: "",
      isPublic: false,
    },
  });

  const storyMutation = useMutation({
    mutationFn: async (data: InsertCommunityStory) => {
      const response = await apiRequest("POST", "/api/community-stories", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Story Shared!",
        description: data.message,
      });
      storyForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onEarlyAccessSubmit = (data: InsertEarlyAccessSignup) => {
    earlyAccessMutation.mutate(data);
  };

  const onContactSubmit = (data: InsertContactSubmission) => {
    contactMutation.mutate(data);
  };

  const onStorySubmit = (data: InsertCommunityStory) => {
    storyMutation.mutate(data);
  };

  const currentCount = (earlyAccessData as any)?.count || 2847;
  const totalSpots = 6153;
  const progress = Math.min((currentCount / totalSpots) * 100, 100);

  return (
    <div className="min-h-screen py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Join the Movement
          </Badge>
          <h1 className="text-responsive-4xl font-bold mb-6">
            Amplify Your Impact <span className="pacific-text-gradient">Today</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're inviting visionary individuals and organizations to join us in shaping the Pacific's 
            financial future. Your voice matters in building the first hybrid payment platform.
          </p>
        </div>

        {/* Progress Indicator */}
        <Card className="mb-12 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Early Access Progress</h3>
              <p className="text-lg mb-4">
                <span className="font-bold text-primary">{currentCount.toLocaleString()}</span> joined • 
                <span className="font-bold text-accent"> {(totalSpots - currentCount).toLocaleString()}</span> spots left
              </p>
              <div className="w-full max-w-md mx-auto bg-muted rounded-full h-3 mb-4">
                <div 
                  className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-1000" 
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Join {(totalSpots - currentCount).toLocaleString()} other changemakers in the Pacific
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="early-access" className="flex items-center space-x-2" data-testid="tab-early-access">
              <Rocket className="h-4 w-4" />
              <span>Early Access</span>
            </TabsTrigger>
            <TabsTrigger value="partnership" className="flex items-center space-x-2" data-testid="tab-partnership">
              <Building className="h-4 w-4" />
              <span>Partnership</span>
            </TabsTrigger>
            <TabsTrigger value="story" className="flex items-center space-x-2" data-testid="tab-story">
              <Heart className="h-4 w-4" />
              <span>Share Story</span>
            </TabsTrigger>
          </TabsList>

          {/* Early Access Tab */}
          <TabsContent value="early-access">
            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="pacific-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Rocket className="h-6 w-6 text-primary mr-3" />
                    Join Early Access
                  </CardTitle>
                  <CardDescription>
                    Be among the first to experience Manini Pay when we launch. Get exclusive benefits and priority access.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={earlyAccessForm.handleSubmit(onEarlyAccessSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="earlyFirstName">First Name</Label>
                        <Input
                          id="earlyFirstName"
                          {...earlyAccessForm.register("firstName")}
                          placeholder="Maria"
                          data-testid="input-early-first-name"
                        />
                        {earlyAccessForm.formState.errors.firstName && (
                          <p className="text-sm text-destructive">{earlyAccessForm.formState.errors.firstName.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="earlyLastName">Last Name</Label>
                        <Input
                          id="earlyLastName"
                          {...earlyAccessForm.register("lastName")}
                          placeholder="Tavani"
                          data-testid="input-early-last-name"
                        />
                        {earlyAccessForm.formState.errors.lastName && (
                          <p className="text-sm text-destructive">{earlyAccessForm.formState.errors.lastName.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="earlyEmail">Email Address *</Label>
                      <Input
                        id="earlyEmail"
                        type="email"
                        {...earlyAccessForm.register("email")}
                        placeholder="maria@example.com"
                        required
                        data-testid="input-early-email"
                      />
                      {earlyAccessForm.formState.errors.email && (
                        <p className="text-sm text-destructive">{earlyAccessForm.formState.errors.email.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="earlyCountry">Country/Region</Label>
                      <Input
                        id="earlyCountry"
                        {...earlyAccessForm.register("country")}
                        placeholder="Fiji"
                        data-testid="input-early-country"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="earlyReferral">How did you hear about us?</Label>
                      <Select onValueChange={(value: any) => earlyAccessForm.setValue("referralSource", value)}>
                        <SelectTrigger data-testid="select-early-referral">
                          <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="social_media" data-testid="option-referral-social">Social Media</SelectItem>
                          <SelectItem value="word_of_mouth" data-testid="option-referral-word">Word of Mouth</SelectItem>
                          <SelectItem value="search_engine" data-testid="option-referral-search">Search Engine</SelectItem>
                          <SelectItem value="partner_referral" data-testid="option-referral-partner">Partner Referral</SelectItem>
                          <SelectItem value="event" data-testid="option-referral-event">Event</SelectItem>
                          <SelectItem value="other" data-testid="option-referral-other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full btn-nymcard" 
                      disabled={earlyAccessMutation.isPending}
                      data-testid="button-submit-early-access"
                    >
                      {earlyAccessMutation.isPending ? "Joining..." : "Join Early Access"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="pacific-card">
                  <CardHeader>
                    <CardTitle className="text-primary">Early Access Benefits</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Exclusive Preview Access</p>
                        <p className="text-sm text-muted-foreground">Be first to test features before public launch</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Direct Feedback Channel</p>
                        <p className="text-sm text-muted-foreground">Shape the platform with your input</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Priority Support</p>
                        <p className="text-sm text-muted-foreground">Dedicated assistance when you need it</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Launch Day Perks</p>
                        <p className="text-sm text-muted-foreground">Special benefits and recognition</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-pacific-ocean/10 to-pacific-teal/10 border-pacific-ocean/20">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <Users className="h-12 w-12 text-pacific-ocean mx-auto mb-4" />
                      <h3 className="font-bold mb-2">Join the Community</h3>
                      <p className="text-sm text-muted-foreground">
                        Connect with other early adopters and stay updated on our progress toward October 24th launch.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Partnership Tab */}
          <TabsContent value="partnership">
            <Card className="pacific-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="h-6 w-6 text-accent mr-3" />
                  Partnership Opportunities
                </CardTitle>
                <CardDescription>
                  Partner with us to extend financial inclusion across the Pacific. Whether you're a bank, 
                  government, NGO, or fintech company, let's build the future together.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={contactForm.handleSubmit((data) => onContactSubmit({...data, submissionType: "partnership"}))} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="partnerFirstName">First Name *</Label>
                      <Input
                        id="partnerFirstName"
                        {...contactForm.register("firstName")}
                        placeholder="James"
                        required
                        data-testid="input-partner-first-name"
                      />
                      {contactForm.formState.errors.firstName && (
                        <p className="text-sm text-destructive">{contactForm.formState.errors.firstName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partnerLastName">Last Name *</Label>
                      <Input
                        id="partnerLastName"
                        {...contactForm.register("lastName")}
                        placeholder="Koroi"
                        required
                        data-testid="input-partner-last-name"
                      />
                      {contactForm.formState.errors.lastName && (
                        <p className="text-sm text-destructive">{contactForm.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="partnerEmail">Email Address *</Label>
                      <Input
                        id="partnerEmail"
                        type="email"
                        {...contactForm.register("email")}
                        placeholder="james@organization.com"
                        required
                        data-testid="input-partner-email"
                      />
                      {contactForm.formState.errors.email && (
                        <p className="text-sm text-destructive">{contactForm.formState.errors.email.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partnerPhone">Phone Number</Label>
                      <Input
                        id="partnerPhone"
                        {...contactForm.register("phone")}
                        placeholder="+679 123 4567"
                        data-testid="input-partner-phone"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="partnerCompany">Organization</Label>
                      <Input
                        id="partnerCompany"
                        {...contactForm.register("company")}
                        placeholder="Reserve Bank of Fiji"
                        data-testid="input-partner-company"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="partnerIndustry">Industry</Label>
                      <Select onValueChange={(value: any) => contactForm.setValue("industry", value)}>
                        <SelectTrigger data-testid="select-partner-industry">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fintech" data-testid="option-industry-fintech">Fintech</SelectItem>
                          <SelectItem value="banking" data-testid="option-industry-banking">Banking</SelectItem>
                          <SelectItem value="technology" data-testid="option-industry-technology">Technology</SelectItem>
                          <SelectItem value="non-profit" data-testid="option-industry-nonprofit">Non-Profit</SelectItem>
                          <SelectItem value="government" data-testid="option-industry-government">Government</SelectItem>
                          <SelectItem value="education" data-testid="option-industry-education">Education</SelectItem>
                          <SelectItem value="healthcare" data-testid="option-industry-healthcare">Healthcare</SelectItem>
                          <SelectItem value="other" data-testid="option-industry-other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="partnerMessage">Partnership Interest *</Label>
                    <Textarea
                      id="partnerMessage"
                      {...contactForm.register("message")}
                      placeholder="Tell us about your organization and how you'd like to partner with Manini Pay. What value can we create together for Pacific communities?"
                      rows={5}
                      required
                      data-testid="textarea-partner-message"
                    />
                    {contactForm.formState.errors.message && (
                      <p className="text-sm text-destructive">{contactForm.formState.errors.message.message}</p>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="partnerNewsletter"
                      onCheckedChange={(checked) => contactForm.setValue("isNewsletterSubscribed", !!checked)}
                      data-testid="checkbox-partner-newsletter"
                    />
                    <Label htmlFor="partnerNewsletter" className="text-sm">
                      Subscribe to partnership updates and Pacific fintech insights
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full btn-nymcard" 
                    disabled={contactMutation.isPending}
                    data-testid="button-submit-partnership"
                  >
                    {contactMutation.isPending ? "Sending..." : "Submit Partnership Inquiry"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Share Story Tab */}
          <TabsContent value="story">
            <Card className="pacific-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-6 w-6 text-pacific-coral mr-3" />
                  Share Your Story
                </CardTitle>
                <CardDescription>
                  Help us understand the real challenges your community faces with financial access. 
                  Your story matters and drives our mission.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={storyForm.handleSubmit(onStorySubmit)} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="storyName">Name *</Label>
                      <Input
                        id="storyName"
                        {...storyForm.register("name")}
                        placeholder="Salote Vuki"
                        required
                        data-testid="input-story-name"
                      />
                      {storyForm.formState.errors.name && (
                        <p className="text-sm text-destructive">{storyForm.formState.errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="storyEmail">Email Address *</Label>
                      <Input
                        id="storyEmail"
                        type="email"
                        {...storyForm.register("email")}
                        placeholder="salote@example.com"
                        required
                        data-testid="input-story-email"
                      />
                      {storyForm.formState.errors.email && (
                        <p className="text-sm text-destructive">{storyForm.formState.errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storyLocation">Location</Label>
                    <Input
                      id="storyLocation"
                      {...storyForm.register("location")}
                      placeholder="Nuku'alofa, Tonga"
                      data-testid="input-story-location"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storyChallenges">Financial Challenges</Label>
                    <Textarea
                      id="storyChallenges"
                      {...storyForm.register("challengesFaced")}
                      placeholder="Describe the financial challenges you or your community face (e.g., high remittance fees, lack of banking access, etc.)"
                      rows={3}
                      data-testid="textarea-story-challenges"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storyContent">Your Story *</Label>
                    <Textarea
                      id="storyContent"
                      {...storyForm.register("story")}
                      placeholder="Share your experience with financial services in the Pacific. How would instant, affordable money transfers change your life or community?"
                      rows={5}
                      required
                      data-testid="textarea-story-content"
                    />
                    {storyForm.formState.errors.story && (
                      <p className="text-sm text-destructive">{storyForm.formState.errors.story.message}</p>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="storyPublic"
                      onCheckedChange={(checked) => storyForm.setValue("isPublic", !!checked)}
                      data-testid="checkbox-story-public"
                    />
                    <Label htmlFor="storyPublic" className="text-sm">
                      I agree to share my story publicly to help others understand the need for financial inclusion
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full btn-nymcard" 
                    disabled={storyMutation.isPending}
                    data-testid="button-submit-story"
                  >
                    {storyMutation.isPending ? "Sharing..." : "Share Your Story"}
                    <Heart className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Information */}
        <Card className="mt-16 pacific-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-6 w-6 text-primary mr-3" />
              Get in Touch
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">General Inquiries</h4>
                  <p className="text-muted-foreground">welcome@maninipay.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-accent mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-muted-foreground">+61 4 51059746</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-pacific-ocean mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Pacific Region</h4>
                  <p className="text-muted-foreground">Serving Pacific & Asia-Pacific Communities</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            ✓ Privacy Assured: Your Data, Secured and Respected. <br />
            Join Leaders Shaping Asia-Pacific Inclusion!
          </p>
        </div>
      </div>
    </div>
  );
}
