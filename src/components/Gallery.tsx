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
import { Play, Pause, X, ChevronLeft, ChevronRight } from "lucide-react";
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
  const [selectedIndex, setSelectedIndex] = useState(0);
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
    const index = mediaItems.findIndex(item => item.id === media.id);
    setSelectedMedia(media);
    setSelectedIndex(index);
    // Pausa o vídeo anterior do modal se existir
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
  };

  const closeModal = () => {
    setSelectedMedia(null);
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
  };

  const goToPrevious = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    const newIndex = selectedIndex === 0 ? mediaItems.length - 1 : selectedIndex - 1;
    setSelectedIndex(newIndex);
    setSelectedMedia(mediaItems[newIndex]);
  };

  const goToNext = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    const newIndex = selectedIndex === mediaItems.length - 1 ? 0 : selectedIndex + 1;
    setSelectedIndex(newIndex);
    setSelectedMedia(mediaItems[newIndex]);
  };

  // Navegação por teclado no modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedMedia) return;
      
      if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMedia, selectedIndex]);

  return (
    <section id="galeria" className="py-12 sm:py-16 md:py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <span className="inline-block bg-primary/20 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">
            Portfólio
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-secondary-foreground mb-3 sm:mb-4">
            Nossos trabalhos
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Confira alguns dos projetos realizados pela JBueno Serralheria
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative px-8 sm:px-10 md:px-12"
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
            <CarouselContent className="-ml-2 sm:-ml-3 md:-ml-4">
              {mediaItems.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="pl-2 sm:pl-3 md:pl-4 basis-full xs:basis-1/2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <Card
                    className="cursor-pointer overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 group"
                    onClick={() => openModal(item)}
                  >
                    <CardContent className="p-0 relative aspect-square">
                      {/* Número do item */}
                      <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 bg-primary text-primary-foreground text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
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
                            className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 z-10 bg-primary/90 hover:bg-primary text-primary-foreground p-1.5 sm:p-2 rounded-full transition-colors"
                            aria-label={isPlaying[item.id] ? "Pausar vídeo" : "Reproduzir vídeo"}
                          >
                            {isPlaying[item.id] ? (
                              <Pause className="w-3 h-3 sm:w-4 sm:h-4" />
                            ) : (
                              <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                            )}
                          </button>
                          {/* Indicador de vídeo */}
                          <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-10 bg-accent text-accent-foreground text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                            Vídeo
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 sm:left-0 w-7 h-7 sm:w-8 sm:h-8 bg-primary text-primary-foreground hover:bg-primary/90 border-none" />
            <CarouselNext className="-right-4 sm:right-0 w-7 h-7 sm:w-8 sm:h-8 bg-primary text-primary-foreground hover:bg-primary/90 border-none" />
          </Carousel>

          {/* Indicador de progresso - escondido em mobile por ser muito grande */}
          <div className="hidden sm:flex justify-center mt-4 sm:mt-6 gap-1 flex-wrap max-w-md mx-auto">
            {mediaItems.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary w-4 sm:w-6"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
          
          {/* Indicador simplificado para mobile */}
          <div className="flex sm:hidden justify-center mt-4 gap-1">
            <span className="text-xs text-muted-foreground">
              {currentIndex + 1} / {mediaItems.length}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Modal para expandir mídia */}
      <Dialog open={!!selectedMedia} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl w-[95vw] sm:w-[90vw] max-h-[90vh] p-0 bg-background border-primary">
          <DialogTitle className="sr-only">
            {selectedMedia?.alt || "Visualização de mídia"}
          </DialogTitle>
          
          {/* Botão Fechar */}
          <button
            onClick={closeModal}
            className="absolute top-2 right-2 z-50 bg-primary text-primary-foreground p-1.5 sm:p-2 rounded-full hover:bg-primary/90 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Botão Anterior */}
          <button
            onClick={goToPrevious}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-50 bg-primary/90 text-primary-foreground p-2 sm:p-3 rounded-full hover:bg-primary transition-colors"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Botão Próximo */}
          <button
            onClick={goToNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-50 bg-primary/90 text-primary-foreground p-2 sm:p-3 rounded-full hover:bg-primary transition-colors"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          
          {selectedMedia && (
            <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4 px-12 sm:px-16">
              {/* Número do item e contador */}
              <span className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10 bg-primary text-primary-foreground text-xs sm:text-sm font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded">
                #{selectedMedia.id} • {selectedIndex + 1}/{mediaItems.length}
              </span>

              {selectedMedia.type === "image" ? (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.alt}
                  className="max-w-full max-h-[70vh] sm:max-h-[80vh] object-contain rounded-lg"
                />
              ) : (
                <div className="relative w-full max-h-[70vh] sm:max-h-[80vh] flex items-center justify-center">
                  <video
                    ref={modalVideoRef}
                    key={selectedMedia.src}
                    src={selectedMedia.src}
                    className="w-full max-h-[70vh] sm:max-h-[80vh] object-contain rounded-lg"
                    controls
                    autoPlay
                    muted
                    playsInline
                  />
                </div>
              )}

              <p className="absolute bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-4 sm:left-4 text-xs sm:text-sm text-muted-foreground bg-background/80 px-2 sm:px-3 py-0.5 sm:py-1 rounded max-w-[80%] sm:max-w-[60%] truncate text-center">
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
