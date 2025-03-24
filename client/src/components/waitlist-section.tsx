import { motion } from "framer-motion";
import WaitlistForm from "@/components/ui/waitlist-form";
import { slideUp } from "@/lib/animations";

export default function WaitlistSection() {
  return (
    <section id="waitlist" className="py-20 bg-gradient-to-r from-blue-500 to-violet-500 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join Our Waitlist</h2>
          <p className="text-xl opacity-90 mb-8">
            Be the first to experience our product when it launches. Enter your email to secure your spot.
          </p>
        </div>
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={slideUp}
        >
          <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
            <WaitlistForm />
          </div>
        </motion.div>
        
        <div className="max-w-lg mx-auto mt-10 text-center text-white opacity-80">
          <p>
            Already on the waitlist? <a href="#" className="underline font-medium">Check your position</a>
          </p>
        </div>
      </div>
    </section>
  );
}
