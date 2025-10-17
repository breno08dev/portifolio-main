import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectRestaurant from "@/assets/project-restaurant.jpg";
import projectTaskApp from "@/assets/project-taskapp.jpg";

const projects = [
  {
    title: "E-commerce Moderno",
    description: "Loja virtual completa com carrinho, checkout e painel administrativo",
    image: projectEcommerce,
    tags: ["React", "TypeScript", "Tailwind"],
    link: "#"
  },
  {
    title: "Landing Page Restaurante",
    description: "Site elegante para restaurante com menu interativo e reservas",
    image: projectRestaurant,
    tags: ["React", "Framer Motion", "CSS"],
    link: "#"
  },
  {
    title: "App de Produtividade",
    description: "Aplicativo de gerenciamento de tarefas com kanban board",
    image: projectTaskApp,
    tags: ["React", "TypeScript", "API"],
    link: "#"
  }
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="projects" className="py-24 px-4 bg-secondary/20">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Projetos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Alguns dos meus trabalhos mais recentes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <Button 
                    size="sm" 
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => window.open(project.link, '_blank')}
                  >
                    Ver projeto
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-muted-foreground text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
