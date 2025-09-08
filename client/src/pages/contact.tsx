import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  serviceInterest: z.string().min(1, "Please select a service"),
  projectDetails: z.string().min(10, "Please provide more details about your project")
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      serviceInterest: "",
      projectDetails: ""
    }
  });

  const submitContactForm = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Message sent!",
        description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "There was a problem sending your message. Please try again.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: ContactFormData) => {
    submitContactForm.mutate(data);
  };

  const services = [
    { value: "crowdfunding", label: "Crowdfunding Campaign" },
    { value: "d2c", label: "D2C Branding" },
    { value: "b2b", label: "B2B Branding" },
    { value: "multiple", label: "Multiple Services" },
    { value: "other", label: "Other" }
  ];

  const helpItems = [
    "Crowdfunding Campaign Strategy & Execution",
    "D2C Brand Development & Digital Marketing",
    "B2B Brand Positioning & Content Strategy",
    "Video Production & Creative Assets",
    "Email Marketing & Database Management"
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-contact-hero-title">
              Let's Work <span className="text-primary">Together</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-contact-hero-description">
              If you're as passionate as we are about making a tangible impact, we should work together. Get in touch and let's start a conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="fade-in">
              {!isSubmitted ? (
                <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
                  <h2 className="text-3xl font-bold text-card-foreground mb-8" data-testid="text-form-title">
                    Start Your Project
                  </h2>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="John" 
                                  {...field} 
                                  data-testid="input-firstName"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Doe" 
                                  {...field} 
                                  data-testid="input-lastName"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email" 
                                placeholder="john@company.com" 
                                {...field} 
                                data-testid="input-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="serviceInterest"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Service Interest</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-serviceInterest">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {services.map((service) => (
                                  <SelectItem key={service.value} value={service.value}>
                                    {service.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="projectDetails"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Project Details</FormLabel>
                            <FormControl>
                              <Textarea 
                                rows={4} 
                                placeholder="Tell us about your project goals, timeline, and any specific requirements..." 
                                {...field} 
                                data-testid="textarea-projectDetails"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        disabled={submitContactForm.isPending}
                        data-testid="button-submit"
                      >
                        {submitContactForm.isPending ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </Form>
                </div>
              ) : (
                <div className="bg-card rounded-2xl p-8 shadow-lg border border-border text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-card-foreground mb-4" data-testid="text-success-title">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-muted-foreground mb-6" data-testid="text-success-description">
                    Thank you for your inquiry. We'll review your project details and get back to you within 24 hours 
                    with next steps and a preliminary consultation.
                  </p>
                  <Button 
                    onClick={() => {
                      setIsSubmitted(false);
                      form.reset();
                    }}
                    variant="outline"
                    data-testid="button-send-another"
                  >
                    Send Another Message
                  </Button>
                </div>
              )}
            </div>

            {/* Contact Information */}
            <div className="fade-in stagger-2">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-contact-info-title">
                    Get in Touch
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Phone</p>
                        <p className="text-muted-foreground" data-testid="text-phone">+44 7814607361</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                        <Mail className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Email</p>
                        <p className="text-muted-foreground" data-testid="text-email">sfoux@cobblefox.co.uk</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Address</p>
                        <p className="text-muted-foreground" data-testid="text-address">
                          4 Sunny Close<br />
                          NW4 1RS, London
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4" data-testid="text-help-title">
                    What We Can Help With
                  </h4>
                  <ul className="space-y-3">
                    {helpItems.map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <img 
                          src="@assets/image_1757362454165.png" 
                          alt="" 
                          className="w-4 h-4 flex-shrink-0"
                        />
                        <span className="text-muted-foreground" data-testid={`text-help-item-${index}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-primary/10 to-secondary/5 p-6 rounded-xl">
                  <h4 className="font-semibold text-foreground mb-3" data-testid="text-cta-title">
                    Ready to Start Your Campaign?
                  </h4>
                  <p className="text-muted-foreground text-sm mb-4" data-testid="text-cta-description">
                    Book a free 30-minute strategy session to discuss your goals and how we can help achieve them.
                  </p>
                  <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" data-testid="button-book-call">
                    Book Strategy Call
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-faq-title">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-faq-description">
              Quick answers to common questions about our services and process
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                question: "How long does a typical campaign take?",
                answer: "Campaign timelines vary based on scope, but most projects range from 8-16 weeks from strategy development to launch."
              },
              {
                question: "Do you work with startups or just established companies?",
                answer: "We work with businesses of all sizes, from early-stage startups to established enterprises, tailoring our approach to each client's needs."
              },
              {
                question: "What's included in your crowdfunding campaign service?",
                answer: "Our full-service package includes strategy, creative development, video production, social media, email marketing, and ongoing optimization."
              },
              {
                question: "Can you help with ongoing marketing after launch?",
                answer: "Yes, we offer ongoing support and optimization services to ensure your campaign or brand continues to perform after the initial launch."
              }
            ].map((faq, index) => (
              <div key={index} className={`bg-card rounded-xl p-6 shadow-md border border-border fade-in stagger-${index + 1}`}>
                <h4 className="font-semibold text-foreground mb-3" data-testid={`text-faq-question-${index}`}>
                  {faq.question}
                </h4>
                <p className="text-muted-foreground" data-testid={`text-faq-answer-${index}`}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
