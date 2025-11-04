import Contenedor from "./contenedor";
import SillaRuedas from "./silla";
import sillaPerm from './assets/Permobil-F5-corpus.JPG'
import sillastrike from './assets/Power-Soccer-Shop-Strike-Force-PRODUCT.jpg'
function App() {
  // Datos de ejemplo
  const sillasDeRuedas = [
    {
      id: 1,
      nombre: "Permobil-F5-corpus",
      imagen: sillaPerm
    },
    {
      id: 2,
      nombre: "strikeforce",
      imagen: sillastrike
    }
  ];

  return (
<Contenedor>
      <h1 className="text-4xl font-bold text-gray-800 mb-12 text-center drop-shadow-lg">
        Catálogo de Sillas de Ruedas
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {sillasDeRuedas.map((silla) => (
          <SillaRuedas
            key={silla.id}
            nombre={silla.nombre}
            imagen={silla.imagen}
          />
        ))}
      </div>
    </Contenedor>
  );
}

export default App;