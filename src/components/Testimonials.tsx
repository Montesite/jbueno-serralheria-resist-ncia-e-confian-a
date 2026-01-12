import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Aisuru Souza',
    text: 'Serviço maravilhoso, super recomendo. Gratidão, e sempre estamos à disposição!',
    rating: 5,
  },
  {
    name: 'Isanete Velaski',
    text: 'Ótimo profissional, super recomendo, muito atencioso e caprichoso que Deus continue abençoando 👏',
    rating: 5,
  },
  {
    name: 'Panho Seguros',
    text: 'Indico sempre, trabalho perfeito!',
    rating: 5,
  },
  {
    name: 'Velaski Arteiro',
    text: 'Ótimo trabalho!',
    rating: 5,
  },
  {
    name: 'Niltton Velaski',
    text: 'Trabalho de qualidade!',
    rating: 5,
  },
  {
    name: 'Cliente satisfeito',
    text: 'Profissional detalhista e de qualidade, super recomendo!',
    rating: 5,
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="depoimentos" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block bg-primary/10 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            Clientes satisfeitos
          </span>
          <h2 className="section-title">O que dizem sobre nós</h2>
          <p className="section-subtitle mx-auto">
            A confiança dos nossos clientes é o nosso maior patrimônio
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="card-elevated p-4 sm:p-5 md:p-6 relative"
            >
              <Quote className="absolute top-3 sm:top-4 right-3 sm:right-4 text-primary/20 w-8 h-8 sm:w-10 sm:h-10" />
              
              {/* Stars */}
              <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="text-primary fill-primary w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground text-sm sm:text-base mb-3 sm:mb-4 relative z-10">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-secondary-foreground font-bold text-xs sm:text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span className="font-semibold text-foreground text-sm sm:text-base">{testimonial.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8 sm:mt-10 md:mt-12"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2 text-muted-foreground text-sm sm:text-base">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="text-primary fill-primary w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ))}
            </div>
            <span className="font-semibold">5.0</span>
            <span>no Google</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
