import EventosInicio from "../../components/public/eventosInicio";
import Login from "../../components/public/login";

export default function Inicio() {
  return (
    // Grid con columnas fluidas: eventos toma 2 partes, login 1 parte (mínimo 280px),
    // así el ancho del login ya no depende de un valor fijo en píxeles y escala
    // de verdad con el tamaño real de la pantalla (de tablet a monitor/TV).
    <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 py-4 md:py-6 grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-6 md:gap-8 items-stretch md:h-full md:min-h-0">
      <EventosInicio />
      <Login />
    </div>
  );
}
