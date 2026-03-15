'use client'

import React from "react";
import "./globals.css";


export default function Error() {

    return (
        <React.Fragment>
            <div className="relative flex h-screen w-full flex-col flex flex-col h-dvh w-screen overflow-hidden">
                <main className="flex-1 flex flex-col items-center justify-center flex-grow px-6 py-12 @container">
                    <div className="flex flex-col items-center max-w-md w-full text-center">
                        <div className="relative mb-10 w-full aspect-square max-w-[320px]">
                            <div className="absolute inset-0 rounded-full animate-pulse bg-teal-50" />
                            <div className="absolute inset-4 bg-white rounded-full shadow-xl flex items-center justify-center border border-primary/10">
                                <div className="flex flex-col items-center">
                                    <span className="material-symbols-outlined text-primary !text-7xl md:!text-8xl mb-2">
                                        settings_heart
                                    </span>
                                    <div className="h-1.5 w-16 bg-primary/20 rounded-full" />
                                </div>
                            </div>
                            
                            <div className="absolute top-4 right-8 size-12 rounded-full flex items-center justify-center bg-teal-100/50">
                                <span className="material-symbols-outlined text-xl text-teal-600/60">
                                    construction
                                </span>
                            </div>
                            <div className="absolute bottom-8 left-4 size-10 rounded-full flex items-center justify-center bg-teal-100/50">
                                <span className="material-symbols-outlined text-lg text-teal-600/60">
                                    code_off
                                </span>
                            </div>
                        </div>

                        <div className="space-y-4 mb-10">
                            <div className="inline-flex items-center px-3 py-1 text-primary text-xs font-bold tracking-widest uppercase rounded-full bg-teal-100">
                                Error Interno 500
                            </div>
                            <h2 className="text-slate-900 text-2xl md:text-3xl font-extrabold leading-tight tracking-tight">
                                Estamos ajustando algunos detalles
                            </h2>
                            <p className="text-slate-600 text-base leading-relaxed">
                                Estamos trabajando para que todo vuelva a la normalidad pronto.
                                Disculpa las molestias, nuestro equipo ya está al tanto.
                            </p>
                        </div>
                    </div>
                </main>
               
                <footer className="flex flex-col gap-4 px-6 py-10 text-center border-t border-slate-200">
                    
                    <p className="text-slate-400 text-xs font-normal">
                        © 2026 Afiliop. Todos los derechos
                        reservados.
                    </p>
                </footer>
                
                <div className="h-6 bg-transparent" />
            </div>
        </React.Fragment>


    )
}