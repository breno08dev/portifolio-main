import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "CEO, TechStartup",
    content: "O Breno entregou um trabalho excepcional. Nosso site ficou moderno e profissional, exatamente como queríamos!",
    rating: 5
  },
  {
    name: "João Santos",
    role: "Dono, Restaurante Sabor",
    content: "Landing page impecável que aumentou nossas reservas em 40%. Profissional dedicado e criativo.",
    rating: 5
  },
  {
    name: "Ana Paula",
    role: "Gerente de Marketing",
    content: "Trabalho de qualidade e entrega rápida. Recomendo sem hesitar! O site superou nossas expectativas.",
    rating: 5
  }
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="testimonials" className="py-24 px-4 bg-secondary/20">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Depoimentos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            O que meus clientes dizem sobre o trabalho
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="bg-card border border-border rounded-lg p-8 relative"
            >
              {/* Quote mark */}
              <div className="text-6xl text-primary/20 font-serif absolute top-4 left-6">"</div>
              
              <div className="relative z-10 space-y-4 pt-8">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground italic leading-relaxed">
                  {testimonial.content}
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
