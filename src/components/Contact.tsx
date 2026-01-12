import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Telefone / WhatsApp',
    value: '(49) 99175-3817',
    href: 'https://wa.me/5549991753817',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'jbueno.serralheria@gmail.com',
    href: 'mailto:jbueno.serralheria@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'R. Clóvis Locateli, 763D - Presidente Médici, Chapecó - SC',
    href: 'https://maps.google.com/?q=R.+Clóvis+Locateli,+763D+-+Presidente+Médici,+Chapecó+-+SC',
  },
  {
    icon: Clock,
    label: 'Horário de funcionamento',
    value: 'Seg-Sex: 08h às 12h, 13h30 às 18h | Sáb: até 12h',
    href: null,
  },
];

const socialLinks = [
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/serralheriajbueno',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1ARC4KdKnp/',
  },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contato" className="section-padding bg-muted" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block bg-primary/20 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            Entre em contato
          </span>
          <h2 className="section-title">Fale conosco</h2>
          <p className="section-subtitle mx-auto">
            Estamos prontos para atender você e transformar seu projeto em realidade
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4 sm:space-y-5 md:space-y-6 mb-6 sm:mb-8">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary-foreground w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-0.5 sm:mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground font-medium hover:text-primary transition-colors text-sm sm:text-base break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium text-sm sm:text-base">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary rounded-lg flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 sm:mt-8"
            >
              <a
                href="https://wa.me/5549991753817?text=Olá! Vim pelo site e gostaria de mais informações."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Chamar no WhatsApp
              </a>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-xl sm:rounded-2xl overflow-hidden shadow-lg h-[280px] sm:h-[350px] md:h-[400px] lg:h-full lg:min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.5307821894395!2d-52.62847372359375!3d-27.08853757653073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e4b5f8c4c4c4c5%3A0x1234567890abcdef!2sR.%20Cl%C3%B3vis%20Locateli%2C%20763%20-%20Presidente%20M%C3%A9dici%2C%20Chapec%C3%B3%20-%20SC!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização JBueno Serralheria"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
