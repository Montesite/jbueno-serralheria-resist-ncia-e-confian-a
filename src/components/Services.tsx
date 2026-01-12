import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wrench, Shield, Building2, Hammer } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Solda e manutenção',
    description: 'Executamos serviços de solda com alto padrão de qualidade, atendendo desde pequenos reparos até manutenções mais complexas.',
    items: ['Solda em geral', 'Manutenção corretiva e preventiva', 'Reforço estrutural', 'Reparos em portões e grades'],
  },
  {
    icon: Shield,
    title: 'Portões e grades',
    description: 'Desenvolvemos portões e grades sob medida, unindo segurança, funcionalidade e estética para proteger e valorizar seu espaço.',
    items: ['Portões de correr e basculantes', 'Portões de elevação', 'Grades de proteção', 'Projetos sob medida'],
  },
  {
    icon: Building2,
    title: 'Estruturas metálicas',
    description: 'Fabricamos estruturas metálicas resistentes e bem dimensionadas, ideais para diferentes tipos de aplicações.',
    items: ['Estruturas em geral', 'Suportes e reforços', 'Fechamentos metálicos', 'Soluções personalizadas'],
  },
  {
    icon: Hammer,
    title: 'Corrimãos e coberturas',
    description: 'Criamos corrimãos seguros e coberturas resistentes, com design moderno e instalação profissional.',
    items: ['Corrimãos de escada', 'Guarda-corpos', 'Coberturas metálicas', 'Pergolados'],
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="servicos" className="section-padding bg-muted" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block bg-primary/20 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            O que fazemos
          </span>
          <h2 className="section-title">Nossos serviços</h2>
          <p className="section-subtitle mx-auto">
            Soluções completas em serralheria para residências, empresas e indústrias
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="card-elevated p-4 sm:p-6 md:p-8 group hover:border-primary border-2 border-transparent transition-all"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <service.icon className="text-primary group-hover:text-primary-foreground transition-colors w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl sm:text-2xl mb-2 sm:mb-3 text-secondary">{service.title}</h3>
                  <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4">{service.description}</p>
                  <ul className="grid grid-cols-1 xs:grid-cols-2 gap-1.5 sm:gap-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-foreground">
                        <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-primary rounded-full flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8 sm:mt-10 md:mt-12"
        >
          <a
            href="https://wa.me/5549991753817?text=Olá! Gostaria de saber mais sobre os serviços."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Fale com um especialista
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
