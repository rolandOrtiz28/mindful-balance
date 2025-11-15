import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <Calendar className="w-16 h-16 mx-auto mb-6 opacity-90" />
        <h2 className="text-4xl font-bold mb-4">
          Ready to Begin Your Journey?
        </h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Book a free 30-minute consultation to discuss your needs and how I can help you achieve lasting transformation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg bg-background text-foreground hover:bg-background/90 group"
            >
              Book Free Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/services">
            <Button
              size="lg"
              variant="outline"
              className="text-lg border-2 border-primary-foreground text-primary hover:bg-primary-foreground hover:text-secondary"
            >
              Learn More
            </Button>
          </Link>
        </div>
        <p className="mt-6 text-sm opacity-80">
          Sessions available online and in-person | English & Finnish
        </p>
      </div>
    </section>
  );
};

export default CTASection;