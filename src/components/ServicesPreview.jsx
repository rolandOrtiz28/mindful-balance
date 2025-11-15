import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Brain, Heart, Sparkles, Users, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Clinical Hypnotherapy",
    description: "Transform limiting beliefs and behaviors through guided hypnotic states, accessing your subconscious for lasting change.",
  },
  {
    icon: Heart,
    title: "Counseling & Psychotherapy",
    description: "Professional therapeutic support integrating evidence-based approaches for emotional well-being and personal growth.",
  },
  {
    icon: Sparkles,
    title: "Stress & Anxiety Management",
    description: "Learn effective techniques to manage stress, reduce anxiety, and restore your inner peace and balance.",
  },
  {
    icon: Users,
    title: "Trauma Recovery",
    description: "Safe, compassionate support for healing from past trauma and developing healthy coping mechanisms.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            How I Can Help You
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Integrating hypnotherapy with psychological counseling for comprehensive, personalized care
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-soft"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-primary-light flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Link to="/services">
            <Button size="lg" className="bg-gradient-hero hover:opacity-90 transition-opacity group">
              View All Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;