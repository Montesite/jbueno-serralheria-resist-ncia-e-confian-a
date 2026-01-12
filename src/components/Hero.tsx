import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-secondary/80" />

      {/* Yellow Accent Line - hidden on very small screens */}
      <div className="absolute left-0 top-0 bottom-0 w-1 sm:w-2 bg-primary" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <span className="inline-block bg-primary/20 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6 uppercase tracking-wider">
              Há mais de 6 anos no mercado
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-secondary-foreground mb-4 sm:mb-6"
          >
            JBueno
            <span className="text-primary"> Serralheria</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-secondary-foreground/80 mb-6 sm:mb-8 font-light px-2"
          >
            Onde a resistência se transforma em confiança
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm sm:text-base md:text-lg text-secondary-foreground/70 max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            Soluções completas em estruturas metálicas, portões, grades e fabricação sob medida. 
            Qualidade, segurança e acabamento profissional em Chapecó e região.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0"
          >
            <a
              href="https://wa.me/5549991753817?text=Olá! Gostaria de solicitar um orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 text-base sm:text-lg"
            >
              <Phone size={18} className="sm:w-5 sm:h-5" />
              Solicitar orçamento
            </a>
            <a
              href="#servicos"
              className="border-2 border-secondary-foreground/60 text-secondary-foreground font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-md transition-all duration-300 hover:bg-secondary-foreground hover:text-secondary flex items-center justify-center gap-2 text-base sm:text-lg"
            >
              Nossos serviços
              <ArrowRight size={18} className="sm:w-5 sm:h-5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
