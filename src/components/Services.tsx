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
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary/20 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4 uppercase tracking-wider">
            O que fazemos
          </span>
          <h2 className="section-title">Nossos serviços</h2>
          <p className="section-subtitle mx-auto">
            Soluções completas em serralheria para residências, empresas e indústrias
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="card-elevated p-8 group hover:border-primary border-2 border-transparent transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <service.icon className="text-primary group-hover:text-primary-foreground transition-colors" size={32} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl mb-3 text-secondary">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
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
          className="text-center mt-12"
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
