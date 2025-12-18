"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const WHATSAPP_E164 = "5522997593477";
const INSTAGRAM_URL = "https://www.instagram.com/qualitycadeiras/";
const GOOGLE_MAPS_QUERY =
  "https://www.google.com/maps/search/?api=1&query=R.+Ant%C3%B4nio+Russel+Valen%C3%A7a%2C+52+-+Praia+Campista%2C+Maca%C3%A9+-+RJ";
const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.9732275205406!2d-41.7795237!3d-22.392366700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9631c4ea0e543d%3A0xa84c61472d1eca6a!2sQuality%20Cadeiras%20Ltda!5e0!3m2!1sen!2sbr!4v1766064900239!5m2!1sen!2sbr";

const STORE_PHOTOS = [
  { src: "/loja/1.jpg", alt: "Loja - foto 1" },
  { src: "/loja/2.jpg", alt: "Loja - foto 2" },
  { src: "/loja/3.jpg", alt: "Loja - foto 3" },
  { src: "/loja/4.jpg", alt: "Loja - foto 4" },
];

/** Scroll reveal (texto surgindo) */
function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={[
        "transition-all duration-700 ease-out will-change-transform",
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className,
      ].join(" ")}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (dir: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;

    const card = el.querySelector<HTMLElement>("[data-card='true']");
    const amount = card ? card.offsetWidth + 16 : 360;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  // Auto-play suave do carrossel (pausa ao interagir)
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    let raf = 0;
    let playing = true;

    const step = () => {
      if (!playing) return;
      el.scrollLeft += 0.35;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
        el.scrollLeft = 0;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    const pause = () => {
      playing = false;
    };
    const resume = () => {
      if (playing) return;
      playing = true;
      raf = requestAnimationFrame(step);
    };

    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
    };
  }, []);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Quality Cadeiras Plásticas & CIA",
      image: "https://example.com/brand/logo.jpg",
      telephone: "+55 22 99759-3477",
      address: {
        "@type": "PostalAddress",
        streetAddress: "R. Antônio Russel Valença, 52",
        addressNeighborhood: "Praia Campista",
        addressLocality: "Macaé",
        addressRegion: "RJ",
        addressCountry: "BR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "13:00",
        },
      ],
      sameAs: [INSTAGRAM_URL],
    }),
    []
  );

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo.jpg"
              alt="Quality Cadeiras Plásticas & CIA"
              width={72}
              height={72}
              priority
              className="rounded-full object-cover shadow-sm"
            />
            <div className="leading-tight">
              <p className="font-bold text-lg">Quality</p>
              <p className="text-xs text-gray-600">Cadeiras Plásticas & CIA</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#categorias" className="hover:underline">
              Categorias
            </a>
            <a href="#loja" className="hover:underline">
              Loja
            </a>
            <a href="#contato" className="hover:underline">
              Contato
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_E164}?text=Ol%C3%A1!%20Vim%20do%20site%20da%20Quality%20e%20quero%20um%20or%C3%A7amento%20de%20cadeiras%20pl%C3%A1sticas.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 text-white px-4 py-2 font-semibold transition-transform duration-200 hover:scale-[1.02]"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[#3D3F8F] text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <Reveal>
            <h1 className="text-4xl font-bold mb-4">
              Cadeiras plásticas para casa, eventos e comércio
            </h1>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mb-8 text-lg text-gray-200">
              Qualidade, resistência e pronta entrega em Macaé e região.
            </p>
          </Reveal>

          <Reveal delayMs={220}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/${WHATSAPP_E164}?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20cadeiras%20pl%C3%A1sticas.%20Pode%20me%20ajudar%3F`}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-transform duration-200 hover:scale-[1.02]"
              >
                Pedir orçamento no WhatsApp
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-semibold transition-transform duration-200 hover:scale-[1.02]"
              >
                Ver no Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Carrossel entre Hero e Categorias (FIX: sem Reveal nos cards) */}
      <section className="bg-[#3D3F8F]">
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <Reveal>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-xl font-bold text-white">Fotos da loja</h3>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollByCard("left")}
                  className="rounded-full border border-white/20 bg-white/10 w-10 h-10 text-white hover:bg-white/20 transition"
                  aria-label="Voltar"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard("right")}
                  className="rounded-full border border-white/20 bg-white/10 w-10 h-10 text-white hover:bg-white/20 transition"
                  aria-label="Avançar"
                >
                  →
                </button>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#3D3F8F] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#3D3F8F] to-transparent" />

            <div
              ref={sliderRef}
              className="flex gap-4 px-1 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
              style={{ scrollbarWidth: "none" }}
            >
              {STORE_PHOTOS.map((p, i) => (
                <div
                  key={p.src}
                  data-card="true"
                  className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%]"
                >
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-xl shadow-black/20 transition-transform duration-500 hover:scale-[1.01]">
                    <div className="relative w-full h-64 md:h-72">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        priority={i === 0}
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 32vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-white/70">
            Dica: você pode arrastar para o lado no celular.
          </p>
        </div>
      </section>

      {/* Categorias */}
      <section id="categorias" className="max-w-6xl mx-auto px-4 py-16">
        <Reveal>
          <h2 className="text-2xl font-bold mb-8 text-center">
      Nossas categorias
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal>
            <div className="bg-white p-6 rounded-2xl shadow-sm border text-center transition-transform duration-300 hover:scale-[1.01]">
              <h3 className="font-semibold text-lg">Mesas</h3>
              <p className="text-sm text-gray-600 mt-2">
                Mesas plásticas resistentes, ideais para uso interno, externo e eventos.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border text-center transition-transform duration-300 hover:scale-[1.01]">
              <h3 className="font-semibold text-lg">Cadeiras e Poltronas</h3>
              <p className="text-sm text-gray-600 mt-2">
                Conforto, resistência e praticidade para residências, eventos e comércios.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={240}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border text-center transition-transform duration-300 hover:scale-[1.01]">
              <h3 className="font-semibold text-lg">Conjuntos</h3>
              <p className="text-sm text-gray-600 mt-2">
                Mesas e cadeiras combinadas, ideais para áreas externas e ambientes comerciais.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Loja */}
      <section id="loja" className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <Reveal>
            <h2 className="text-2xl font-bold mb-6">Nossa loja em Macaé</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal>
              <div className="rounded-2xl border bg-gray-50 p-6 shadow-sm">
                <p className="text-sm text-gray-600">Endereço</p>
                <p className="font-semibold">
                  R. Antônio Russel Valença, 52
                  <br />
                  Praia Campista, Macaé – RJ
                </p>
                <a
                  href={GOOGLE_MAPS_QUERY}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-3 text-sm font-semibold underline"
                >
                  Abrir no Google Maps
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="rounded-2xl border bg-gray-50 p-6 shadow-sm">
                <p className="text-sm text-gray-600">Horário</p>
                <p className="font-semibold">
                  Seg–Sex: 9h às 18h
                  <br />
                  Sáb: 9h às 13h
                </p>
                <p className="text-sm text-gray-600 mt-2">(Domingo: fechado)</p>
              </div>
            </Reveal>

            <Reveal delayMs={240}>
              <div className="rounded-2xl border bg-gray-50 p-6 shadow-sm">
                <p className="text-sm text-gray-600">Atendimento</p>
                <p className="font-semibold">(22) 99759-3477</p>
                <div className="mt-3 flex gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_E164}?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20cadeiras%20pl%C3%A1sticas.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-transform duration-200 hover:scale-[1.02]"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-lg font-semibold text-sm transition-transform duration-200 hover:scale-[1.02]"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={120}>
            <div className="mt-8 overflow-hidden rounded-2xl border bg-gray-50 shadow-sm">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
                title="Mapa - Quality Cadeiras Plásticas & CIA"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="max-w-6xl mx-auto px-4 py-16">
        <Reveal>
          <div className="bg-gray-900 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div>
              <h2 className="text-2xl font-bold">Peça seu orçamento</h2>
              <p className="text-gray-300 mt-1">
                Consulte cores, modelos e disponibilidade pelo WhatsApp.
              </p>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_E164}?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20cadeiras%20pl%C3%A1sticas.`}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-transform duration-200 hover:scale-[1.02]"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
