import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Hero, About, Services, Portfolio, Team, WhyChooseUs, Contact, Footer } from "./components/Sections";

function PageLayout({ children }) {
  return <><Navbar /><main>{children}</main><Footer /></>;
}

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<PageLayout><Hero /></PageLayout>} />
    <Route path="/about" element={<PageLayout><About /></PageLayout>} />
    <Route path="/services" element={<PageLayout><Services /></PageLayout>} />
    <Route path="/portfolio" element={<PageLayout><Portfolio /></PageLayout>} />
    <Route path="/team" element={<PageLayout><Team /></PageLayout>} />
    <Route path="/why-us" element={<PageLayout><WhyChooseUs /></PageLayout>} />
    <Route path="/contact" element={<PageLayout><Contact /></PageLayout>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter>;
}
