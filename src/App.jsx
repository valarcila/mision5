import Aeronaves from "./components/Aeronaves";
import Cuaderno from "./components/Cuaderno";
import Footer from "./components/Footer";
import Galeria from "./components/Galeria";
import Historia from "./components/Historia";
import Ingenieria from "./components/Ingenieria";
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-fondo text-texto">
      <Header />
      <main id="inicio">
        <Cuaderno />
        <Aeronaves />
        <Ingenieria />
        <Historia />
        <Galeria />
      </main>
      <Footer />
    </div>
  );
}

export default App;
