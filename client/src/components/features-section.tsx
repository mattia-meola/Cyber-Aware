import { motion } from "framer-motion";
import { 
  Zap, 
  Lock, 
  Settings, 
  Cloud, 
  BarChart, 
  Clock 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { slideUp } from "@/lib/animations";

const features = [
  {
    icon: <Zap className="h-10 w-10 text-blue-500" />,
    title: "Lightning Fast",
    description: "Our optimized platform ensures you never have to wait, with response times measured in milliseconds.",
    delay: 0.1
  },
  {
    icon: <Lock className="h-10 w-10 text-blue-500" />,
    title: "Secure by Design",
    description: "Enterprise-grade security built into every layer to protect your sensitive information.",
    delay: 0.2
  },
  {
    icon: <Settings className="h-10 w-10 text-blue-500" />,
    title: "Highly Customizable",
    description: "Adapt the platform to your needs with extensive customization options and integrations.",
    delay: 0.3
  },
  {
    icon: <Cloud className="h-10 w-10 text-blue-500" />,
    title: "Cloud-Native",
    description: "Access your work from anywhere with our reliable cloud infrastructure and syncing.",
    delay: 0.4
  },
  {
    icon: <BarChart className="h-10 w-10 text-blue-500" />,
    title: "Advanced Analytics",
    description: "Gain insights with comprehensive analytics and reporting tools that help you make informed decisions.",
    delay: 0.5
  },
  {
    icon: <Clock className="h-10 w-10 text-blue-500" />,
    title: "Time-Saving Automation",
    description: "Automate repetitive tasks and workflows to focus on what matters most to your business.",
    delay: 0.6
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our product helps you achieve more with less effort, providing tools that adapt to your workflow.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideUp}
              custom={feature.delay}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
