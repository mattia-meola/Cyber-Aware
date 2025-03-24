import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { fadeIn, slideRight } from "@/lib/animations";

export default function HeroSection() {
  return (
    <section className="pt-20 pb-24 bg-gradient-to-b from-white to-primary-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div 
            className="md:w-1/2 md:pr-8 mb-10 md:mb-0"
            initial="hidden"
            animate="visible"
            variants={slideRight}
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              The Next Generation <span className="text-blue-500">Product</span> You've Been Waiting For
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Transform the way you work with our innovative solution. Be among the first to experience it.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#waitlist">
                <Button 
                  className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white transform transition-transform hover:scale-105"
                  size="lg"
                >
                  Join the Waitlist
                </Button>
              </a>
              <a href="#how-it-works">
                <Button 
                  className="w-full sm:w-auto bg-violet-500 hover:bg-violet-600 text-white transform transition-transform hover:scale-105"
                  size="lg"
                >
                  Learn More
                </Button>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className="md:w-1/2"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Product visualization" 
              className="rounded-xl shadow-xl max-w-full h-auto" 
              width="600" 
              height="400"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
