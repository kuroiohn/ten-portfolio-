import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/home";
import UIUX from "./pages/ui-ux";
import Graphics from "./pages/graphics";
import Experience from "./pages/experience";
import Contact from "./pages/contact";

import DLTBPage from "./pages/dltb";
import OhayamiPage from "./pages/ohayami";
import EasyBusPage from "./pages/easybus";
import ALPSPage from "./pages/alps";
import NextBusPage from "./pages/nextbus";

function App() {
  const location = useLocation();

  useEffect(() => {
    switch (location.pathname) {
      case "/":
        document.title = "Home | Ten Portfolio";
        break;
      case "/ui-ux":
        document.title = "UI/UX | John Martin Mendez Portfolio";
        break;
      case "/graphics":
        document.title = "Graphics | Ten Portfolio";
        break;
      default:
        document.title = "John Martin Mendez Portfolio";
    }
  }, [location.pathname]);

  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/ui-ux' element={<UIUX />} />
      <Route path='/graphics' element={<Graphics />} />
      <Route path='/experience' element={<Experience />} />
      <Route path='/contact' element={<Contact />} />

      <Route path='/dltb' element={<DLTBPage />} />
      <Route path='/ohayami' element={<OhayamiPage />} />
      <Route path='/easybus' element={<EasyBusPage />} />
      <Route path='/alps' element={<ALPSPage />} />
      <Route path='/nextbus' element={<NextBusPage />} />
    </Routes>
  );
}

export default App;
