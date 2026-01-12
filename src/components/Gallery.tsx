import * as React from "react";
import { useState, useRef, useCallback, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Play, Pause, X } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

// Lista de todas as mídias da pasta public/imagens
const mediaItems = [
  // Imagens Cliente 1
  { id: 1, type: "image", src: "/imagens/Cliente_1_3_1667217840928266.jpg", alt: "Trabalho 1 - Projeto Cliente" },
  { id: 2, type: "image", src: "/imagens/Cliente_1_4_783036221486796.jpg", alt: "Trabalho 2 - Projeto Cliente" },
  { id: 3, type: "image", src: "/imagens/Cliente_1_5_899429745764114.jpg", alt: "Trabalho 3 - Projeto Cliente" },
  { id: 4, type: "image", src: "/imagens/Cliente_1_6_1613315800032186.jpg", alt: "Trabalho 4 - Projeto Cliente" },
  { id: 5, type: "image", src: "/imagens/Cliente_1_7_1188443796826939.jpg", alt: "Trabalho 5 - Projeto Cliente" },
  { id: 6, type: "image", src: "/imagens/Cliente_1_8_890407643676358.jpg", alt: "Trabalho 6 - Projeto Cliente" },
  { id: 7, type: "image", src: "/imagens/Cliente_1_9_908226235204013.jpg", alt: "Trabalho 7 - Projeto Cliente" },
  { id: 8, type: "image", src: "/imagens/Cliente_1_10_1323402362891979.jpg", alt: "Trabalho 8 - Projeto Cliente" },
  
  // Vídeos Cliente 1
  { id: 9, type: "video", src: "/imagens/Cliente_1_1_1191029863177667.mp4", alt: "Vídeo 1 - Projeto Cliente" },
  { id: 10, type: "video", src: "/imagens/Cliente_1_2_1066032638982406.mp4", alt: "Vídeo 2 - Projeto Cliente" },
  { id: 11, type: "video", src: "/imagens/Cliente_1_11_2984120808644458.mp4", alt: "Vídeo 3 - Projeto Cliente" },
  { id: 12, type: "video", src: "/imagens/Cliente_1_12_2700029553675895.mp4", alt: "Vídeo 4 - Projeto Cliente" },
  { id: 13, type: "video", src: "/imagens/Cliente_1_13_871093825541517.mp4", alt: "Vídeo 5 - Projeto Cliente" },
  
  // Cliente 2
  { id: 14, type: "video", src: "/imagens/Cliente_2_1_1374342297825176.mp4", alt: "Vídeo 6 - Projeto Cliente 2" },
  { id: 15, type: "image", src: "/imagens/Cliente_2_2_2434831290266191.jpg", alt: "Trabalho 9 - Projeto Cliente 2" },
  { id: 16, type: "image", src: "/imagens/Cliente_2_3_761419640312262.jpg", alt: "Trabalho 10 - Projeto Cliente 2" },
  { id: 17, type: "image", src: "/imagens/Cliente_2_4_1858370638378410.jpg", alt: "Trabalho 11 - Projeto Cliente 2" },
  { id: 18, type: "image", src: "/imagens/Cliente_2_5_1593091088547795.jpg", alt: "Trabalho 12 - Projeto Cliente 2" },
  
  // Projetos gerais
  { id: 19, type: "image", src: "/imagens/aparador_de_sofa.jpg", alt: "Aparador de Sofá" },
  { id: 20, type: "image", src: "/imagens/estrura_de_movel_em_producao.jpg", alt: "Estrutura de Móvel em Produção" },
  { id: 21, type: "image", src: "/imagens/estrutura.jpg", alt: "Estrutura Metálica" },
  { id: 22, type: "image", src: "/imagens/lixeira.jpg", alt: "Lixeira Metálica" },
  { id: 23, type: "image", src: "/imagens/mesas_e_banquetas_.jpg", alt: "Mesas e Banquetas" },
  { id: 24, type: "image", src: "/imagens/moveis_.jpg", alt: "Móveis Metálicos" },
  { id: 25, type: "image", src: "/imagens/movel_de_salao_.jpg", alt: "Móvel de Salão" },
  { id: 26, type: "image", src: "/imagens/portao_e_grades.jpg", alt: "Portão e Grades" },
];

