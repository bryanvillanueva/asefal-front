import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";

export const metadata = {
  title: "Torneo ASEFAL",
  description: "Sistema de gestión de torneos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'Montserrat, sans-serif', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}