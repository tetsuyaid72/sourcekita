import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageSquareText, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Hasbuna',
    initials: 'HM',
    label: 'Pembeli Source Code • 2026',
    rating: 5,
    text: 'Source code-nya rapi, mudah dipelajari, dan cocok buat saya yang ingin belajar sambil langsung praktik.',
  },
  {
    name: 'Rafi Akbar',
    initials: 'RA',
    label: 'Jasa Website • 2026',
    rating: 5,
    text: 'Saya pesan website sederhana dan hasilnya cepat. Tampilannya clean dan sesuai kebutuhan.',
  },
  {
    name: 'Dimas Pratama',
    initials: 'DP',
    label: 'Pembeli Bundle • 2026',
    rating: 5,
    text: 'Bundle source code dari SourceKita cukup membantu. Struktur file jelas dan enak untuk dikembangkan.',
  },
  {
    name: 'Naufal',
    initials: 'NF',
    label: 'Pembeli Source Code • 2026',
    rating: 5,
    text: 'Cocok buat pemula maupun yang sudah bisa ngoding. Tinggal lanjutkan sesuai kebutuhan project.',
  },
  {
    name: 'Fajar Ramadhan',
    initials: 'FR',
    label: 'Jasa Website • 2026',
    rating: 5,
    text: 'Admin ramah dan proses konsultasinya gampang. Sangat membantu untuk yang belum paham teknis.',
  },
  {
    name: 'Andi Saputra',
    initials: 'AS',
    label: 'Pembeli Source Code • 2026',
    rating: 5,
    text: 'Harga masih masuk akal dan produknya sangat berguna untuk mempercepat proses development.',
  },
];

export const TestimonialSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragStartScroll = useRef(0);

  const goTo = useCallback((nextIndex: number) => {
    const normalizedIndex = (nextIndex + reviews.length) % reviews.length;
    const carousel = carouselRef.current;
    const target = carousel?.children[normalizedIndex] as HTMLElement | undefined;

    setActiveIndex(normalizedIndex);
    if (carousel && target) {
      carousel.scrollTo({ left: target.offsetLeft - 16, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => goTo(activeIndex + 1), 3800);
    return () => window.clearInterval(interval);
  }, [activeIndex, goTo, isPaused]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
    dragStartScroll.current = event.currentTarget.scrollLeft;
    setIsPaused(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    event.currentTarget.scrollLeft = dragStartScroll.current - (event.clientX - dragStartX.current);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const carousel = event.currentTarget;
    dragStartX.current = null;

    const children = Array.from(carousel.children) as HTMLElement[];
    const nearestIndex = children.reduce((closestIndex, child, index) => {
      const distance = Math.abs(child.offsetLeft - 16 - carousel.scrollLeft);
      const closestDistance = Math.abs(children[closestIndex].offsetLeft - 16 - carousel.scrollLeft);
      return distance < closestDistance ? index : closestIndex;
    }, 0);

    goTo(nearestIndex);
    window.setTimeout(() => setIsPaused(false), 700);
  };

  return (
    <section className="home-section relative overflow-x-hidden overflow-y-visible bg-[#FFF7ED]/70 dark:bg-[#252526]/55" id="testimonial-section">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_12%_18%,rgba(249,115,22,0.10),transparent_24%),radial-gradient(circle_at_88%_70%,rgba(245,158,11,0.10),transparent_28%)]" />

      <div className="relative z-10 section-container space-y-7">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] border border-orange-200 dark:border-[#3E3E42] text-[#F97316] dark:text-[#FB923C] text-[11px] font-black uppercase tracking-wider">
            <MessageSquareText className="w-3.5 h-3.5" />
            Testimonial
          </div>
          <h3 className="text-3xl md:text-4xl font-black text-[#111827] dark:text-[#F3F4F6] uppercase tracking-tight">
            Testimoni Pelanggan
          </h3>
          <p className="text-xs md:text-sm text-[#6B7280] dark:text-[#9CA3AF] font-medium leading-relaxed">
            Lihat pengalaman dan pendapat pelanggan yang sudah menggunakan produk dan layanan SourceKita.
          </p>
          <div className="mx-auto h-1.5 w-20 rounded-full bg-gradient-to-r from-[#F97316] to-[#F59E0B]" />
        </div>

        <div
          ref={carouselRef}
          className="relative -mx-3 md:-mx-5 px-3 md:px-5 overflow-x-auto overflow-y-visible cursor-grab active:cursor-grabbing touch-pan-x scroll-smooth snap-x snap-mandatory scrollbar-hide flex gap-4 py-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {reviews.map((review) => (
              <article key={review.name} className="snap-start shrink-0 basis-[86%] md:basis-[calc(50%_-_0.5rem)] lg:basis-[calc(33.333%_-_0.67rem)] bg-white dark:bg-[#2D2D30] border border-[#E5E7EB] dark:border-[#3E3E42] rounded-2xl p-5 min-h-[226px] shadow-[0_12px_24px_rgba(17,24,39,0.08)] dark:shadow-[0_12px_24px_rgba(0,0,0,0.22)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-5 select-none">
                <div className="space-y-4">
                  <div className="flex gap-1" aria-label={`${review.rating} dari 5 bintang`}>
                    {Array.from({ length: review.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="w-4 h-4 text-[#F59E0B] fill-[#FACC15]" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#111827] dark:text-[#D4D4D4] font-semibold">
                    “{review.text}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E5E7EB] dark:border-[#3E3E42]">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#F97316] to-[#F59E0B] border-2 border-[#1C1917] dark:border-[#3E3E42] flex items-center justify-center text-[#1C1917] font-black text-xs shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)]">
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#111827] dark:text-[#F3F4F6] leading-tight">{review.name}</h4>
                    <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] font-bold mt-0.5">{review.label}</p>
                  </div>
                </div>
              </article>
            ))}
        </div>

        <div className="flex items-center justify-center gap-3">
          <button type="button" onClick={() => goTo(activeIndex - 1)} className="w-10 h-10 rounded-full border border-[#E5E7EB] dark:border-[#3E3E42] bg-white dark:bg-[#2D2D30] hover:bg-[#FFEDD5] dark:hover:bg-[#333333] text-[#111827] dark:text-[#F3F4F6] shadow-[0_8px_18px_rgba(17,24,39,0.08)] transition flex items-center justify-center cursor-pointer" aria-label="Testimonial sebelumnya">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5">
            {reviews.map((review, index) => (
              <button key={review.name} type="button" onClick={() => goTo(index)} className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-[#F97316]' : 'w-2 bg-[#D1D5DB] dark:bg-[#555555]'}`} aria-label={`Buka testimonial ${index + 1}`} />
            ))}
          </div>
          <button type="button" onClick={() => goTo(activeIndex + 1)} className="w-10 h-10 rounded-full border border-[#E5E7EB] dark:border-[#3E3E42] bg-white dark:bg-[#2D2D30] hover:bg-[#FFEDD5] dark:hover:bg-[#333333] text-[#111827] dark:text-[#F3F4F6] shadow-[0_8px_18px_rgba(17,24,39,0.08)] transition flex items-center justify-center cursor-pointer" aria-label="Testimonial berikutnya">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
