import Script from "next/script"; import "@fontsource-variable/inter"; import "@fontsource-variable/source-serif-4"; import "./globals.css";
export const metadata = { title: "ScreenFit · dual-purpose candidate screening", description: "Technical interview with an optional webcam check of visual-fatigue risk. Video never leaves your device." };
export default function RootLayout({ children }) { return (<html lang="en"><body>{children}<Script src="/vendor/jspdf.umd.min.js" strategy="beforeInteractive" /><Script src="/vendor/jszip.min.js" strategy="beforeInteractive" /></body></html>); }
