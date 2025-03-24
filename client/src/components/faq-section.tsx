import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { fadeIn } from "@/lib/animations";

const faqs = [
  {
    question: "When will the product be available?",
    answer: "We're planning to launch in Q3 2023. Waitlist members will get early access before the public release.",
    delay: 0.1
  },
  {
    question: "Is there a cost to join the waitlist?",
    answer: "No, joining the waitlist is completely free. You'll be among the first to know when we launch and get exclusive early-bird pricing.",
    delay: 0.2
  },
  {
    question: "What platforms will be supported?",
    answer: "Our product will be available as a web application, with native mobile apps for iOS and Android launching shortly after the initial release.",
    delay: 0.3
  },
  {
    question: "Will there be an API for developers?",
    answer: "Yes, we're building a comprehensive API that will allow developers to integrate with our platform and extend its functionality.",
    delay: 0.4
  },
  {
    question: "How does the waitlist priority work?",
    answer: "Waitlist priority is determined by signup date, with earlier members getting access first. You can improve your position by referring friends to join.",
    delay: 0.5
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 bg-primary-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find answers to common questions about our product and waitlist.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto divide-y divide-gray-200">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index} 
              className="py-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeIn}
              custom={faq.delay}
            >
              <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
              <p className="text-muted-foreground">{faq.answer}</p>
              {index < faqs.length - 1 && <Separator className="hidden" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
