import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Layout, Smartphone, Users } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Criação de Sites",
    description: "Sites institucionais modernos e responsivos que impressionam visitantes"
  },
  {
    icon: Layout,
    title: "Landing Pages",
    description: "Páginas de conversão otimizadas para gerar leads e vendas"
  },
  {
    icon: Smartphone,
    title: "Design Responsivo",
    description: "Interfaces que funcionam perfeitamente em qualquer dispositivo"
  },
  {
    icon: Users,
    title: "Consultoria Técnica",
    description: "Orientação especializada para melhorar sua presença digital"
  }
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="services" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Serviços</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para sua presença digital
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
