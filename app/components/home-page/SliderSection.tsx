'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import Image from 'next/image';

export default function SliderSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const slides = [
    {
      id: 1,
      image: '/assets/images/street-1.png',
      alt: 'Slide 1',
    },
    {
      id: 2,
      image: '/assets/images/street-2.png',
      alt: 'Slide 2',
    },
    {
      id: 3,
      image: '/assets/images/street-3.png',
      alt: 'Slide 3',
    },
    {
      id: 1,
      image: '/assets/images/street-1.png',
      alt: 'Slide 1',
    },
    {
      id: 2,
      image: '/assets/images/street-2.png',
      alt: 'Slide 2',
    },
    {
      id: 3,
      image: '/assets/images/street-3.png',
      alt: 'Slide 3',
    },
  ];

  const scrollTo = useCallback(
    (index: number) => api?.scrollTo(index),
    [api]
  );

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative w-full pb-6 md:px-0  overflow-hidden  lg:pb-0">
      <Carousel
        setApi={setApi}
        className="w-full h-[370px] lg:h-[400px] lg:h-[600px] xl:h-[800px] overflow-hidden rounded-xl lg:rounded-none "
        opts={{
          align: 'start',
          loop: true,
        }}
      >
        <CarouselContent className="h-screen">
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id+index} className="relative w-full h-screen">
              <div className="relative w-full h-full">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      
      {/* Точки навигации */}
      <div className="absolute bottom-0 lg:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`size-3 cursor-pointer rounded-full transition-all duration-300 ${
              index === current
                ? 'bg-blue w-8'
                : 'bg-[#5386C4] hover:bg-[#5386C4]/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}