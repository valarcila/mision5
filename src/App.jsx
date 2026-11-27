import Cuaderno from "./components/Cuaderno";
import Explorador from "./components/Explorador";
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-fondo text-texto">
      <Header />
      <main id="inicio">
        <Cuaderno />
        <Explorador />
      </main>
    </div>
  );
}

export default App;
