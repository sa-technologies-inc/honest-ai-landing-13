
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight } from "lucide-react";

const CEOCorner = () => {
  return (
    <section id="ceo-corner" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            CEO Corner
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Leadership Insights
          </h2>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="flex flex-col items-center md:min-w-[240px]">
            <Avatar className="h-48 w-48 rounded-full border-4 border-primary/10 mb-6 shadow-xl">
              <AvatarImage src="/lovable-uploads/a37f63f3-2a7a-4d36-b171-bafde8788804.png" alt="Manoj Joshi" />
              <AvatarFallback className="text-4xl">MJ</AvatarFallback>
            </Avatar>
            <h3 className="text-2xl font-semibold mb-1">Manoj Joshi</h3>
            <p className="text-muted-foreground mb-4">Founder & CEO</p>
            <a 
              href="#" 
              className="flex items-center text-primary hover:underline gap-1 group transition-all duration-300"
            >
              Meet Our Leadership
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-8 flex-1 shadow-sm">
            <blockquote className="text-lg leading-relaxed">
              <p className="mb-6">
                "Our mission at Honest AI isn't just to develop technology—it's to build trust. In an industry filled with hype and exaggeration, we choose to take a different path: delivering practical AI solutions that actually work, with transparent timelines and honest communication. We believe that's the foundation for any successful partnership."
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CEOCorner;
