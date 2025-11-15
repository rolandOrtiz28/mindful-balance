import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-therapy.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Serene therapy environment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block mb-4 px-4 py-2 bg-primary-light rounded-full">
            <p className="text-sm font-medium text-primary">
              29+ Years of Professional Experience
            </p>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Create Lasting Emotional Balance & Freedom
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Evidence-based hypnotherapy and counseling to help you overcome emotional challenges,
            rewire limiting beliefs, and achieve lasting transformation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-hero hover:opacity-90 transition-opacity text-lg group">
                Book Free Consultation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="text-lg border-2">
                Explore Services
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">29+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-secondary">100%</p>
              <p className="text-sm text-muted-foreground">Confidential</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent-warm">2</p>
              <p className="text-sm text-muted-foreground">Languages</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;