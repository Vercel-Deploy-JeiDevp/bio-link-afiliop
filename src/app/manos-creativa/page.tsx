import { Metadata } from "next";
import "./globals.css";
import ManosCreativeScreen from "@/screen/manos-creativa";
import { appConfig } from "@/config/env.config";

export const metadata: Metadata = {
    title: `Manos Creativas - ${appConfig.name}`,
    description: "Descubre el poder de la creatividad con Manos Creativas, tu espacio para inspirarte y conectar con lo mejor del diseño y la innovación. Explora nuestras iniciativas y déjate llevar por un mundo de ideas frescas y emocionantes.",
}

export default function Page() {
    return (
        <ManosCreativeScreen />
    )
}