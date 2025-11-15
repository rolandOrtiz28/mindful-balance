import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "After just two sessions with Karita, my anxiety levels dropped dramatically. I finally feel in control again and can face challenges with confidence.",
    author: "Client, Singapore",
  },
  {
    text: "The combination of Hypnotherapy and Counseling helped me overcome trauma I'd been carrying for years. Life-changing experience.",
    author: "Client, Los Angeles",
  },
  {
    text: "Karita Fischer is a very knowledgeable, caring and compassionate therapist. I have tried many approuches before, but this really worked. Even though I felt suicidal, I saw the light at the end of tunnel again. Thank you Karita 🙏❤️",
    author: "Client, Helsinki Finland",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            What Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real experiences from people who found lasting change
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 shadow-card hover:shadow-soft transition-shadow">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-primary mb-4 opacity-50" />
                <p className="text-muted-foreground leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>
                <p className="text-sm font-medium text-foreground">
                  — {testimonial.author}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;