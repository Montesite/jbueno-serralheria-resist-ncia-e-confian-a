import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Table, DoorOpen, Flame, Layers } from 'lucide-react';

const items = [
  {
    icon: Sparkles,
    title: 'Nichos metálicos',
    description: 'Nichos modernos para decoração, ideais para ambientes internos e externos.',
  },
  {
    icon: Table,
    title: 'Mesas metálicas',
    description: 'Mesas com design exclusivo, resistentes e funcionais para qualquer ambiente.',
  },
  {
    icon: DoorOpen,
    title: 'Portas metálicas',
    description: 'Portas reforçadas, seguras e com excelente acabamento profissional.',
  },
  {
    icon: Flame,
    title: 'Suportes para churrasqueira',
    description: 'Suportes funcionais, práticos e estilosos para sua área gourmet.',
  },
  {
    icon: Layers,
    title: 'Estruturas sob medida',
    description: 'Estruturas projetadas para combinar perfeitamente com o seu ambiente.',
  },
];

const CustomFabrication = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="sob-medida" className="section-padding bg-secondary text-secondary-foreground" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block bg-primary/20 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            Fabricação personalizada
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 sm:mb-4 text-secondary-foreground">
            Sob medida para você
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Desenvolvemos soluções em metal totalmente personalizadas, criadas de acordo 
            com a necessidade, o espaço e o estilo de cada cliente.
          </p>
        </motion.div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10 md:mb-12">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 hover:bg-secondary-foreground/10 transition-all group"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="text-primary-foreground w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </div>
              <h3 className="font-heading text-sm sm:text-base md:text-lg lg:text-xl mb-1 sm:mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-xs sm:text-sm hidden sm:block">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-primary rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-10 lg:p-12 text-primary-foreground text-center"
        >
          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4">
            Seu projeto, do seu jeito
          </h3>
          <p className="text-sm sm:text-base md:text-lg mb-5 sm:mb-6 md:mb-8 max-w-2xl mx-auto opacity-90">
            Trabalhamos com soluções personalizadas, desde o projeto até a instalação, 
            sempre buscando entregar um resultado que supere as expectativas.
          </p>
          <a
            href="https://wa.me/5549991753817?text=Olá! Tenho interesse em uma fabricação sob medida."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-secondary-foreground font-semibold px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-md transition-all hover:bg-secondary/90 text-sm sm:text-base"
          >
            Solicitar projeto personalizado
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CustomFabrication;
