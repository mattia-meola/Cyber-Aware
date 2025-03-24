import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { fadeIn } from "@/lib/animations";

const testimonials = [
  {
    initials: "JD",
    name: "Jane Doe",
    role: "Marketing Director",
    quote: "This product has completely transformed how our team collaborates. The intuitive design makes it easy to get everyone on board.",
    stars: 5,
    delay: 0.1
  },
  {
    initials: "JS",
    name: "John Smith",
    role: "Product Manager",
    quote: "We've increased our productivity by 30% since implementing this solution. The automation features alone have saved us countless hours.",
    stars: 5,
    delay: 0.2
  },
  {
    initials: "SP",
    name: "Sarah Parker",
    role: "Tech Lead",
    quote: "The security features are top-notch, which was a major concern for us. Integration with our existing tools was seamless and well-documented.",
    stars: 5,
    delay: 0.3
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Beta Users Are Saying</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our early access users love what we're building. Here's what they have to say.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeIn}
              custom={testimonial.delay}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
                      <span className="text-primary-500 font-semibold">{testimonial.initials}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">{testimonial.quote}</p>
                  
                  <div className="mt-4 flex">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
