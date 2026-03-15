import { Metadata } from "next";
import "./globals.css";
import React from "react";
import { appConfig } from "@/config/env.config";

export const metadata: Metadata = {
  title: `Página No Encontrada - ${appConfig.name}`,
  description: "Lo sentimos, la página que buscas no se pudo encontrar. Pero no te preocupes, nuestras mejores iniciativas te esperan en el inicio."
}

export default function NotFound() {
  return (
    <React.Fragment>
  
      <div className="flex flex-col h-dvh w-screen overflow-hidden">
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="relative w-full max-w-lg mx-auto">
            <div className="absolute inset-0 bg-mint-100/50 blur-3xl rounded-full -z-10 transform scale-110" />
            <div className="mb-8 relative">
              <div className="text-[120px] md:text-[180px] font-extrabold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-primary via-primary/60 to-mint-500 opacity-20 select-none">
                404
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl rotate-3 border-4 border-white">
                  <div
                    className="w-full h-full bg-slate-100 bg-cover bg-center"
                    data-alt="Oficina minimalista y luminosa con plantas"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBgTpLR5DQlM09tCedf-3WSQ5elPVPU7L42fNDB2m8bbDUHuUVYn3HgC5pbBPOOk8P4TiDUJ3uaGiLJM9XElnTGOElgkDdAHvJXnHVifCf7NM2bUuUyxHC27T6PB2sPtJy6UC-jEdI8JxgdtiFBWIkg8yWP5AFg6no0-yd6JQaPX-mzFm1BvqDsFZwCkL-PQRGqOp3yDc19d6mOomLNh1FD2JaN8QKbR3fABxTPMCRQvtaG5mwXy1yLkakIifxF06_PtjLNNhvkWjk")'
                    }}
                  />
                </div>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 mt-8 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Vaya, parece que esta página ha tomado un camino creativo diferente
            </h1>
            <p className="text-slate-custom text-lg mb-10 max-w-md mx-auto leading-relaxed">
              Lo sentimos, no pudimos encontrar lo que buscabas. Pero no te preocupes,
              nuestras mejores iniciativas te esperan en el inicio.
            </p>
          </div>
        </main>
        <footer className="flex flex-col gap-4 px-6 py-10 text-center border-t border-slate-200">
          <p className="text-slate-400 text-xs font-normal">
            © 2026 Afiliop. Todos los derechos reservados.
          </p>
        </footer>
      </div>
    </React.Fragment>
  );
}