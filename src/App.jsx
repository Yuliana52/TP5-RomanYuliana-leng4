import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contacto from "./pages/Contacto";
import ImageUploader from "./ImageUploader";
import Servicios from "./pages/Servicios";  
import Api from "./pages/Api";  

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ImageUploader />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/api" element={<Api />} />
        <Route path="/servicios" element={<Servicios />} /> {}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
