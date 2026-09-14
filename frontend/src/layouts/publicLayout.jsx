import { Outlet } from "react-router-dom";
import Header from "../components/public/Header";
import Footer from "../components/public/Footer";

export default function PublicLayout() {
  return (
    // En móvil el documento fluye y hace scroll normal (esperado con contenido apilado).
    // Desde md (tablet) hacia arriba, el shell se fija a la altura de la pantalla:
    // header y footer quedan siempre visibles, y solo el <main> hace scroll interno
    // si el contenido de esa página en particular no alcanza a caber.
    <div className="min-h-screen flex flex-col bg-gray-50 md:h-dvh md:overflow-hidden">

      {/* --- HEADER --- */}
      <Header />

      {/* --- CONTENIDO DE CADA PÁGINA --- */}
      {/* md:min-h-0 sigue siendo la clave para que este contenedor pueda encogerse.
          Ya no usamos overflow-y-auto: ahora el contenido interno (ver eventosInicio.jsx)
          se ajusta para caber siempre en el espacio disponible, así que no debería
          hacer falta scroll. overflow-hidden queda solo como red de seguridad para
          ventanas de altura extrema, sin mostrar barra de scroll. */}
      <main className="flex-1 flex flex-col md:flex-row md:min-h-0 md:overflow-hidden">
        <Outlet />
      </main>

      {/* --- FOOTER --- */}
      {/* Footer ya renderiza su propia etiqueta <footer>; no se debe anidar otra encima. */}
      <Footer />

    </div>
  );
}