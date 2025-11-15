import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, Heart, Users } from "lucide-react";
import professionalImage from "@/assets/Karita.png";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h1 className="text-5xl font-bold text-foreground mb-6">
                About Me
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                With over 29 years of experience, I've dedicated my career to helping individuals overcome emotional, mental, and behavioral challenges through evidence-based hypnotherapy and counseling.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My integrated approach combines the transformative power of clinical hypnotherapy with traditional psychological methods, creating a holistic path to lasting change and emotional freedom.
              </p>
            </div>
            <div className="relative">
              <img
                src={professionalImage}
                alt="Professional therapy setting"
                className="rounded-2xl shadow-soft w-full"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/10 to-secondary/10" />
            </div>
          </div>

          {/* Credentials */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Professional Credentials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6">
                  <GraduationCap className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Education</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• PhD in Psychology (in progress)</li>
                    <li>• Master's in Social Psychology, Finland</li>
                    <li>• Master's in Social Work, Finland</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-secondary transition-all">
                <CardContent className="pt-6">
                  <Award className="w-12 h-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Certifications</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Certified Clinical Hypnotherapist</li>
                    <li>• Senior Counselor License</li>
                    <li>• U.S.-Based Hypnotherapy Certifications</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-accent-warm transition-all">
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-accent-warm mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Experience</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 29+ years in mental health</li>
                    <li>• Thousands of successful client transformations</li>
                    <li>• Bilingual practice (English & Finnish)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6">
                  <Heart className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Specializations</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Anxiety & stress disorders</li>
                    <li>• Trauma & PTSD recovery</li>
                    <li>• Behavioral change & habits</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Philosophy */}
          <div className="bg-gradient-subtle rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
              My Therapeutic Philosophy
            </h2>
            <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I believe that true healing comes from addressing both the conscious and subconscious mind. By integrating clinical hypnotherapy with evidence-based counseling approaches, I help clients access deeper levels of awareness and create sustainable change.
              </p>
              <p>
                My approach is client-centered, compassionate, and rooted in the latest psychological research. Each session is tailored to your unique needs, combining techniques from cognitive-behavioral therapy (CBT), solution-focused therapy, and mindfulness practices.
              </p>
              <p>
                Whether you're dealing with anxiety, trauma, limiting beliefs, or seeking personal growth, I'm here to guide you on your journey toward emotional balance and lasting freedom.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;