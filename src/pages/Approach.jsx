import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, BookOpen, Heart, CheckCircle } from "lucide-react";

const Approach = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-6">
              My Therapeutic Approach
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
             Comprehensive, evidence-based treatment tailored to your unique needs. All services available online via Zoom or WhatsApp.
            </p>
          </div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="prose prose-lg max-w-none">
              <Card className="border-2 mb-8">
                <CardHeader>
                  <CardTitle className="text-3xl">Individual Hypnotherapy</CardTitle>
                </CardHeader>
                <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
                    Transform Limiting Beliefs and unwanted behaviors through guided hypnotic states.
Access your subconscious mind to create lasting change at the deepest level.
Whom it helps?
Anyone struggling with any emotional or behavioral issues, bad habits and fears.
                  </p>
                  
                </CardContent>
                <CardHeader>
                  <CardTitle className="text-3xl">Stress & Anxiety Management</CardTitle>
                </CardHeader>
                 <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
                   Learn evidence-based techniques to manage Stress, reduce Anxiety, and restore Inner Peace. Combine Mindfulness, breathing exercises, and cognitive strategies
Whom it Helps?
People experiencing chronic stress, panic attacks, burnout or anxiety disorders.
                  </p>
                  
                </CardContent>
                <CardHeader>
                  <CardTitle className="text-3xl">Behavioral Change</CardTitle>
                </CardHeader>
                 <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
                   Target specific habits, addictions, or patterns you want to change. Combine hypnotherapy with behavioral strategies for maximum effectiveness.
Whom it helps?
Those wanting to quit smoking, using drugs and/or alcohol as coping mechanisms and weight management.
                  </p>
                  
                </CardContent>
                <CardHeader>
                  <CardTitle className="text-3xl">Counseling & Psychotherapy</CardTitle>
                </CardHeader>
                 <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
               Professional therapeutic support integrating CBT, solution-focused therapy, EMDR, EFT and psychodynamic approaches.
Create a safe space to explore emotions and develop better coping strategies.
Whom it helps?
Individuals facing Depression, relationship issues, or other life transitions.
Expected outcomes:
(Add Happiness)
                  </p>
                  
                </CardContent>
                 <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
              Online sessions 
Convenient, secure video sessions via Zoom or WhatsApp
                  </p>
                  
                </CardContent>
              </Card>
            </div>
          </div>

          {/* The Science */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              The Science Behind Hypnotherapy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6">
                  <BookOpen className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Evidence-Based</h3>
                  <p className="text-muted-foreground">
                   Hypnotherapy is supported by decades of research showing effectiveness for Anxiety, Depression, Stress, Trauma, habits, pain management and much more.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-secondary transition-all">
                <CardContent className="pt-6">
                  <Shield className="w-12 h-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Safe & Natural</h3>
                  <p className="text-muted-foreground">
                    Hypnosis is a natural state of focused attention. You remain aware and in control throughout the process.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-accent-warm transition-all">
                <CardContent className="pt-6">
                  <Heart className="w-12 h-12 text-accent-warm mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Client-Centered</h3>
                  <p className="text-muted-foreground">
                    Every session is tailored to your needs, values, and goals. You are an active participant in your healing journey.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Frameworks */}
          <div className="bg-gradient-subtle rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Evidence-Based Frameworks
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cognitive-Behavioral Therapy (CBT)</h3>
                  <p className="text-muted-foreground">
                    Identify and change negative thought patterns that contribute to emotional distress and problematic behaviors.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Solution-Focused Therapy</h3>
                  <p className="text-muted-foreground">
                    Focus on your strengths and resources to create practical solutions and achieve your goals efficiently.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-accent-warm flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Psychodynamic Insights</h3>
                  <p className="text-muted-foreground">
                    Understand how past experiences influence current patterns, gaining deeper self-awareness and freedom.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Mindfulness-Based Approaches</h3>
                  <p className="text-muted-foreground">
                    Cultivate present-moment awareness and emotional regulation through mindfulness practices.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Ethics */}
          <Card className="border-2 max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center">
                <Shield className="w-8 h-8 text-primary mr-3" />
                Ethics & Professional Standards
              </CardTitle>
              <CardDescription className="text-base">
                Your trust and safety are paramount
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                I adhere to the highest ethical standards in my practice, including:
              </p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Complete confidentiality (GDPR compliant)</li>
                <li>Informed consent and transparent communication</li>
                <li>Respect for client autonomy and values</li>
                <li>Cultural sensitivity and non-discrimination</li>
                <li>Ongoing professional development and supervision</li>
                <li>Clear boundaries and professional conduct</li>
              </ul>
              <p className="pt-4 font-medium text-foreground">
                Professional memberships: Two Masters Degrees from the best universities in Finland, PhD in Psychology progress in the University of Helsinki Finland, NGH The National Guild of Hypnotists, the USA & IMDHA, International Medical and Dental Hypnotherapy Association, the USA
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Approach;