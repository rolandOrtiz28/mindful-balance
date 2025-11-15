import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Brain, Heart, Sparkles, Users, Target, Clock } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Individual Hypnotherapy",
    description: "Transform limiting beliefs and unwanted behaviors through guided hypnotic states. Access your subconscious mind to create lasting change at the deepest level.",
    whoItHelps: "Anyone struggling with habits, fears, phobias, or limiting beliefs",
    outcomes: "Permanent behavioral change, reduced anxiety, increased confidence",
    duration: "60-90 minute sessions",
  },
  {
    icon: Heart,
    title: "Counseling & Psychotherapy",
    description: "Professional therapeutic support integrating CBT, solution-focused therapy, and psychodynamic approaches. Create a safe space to explore emotions and develop coping strategies.",
    whoItHelps: "Individuals facing depression, relationship issues, or life transitions",
    outcomes: "Improved emotional regulation, better relationships, personal growth",
    duration: "60 minute sessions",
  },
  {
    icon: Sparkles,
    title: "Stress & Anxiety Management",
    description: "Learn evidence-based techniques to manage stress, reduce anxiety, and restore inner peace. Combine mindfulness, breathing exercises, and cognitive strategies.",
    whoItHelps: "People experiencing chronic stress, burnout, or anxiety disorders",
    outcomes: "Reduced stress levels, better sleep, improved daily functioning",
    duration: "60 minute sessions or 4-week programs",
  },
  {
    icon: Users,
    title: "Trauma Recovery",
    description: "Safe, compassionate support for healing from past trauma using gentle, trauma-informed approaches. Process difficult experiences at your own pace.",
    whoItHelps: "Survivors of trauma, PTSD, or adverse childhood experiences",
    outcomes: "Reduced trauma symptoms, emotional healing, restored sense of safety",
    duration: "60-90 minute sessions, long-term support available",
  },
  {
    icon: Target,
    title: "Behavioral Change",
    description: "Target specific habits, addictions, or patterns you want to change. Combine hypnotherapy with behavioral strategies for maximum effectiveness.",
    whoItHelps: "Those wanting to quit smoking, lose weight, or break unwanted habits",
    outcomes: "Sustainable behavior change, increased motivation, better self-control",
    duration: "60 minute sessions, typically 4-8 sessions",
  },
  {
    icon: Clock,
    title: "Mindfulness & Emotional Regulation",
    description: "Develop mindfulness skills and emotional intelligence. Learn to observe thoughts and feelings without being overwhelmed by them.",
    whoItHelps: "Anyone seeking greater emotional balance and self-awareness",
    outcomes: "Enhanced emotional stability, better stress response, increased presence",
    duration: "60 minute sessions or 8-week programs",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-6">
              Services & Therapeutic Approaches
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive, evidence-based treatment tailored to your unique needs. All services available online via Zoom or in-person at our Helsinki office.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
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
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-semibold text-primary mb-1">Who It Helps:</p>
                        <p className="text-sm text-muted-foreground">{service.whoItHelps}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-secondary mb-1">Expected Outcomes:</p>
                        <p className="text-sm text-muted-foreground">{service.outcomes}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-accent-warm mb-1">Duration:</p>
                        <p className="text-sm text-muted-foreground">{service.duration}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Session Formats */}
          <div className="bg-gradient-subtle rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Session Formats
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">Computer</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Online Sessions</h3>
                <p className="text-muted-foreground">
                  Convenient, secure video sessions via Zoom. Perfect for busy schedules or remote clients. All services available online.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-secondary-light flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">Building</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">In-Person Sessions</h3>
                <p className="text-muted-foreground">
                  Professional office in Helsinki. Comfortable, private setting designed for healing and transformation.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-card border-2 border-border rounded-2xl p-12 shadow-card">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Not Sure Which Service Is Right for You?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Book a free 30-minute consultation to discuss your needs and create a personalized treatment plan.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-hero hover:opacity-90 transition-opacity text-lg">
                Book Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Services;