const Gallery = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedMedia, setSelectedMedia] = useState<typeof mediaItems[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState<{ [key: number]: boolean }>({});
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const autoplayPlugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    })
  );

  // Controle de vídeos no carrossel - quando o vídeo termina, avança para o próximo
  const handleVideoEnd = useCallback((videoId: number) => {
    setIsPlaying((prev) => ({ ...prev, [videoId]: false }));
    if (api) {
      // Pequeno delay para garantir transição suave
      setTimeout(() => {
        api.scrollNext();
      }, 300);
    }
  }, [api]);

  const handleSlideChange = useCallback(() => {
    if (!api) return;
    
    const currentSlide = api.selectedScrollSnap();
    setCurrentIndex(currentSlide);
    const currentItem = mediaItems[currentSlide];

    // Pausa todos os vídeos e reseta
    Object.entries(videoRefs.current).forEach(([id, video]) => {
      if (video) {
        video.pause();
        video.currentTime = 0;
        setIsPlaying((prev) => ({ ...prev, [Number(id)]: false }));
      }
    });

    // Se o slide atual for um vídeo, para o autoplay e inicia o vídeo
    if (currentItem?.type === "video") {
      // Para o autoplay completamente enquanto o vídeo roda
      autoplayPlugin.current.stop();
      
      const video = videoRefs.current[currentItem.id];
      if (video) {
        // Inicia o vídeo após um pequeno delay para garantir que está visível
        setTimeout(() => {
          video.play().then(() => {
            setIsPlaying((prev) => ({ ...prev, [currentItem.id]: true }));
          }).catch(() => {});
        }, 100);
      }
    } else {
      // Para imagens, reativa o autoplay
      autoplayPlugin.current.play();
    }
  }, [api]);

  useEffect(() => {
    if (!api) return;
    
    api.on("select", handleSlideChange);
    handleSlideChange();

    return () => {
      api.off("select", handleSlideChange);
    };
  }, [api, handleSlideChange]);

  const toggleVideoPlay = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRefs.current[id];
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying((prev) => ({ ...prev, [id]: true }));
      } else {
        video.pause();
        setIsPlaying((prev) => ({ ...prev, [id]: false }));
      }
    }
  };

  const toggleModalVideoPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = modalVideoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    }
  };

  const openModal = (media: typeof mediaItems[0]) => {
    setSelectedMedia(media);
  };

  const closeModal = () => {
    setSelectedMedia(null);
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
  };

  return (
    <section id="galeria" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground mb-4">
            Nossos trabalhos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira alguns dos projetos realizados pela JBueno Serralheria
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative px-12"
        >
          <Carousel
            setApi={setApi}
            plugins={[autoplayPlugin.current]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {mediaItems.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <Card
                    className="cursor-pointer overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 group"
                    onClick={() => openModal(item)}
                  >
                    <CardContent className="p-0 relative aspect-square">
                      {/* Número do item */}
                      <span className="absolute top-2 left-2 z-10 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                        #{item.id}
                      </span>

                      {item.type === "image" ? (
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <div className="relative w-full h-full">
                          <video
                            ref={(el) => {
                              videoRefs.current[item.id] = el;
                            }}
                            src={item.src}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                            loop={false}
                            onEnded={() => handleVideoEnd(item.id)}
                          />
                          {/* Botão Play/Pause */}
                          <button
                            onClick={(e) => toggleVideoPlay(item.id, e)}
                            className="absolute bottom-2 right-2 z-10 bg-primary/90 hover:bg-primary text-primary-foreground p-2 rounded-full transition-colors"
                            aria-label={isPlaying[item.id] ? "Pausar vídeo" : "Reproduzir vídeo"}
                          >
                            {isPlaying[item.id] ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4" />
                            )}
                          </button>
                          {/* Indicador de vídeo */}
                          <span className="absolute top-2 right-2 z-10 bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded">
                            Vídeo
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 bg-primary text-primary-foreground hover:bg-primary/90 border-none" />
            <CarouselNext className="right-0 bg-primary text-primary-foreground hover:bg-primary/90 border-none" />
          </Carousel>

          {/* Indicador de progresso */}
          <div className="flex justify-center mt-6 gap-1">
            {mediaItems.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal para expandir mídia */}
      <Dialog open={!!selectedMedia} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] p-0 bg-background border-primary">
          <DialogTitle className="sr-only">
            {selectedMedia?.alt || "Visualização de mídia"}
          </DialogTitle>
          <button
            onClick={closeModal}
            className="absolute top-2 right-2 z-50 bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary/90 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
          
          {selectedMedia && (
            <div className="relative w-full h-full flex items-center justify-center p-4">
              {/* Número do item */}
              <span className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-sm font-bold px-3 py-1 rounded">
                #{selectedMedia.id}
              </span>

              {selectedMedia.type === "image" ? (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.alt}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
              ) : (
                <div className="relative w-full max-h-[80vh]">
                  <video
                    ref={modalVideoRef}
                    src={selectedMedia.src}
                    className="w-full max-h-[80vh] object-contain rounded-lg"
                    controls
                    autoPlay
                    muted
                    playsInline
                  />
                  <button
                    onClick={toggleModalVideoPlay}
                    className="absolute bottom-4 right-4 z-10 bg-primary/90 hover:bg-primary text-primary-foreground p-3 rounded-full transition-colors"
                    aria-label="Play/Pause"
                  >
                    <Play className="w-6 h-6" />
                  </button>
                </div>
              )}

              <p className="absolute bottom-4 left-4 text-sm text-muted-foreground bg-background/80 px-3 py-1 rounded">
                {selectedMedia.alt}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
