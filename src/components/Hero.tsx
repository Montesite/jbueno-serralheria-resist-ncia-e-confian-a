import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-secondary/80" />

      {/* Yellow Accent Line */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary" />

      <div className="container-custom relative z-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6 uppercase tracking-wider">
              Há mais de 6 anos no mercado
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl text-secondary-foreground mb-6"
          >
            JBueno
            <span className="text-primary"> Serralheria</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl lg:text-3xl text-secondary-foreground/80 mb-8 font-light"
          >
            Onde a resistência se transforma em confiança
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg text-secondary-foreground/70 max-w-2xl mx-auto mb-10"
          >
            Soluções completas em estruturas metálicas, portões, grades e fabricação sob medida. 
            Qualidade, segurança e acabamento profissional em Chapecó e região.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="https://wa.me/5549991753817?text=Olá! Gostaria de solicitar um orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 text-lg"
            >
              <Phone size={20} />
              Solicitar orçamento
            </a>
            <a
              href="#servicos"
              className="border-2 border-secondary-foreground/60 text-secondary-foreground font-semibold px-6 py-3 rounded-md transition-all duration-300 hover:bg-secondary-foreground hover:text-secondary flex items-center justify-center gap-2 text-lg"
            >
              Nossos serviços
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
