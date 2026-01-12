import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';
import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-custom py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <img src={logo} alt="JBueno Serralheria" className="h-16 w-auto mb-4" />
            <p className="text-muted-foreground text-sm">
              Onde a resistência se transforma em confiança. 
              Soluções completas em serralheria há mais de 6 anos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-primary">Navegação</h4>
            <ul className="space-y-2">
              {['Início', 'Sobre', 'Serviços', 'Sob medida', 'Depoimentos', 'Contato'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-primary">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={16} className="text-primary" />
                <a href="https://wa.me/5549991753817" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  (49) 99175-3817
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} className="text-primary" />
                <a href="mailto:jbueno.serralheria@gmail.com" className="hover:text-primary transition-colors">
                  jbueno.serralheria@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <span>R. Clóvis Locateli, 763D<br />Presidente Médici, Chapecó - SC</span>
              </li>
            </ul>
          </div>

          {/* Social & Hours */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-primary">Redes sociais</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://www.instagram.com/serralheriajbueno"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/share/1ARC4KdKnp/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
            <h4 className="font-heading text-lg mb-2 text-primary">Horário</h4>
            <p className="text-sm text-muted-foreground">
              Seg-Sex: 08h às 12h, 13h30 às 18h<br />
              Sábado: até 12h
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/10 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} JBueno Serralheria LTDA • CNPJ: 59.267.085/0001-11
          </p>
          <p className="mt-2">
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
