import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import Layout from './layouts/Layout';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import OurFamily from './pages/OurFamily';
import Services from './pages/Services';

const LenisWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useLenis();
  return <>{children}</>;
};

function App() {
  return (
    <BrowserRouter>
      <LenisWrapper>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/our-family" element={<OurFamily />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </LenisWrapper>
    </BrowserRouter>
  );
}

export default App;
