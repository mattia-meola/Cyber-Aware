import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { fadeIn } from "@/lib/animations";

const steps = [
  {
    number: "1",
    title: "Sign Up",
    description: "Join our waitlist to be among the first to access our platform when it launches.",
    delay: 0.2
  },
  {
    number: "2",
    title: "Get Early Access",
    description: "Receive your invitation and set up your account with personalized onboarding.",
    delay: 0.4
  },
  {
    number: "3",
    title: "Transform Your Workflow",
    description: "Experience the full capabilities of our platform and see the difference it makes.",
    delay: 0.6
  }
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-primary-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Getting started is simple. Our intuitive platform guides you every step of the way.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeIn}
              custom={step.delay}
            >
              <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <span className="text-blue-500 text-3xl font-bold">{step.number}</span>
                
                {index < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden md:block">
                    <ChevronRight className="w-8 h-8 text-blue-500" />
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="#waitlist">
            <Button 
              className="bg-blue-500 hover:bg-blue-600 text-white transform transition-transform hover:scale-105"
              size="lg"
            >
              Join the Waitlist Now
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