<footer className="bg-gray-900 text-gray-300">
  <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
    
    {/* Marca */}
    <div>
      <h3 className="text-white text-lg font-bold mb-3">
        Quality Cadeiras
      </h3>
      <p className="text-sm text-gray-400 leading-relaxed">
        Cadeiras plásticas para casa, eventos e comércio.  
        Qualidade, resistência e pronta entrega em Macaé e região.
      </p>
    </div>

    {/* Navegação */}
    <div>
      <h4 className="text-white font-semibold mb-3">Navegação</h4>
      <ul className="space-y-2 text-sm">
        <li>
          <a href="#categorias" className="hover:text-white transition">
            Categorias
          </a>
        </li>
        <li>
          <a href="#loja" className="hover:text-white transition">
            Loja
          </a>
        </li>
        <li>
          <a href="#contato" className="hover:text-white transition">
            Contato
          </a>
        </li>
      </ul>
    </div>

    {/* Contato */}
    <div>
      <h4 className="text-white font-semibold mb-3">Contato</h4>
      <ul className="space-y-2 text-sm text-gray-400">
        <li>Macaé – RJ</li>
        <li>(22) 99759-3477</li>
        <li>
          <a
            href="https://wa.me/5522997593477"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition"
          >
            Atendimento via WhatsApp
          </a>
        </li>
      </ul>
    </div>

    {/* Redes sociais */}
    <div>
      <h4 className="text-white font-semibold mb-3">Redes sociais</h4>

      <div className="flex gap-4">
        {/* Instagram */}
        <a
          href="https://www.instagram.com/qualitycadeiras/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-white"
          >
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5ZM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Zm5.25-.75a1 1 0 1 1 0 2a1 1 0 0 1 0-2Z"/>
          </svg>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/5522997593477"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="w-11 h-11 flex items-center justify-center rounded-full bg-green-600 hover:bg-green-700 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-white"
          >
            <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.97-1.54A9.94 9.94 0 1 0 12.04 2Zm0 1.5a8.44 8.44 0 0 1 0 16.88a8.38 8.38 0 0 1-4.27-1.17l-.31-.18l-2.95.91l.94-2.87l-.2-.3A8.44 8.44 0 0 1 12.04 3.5Zm4.7 11.32c-.26-.13-1.55-.77-1.79-.86c-.24-.09-.42-.13-.6.13c-.17.26-.69.86-.85 1.04c-.15.17-.31.2-.57.07c-.26-.13-1.1-.4-2.1-1.28c-.78-.7-1.31-1.57-1.46-1.83c-.15-.26-.02-.4.11-.53c.12-.12.26-.31.4-.46c.13-.15.17-.26.26-.43c.09-.17.04-.33-.02-.46c-.06-.13-.6-1.44-.82-1.97c-.22-.52-.44-.45-.6-.46h-.51c-.17 0-.46.06-.7.33c-.24.26-.92.9-.92 2.19c0 1.28.94 2.52 1.07 2.69c.13.17 1.85 2.83 4.48 3.97c.63.27 1.12.43 1.5.55c.63.2 1.2.17 1.65.1c.5-.07 1.55-.63 1.77-1.24c.22-.6.22-1.12.15-1.24c-.06-.12-.24-.2-.5-.33Z"/>
          </svg>
        </a>
      </div>
    </div>
  </div>

  {/* Linha inferior */}
  <div className="border-t border-white/10 py-5 text-center text-sm text-gray-400">
    © {new Date().getFullYear()} Quality Cadeiras Plásticas & CIA — Macaé/RJ
  </div>
</footer>


    </main>
  );
}
