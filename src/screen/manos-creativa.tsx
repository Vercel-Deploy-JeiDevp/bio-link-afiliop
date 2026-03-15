'use client'

import "@fortawesome/fontawesome-svg-core/styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { config } from "@fortawesome/fontawesome-svg-core";
import { faInstagram, faTiktok, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { appConfig } from "@/config/env.config";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";

config.autoAddCss = false;

export default function ManosCreativeScreen() {
    const router = useRouter();
    const NAME = "Manos Creativa";
    const year = new Date().getFullYear();

    const share = useCallback(async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "🎨 Manos Creativa",
                    text: "Descubre ideas creativas, manualidades con resina y más. ✨",
                    url: window.location.href,
                });
            } catch (error) {
                console.log("Error sharing", error);
            }
        } else {
            alert("Tu navegador no soporta compartir");
        }
    }, []);

    const featuredItems = [
        {
            title: "Curso de Resina",
            image: "/assets/joyeria-artesanal-de-resina.png",
            alt: "Close up of handmade resin jewelry",
            link: "https://linkera.click/fXPVh9"
        },
    ];

    const testimonials = [
        {
            message: `Gracias a ${NAME} pude empezar mi propio negocio desde casa. Los tutoriales son increibles.`,
            author: "Elena R., Alumna",
        },
        {
            message: `Con los moldes recomendados y las clases, en 2 meses ya tenia mis primeras ventas online.`,
            author: "Carla M., Emprendedora",
        },
        {
            message: `Pensaba que la resina era dificil, pero aqui aprendi con explicaciones claras y resultados hermosos.`,
            author: "Diana P., Alumna",
        },
        {
            message: `La guia gratis me ayudo a ordenar mis ideas y lanzar mi marca artesanal con confianza.`,
            author: "Sofia T., Creadora",
        },
    ];

    return (
        <React.Fragment>
            <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col overflow-x-hidden pb-12">
                <nav className="flex items-center justify-between p-4">
                    <button
                        className="cursor-pointer flex size-10 items-center justify-center rounded-full bg-white shadow-sm"
                        onClick={() => router.back()}
                    >
                        <span className="material-symbols-outlined text-slate-900">
                            arrow_back
                        </span>
                    </button>
                    <h1 className="text-lg font-bold tracking-tight">{NAME}</h1>
                    <button className="cursor-pointer  flex size-10 items-center justify-center rounded-full bg-white shadow-sm text-slate-900" onClick={share}>
                        <span className="material-symbols-outlined">share</span>
                    </button>
                </nav>

                <header className="flex flex-col items-center px-6 py-8">
                    <div className="mb-4 h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-lg">
                        <img
                            className="h-full w-full object-cover"
                            data-alt="Close up of artistic resin work and woman smiling"
                            src="/assets/logo-manos-creativa.jpg"
                        />
                    </div>
                    <h2 className="text-2xl font-bold">{NAME}</h2>
                    <p className="mt-2 text-center text-slate-600">
                        Ideas creativas, manualidades con resina y proyectos DIY que puedes
                        convertir en un negocio.
                    </p>
                </header>

                <section className="px-4 mb-8">
                    <Link
                        className="group relative flex h-20 w-full items-center justify-center overflow-hidden rounded-xl bg-primary text-white shadow-lg transition-transform active:scale-95"
                        href="https://linkera.click/fXPVh9"
                    >
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="z-10 text-center font-bold px-4 leading-tight">
                            Aprende a Crear Manualidades con Resina y Venderlas
                        </span>
                        <span className="material-symbols-outlined absolute right-4 opacity-50">
                            auto_awesome
                        </span>
                    </Link>
                </section>

                <section className="flex justify-center gap-6 mb-8">
                    <Link
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform active:scale-95"
                        href="https://linkera.click/a57Pe1"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                    >
                        <FontAwesomeIcon icon={faInstagram} className="text-xl" />
                    </Link>
                    <Link
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform active:scale-95"
                        href="https://linkera.click/9lCGjy"
                        rel="noopener noreferrer"
                        aria-label="TikTok"
                    >
                        <FontAwesomeIcon icon={faTiktok} className="text-xl" />
                    </Link>
                    <Link
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform active:scale-95"
                        href="https://linkera.click/zMTIWV"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                    >
                        <FontAwesomeIcon icon={faYoutube} className="text-xl" />
                    </Link>
                </section>

                <section className="flex flex-col gap-4 px-4 mb-8">
                    <Link
                        className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100"
                        href="https://linkera.click/fXPVh9"
                    >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            <img
                                className="h-full w-full object-cover"
                                data-alt="Online resin art course display"
                                src="/assets/ecd8716a-594b-4090-afe0-d37377d73835.png"
                            />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-900">
                                Ver el curso
                            </h3>
                            <p className="text-sm text-slate-500">Domina la técnica desde cero</p>
                        </div>
                        <span className="material-symbols-outlined text-slate-400">
                            chevron_right
                        </span>
                    </Link>
                    {/* <a
                        className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100"
                        href="#"
                    >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl">
                                shopping_bag
                            </span>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-900">
                                Comprar moldes o materiales
                            </h3>
                            <p className="text-sm text-slate-500">Mis favoritos recomendados</p>
                        </div>
                        <span className="material-symbols-outlined text-slate-400">
                            chevron_right
                        </span>
                    </a> */}
                    <Link
                        className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100"
                        href="https://linkera.click/Rz07KD"
                    >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl">download</span>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-900">
                                Descargar guía gratis
                            </h3>
                            <p className="text-sm text-slate-500">
                                Guia para principiantes
                            </p>
                        </div>
                        <span className="material-symbols-outlined text-slate-400">
                            chevron_right
                        </span>
                    </Link>
                    {/* <a
                        className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100"
                        href="#"
                    >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl">storefront</span>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-900">
                                Ver tienda
                            </h3>
                            <p className="text-sm text-slate-500">Nuestras piezas terminadas</p>
                        </div>
                        <span className="material-symbols-outlined text-slate-400">
                            chevron_right
                        </span>
                    </a> */}
                </section>

                <section className="px-4 mb-8">
                    <h4 className="mb-4 font-bold text-slate-900">
                        Destacados para ti
                    </h4>
                    <Swiper
                        modules={[Autoplay]}
                        loop
                        spaceBetween={12}
                        slidesPerView={2.2}
                        autoplay={{
                            delay: 2400,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                    >
                        {featuredItems.map((item) => (
                            <SwiperSlide key={item.title}>
                                <Link href={item.link} className="h-full">
                                    <div className="flex-col rounded-xl bg-white p-2 shadow-sm">
                                        <div className="mb-2 aspect-square w-full overflow-hidden rounded-lg bg-slate-100">
                                            <img
                                                className="h-full w-full object-cover"
                                                data-alt={item.alt}
                                                src={item.image}
                                            />
                                        </div>
                                        <p className="text-xs font-bold leading-tight">{item.title}</p>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </section>

                <section className="px-4 mb-10">
                    <Swiper
                        modules={[Autoplay]}
                        loop
                        slidesPerView={1}
                        autoplay={{
                            delay: 3600,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <SwiperSlide key={`${testimonial.author}-${index}`}>
                                <div className="rounded-2xl bg-primary/5 p-6 text-center italic">
                                    <span className="material-symbols-outlined mb-2 text-primary opacity-50">
                                        format_quote
                                    </span>
                                    <p className="text-slate-700">"{testimonial.message}"</p>
                                    <div className="mt-4 text-sm font-bold not-italic text-primary">
                                        - {testimonial.author}
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </section>

                <footer className="flex flex-col items-center px-6 text-center">
                    <div className="mb-4 h-px w-20 bg-primary/20" />
                    <p className="font-medium text-slate-800">
                        Creando arte con tus manos ✨
                    </p>

                    <p className="mt-8 text-[10px] text-slate-400 tracking-widest">
                        © {year} {appConfig.name}. Todos los derechos reservados.
                    </p>
                </footer>
            </div>
        </React.Fragment>
    )
}