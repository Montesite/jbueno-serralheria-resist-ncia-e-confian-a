import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Eye, Heart, CheckCircle } from 'lucide-react';

const values = [
  'Qualidade no que fazemos',
  'Comprometimento com o cliente',
  'Segurança em cada estrutura',
  'Personalização e atendimento sob medida',
  'Respeito, ética e transparência',
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="sobre" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block bg-primary/10 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            Conheça nossa história
          </span>
          <h2 className="section-title">Quem somos</h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start mb-12 sm:mb-16 md:mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -left-2 sm:-left-4 top-0 bottom-0 w-1 bg-primary rounded-full" />
              <div className="pl-4 sm:pl-6 md:pl-8">
                <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                  A <strong className="text-foreground">JBueno Serralheria</strong> nasceu do esforço e dedicação de{' '}
                  <strong className="text-foreground">Fabio Junior Bueno</strong>, profissional experiente no ramo 
                  da serralheria, com o apoio de sua parceira Simone Velaski.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                  Estamos há mais de <strong className="text-foreground">seis anos</strong> oferecendo soluções 
                  completas em estruturas metálicas, sempre com foco na qualidade, segurança e no acabamento 
                  caprichado que nossos clientes merecem.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  Cada projeto é único, por isso trabalhamos com fabricação sob medida, buscando atender com 
                  agilidade e eficiência residências, empresas e estabelecimentos comerciais.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-secondary rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-secondary-foreground"
          >
            <h3 className="font-heading text-xl sm:text-2xl mb-4 sm:mb-6">Nossos valores</h3>
            <ul className="space-y-3 sm:space-y-4">
              {values.map((value, index) => (
                <motion.li
                  key={value}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
                >
                  <CheckCircle className="text-primary flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5" />
                  <span>{value}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Mission, Vision, Values Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="card-elevated p-5 sm:p-6 md:p-8 border-t-4 border-primary"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <Target className="text-accent w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </div>
            <h3 className="font-heading text-lg sm:text-xl mb-3 sm:mb-4 text-secondary">Missão</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Entregar soluções em serralheria com qualidade, segurança e durabilidade, 
              valorizando cada detalhe e acabamento conforme necessidade do cliente.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="card-elevated p-5 sm:p-6 md:p-8 border-t-4 border-accent"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-accent/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <Eye className="text-accent w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </div>
            <h3 className="font-heading text-lg sm:text-xl mb-3 sm:mb-4 text-secondary">Visão</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Ser referência em serralheria personalizada em Chapecó e região, 
              reconhecida pela excelência nos acabamentos, atendimentos e compromisso com prazos.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="card-elevated p-5 sm:p-6 md:p-8 border-t-4 border-secondary sm:col-span-2 md:col-span-1"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-secondary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <Heart className="text-secondary w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </div>
            <h3 className="font-heading text-lg sm:text-xl mb-3 sm:mb-4 text-secondary">Mercado</h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Atuamos no segmento de serralheria residencial, comercial e industrial, 
              oferecendo soluções personalizadas em portões, grades, estruturas e projetos sob medida.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
