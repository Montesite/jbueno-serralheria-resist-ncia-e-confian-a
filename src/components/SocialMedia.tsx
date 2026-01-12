import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Facebook, ExternalLink } from 'lucide-react';

const socialNetworks = [
  {
    name: 'Instagram',
    handle: '@serralheriajbueno',
    description: 'Acompanhe nossos trabalhos, bastidores e novidades no Instagram',
    href: 'https://www.instagram.com/serralheriajbueno?igsh=MWdqdTNnYTFheTZyZA%3D%3D&utm_source=qr',
    icon: Instagram,
    color: 'from-[#833AB4] via-[#FD1D1D] to-[#F77737]',
    bgHover: 'hover:bg-gradient-to-r hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737]',
  },
  {
    name: 'Facebook',
    handle: 'Jbueno.Serralheria',
    description: 'Curta nossa página no Facebook e fique por dentro das atualizações',
    href: 'https://www.facebook.com/share/1ARC4KdKnp/?mibextid=wwXIfr',
    icon: Facebook,
    color: 'from-[#1877F2] to-[#0D65D9]',
    bgHover: 'hover:bg-gradient-to-r hover:from-[#1877F2] hover:to-[#0D65D9]',
  },
];

const SocialMedia = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="redes-sociais" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <span className="inline-block bg-primary/10 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            Conecte-se conosco
          </span>
          <h2 className="section-title">Siga nossas redes sociais</h2>
          <p className="section-subtitle mx-auto">
            Acompanhe nosso trabalho e fique por dentro das novidades
          </p>
        </motion.div>

        {/* Social Cards */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
          {socialNetworks.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className={`group relative overflow-hidden bg-card border-2 border-border rounded-xl sm:rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:border-transparent hover:shadow-xl ${social.bgHover}`}
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent to-white/5" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-r ${social.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <social.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl sm:text-2xl mb-1 sm:mb-2 text-secondary group-hover:text-white transition-colors">
                  {social.name}
                </h3>
                <p className="text-primary font-semibold text-sm sm:text-base mb-2 sm:mb-3 group-hover:text-white/90 transition-colors">
                  {social.handle}
                </p>
                <p className="text-muted-foreground text-sm sm:text-base group-hover:text-white/80 transition-colors mb-4">
                  {social.description}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-2 text-accent font-semibold text-sm sm:text-base group-hover:text-white transition-colors">
                  <span>Acessar</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10 sm:mt-12"
        >
          <p className="text-muted-foreground text-sm sm:text-base mb-4">
            Compartilhe seu projeto conosco usando a hashtag
          </p>
          <span className="inline-block bg-secondary text-secondary-foreground font-heading text-lg sm:text-xl px-4 sm:px-6 py-2 sm:py-3 rounded-lg">
            #JBuenoSerralheria
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialMedia;
