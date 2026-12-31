import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Home from "../pages/Home";
import GenerateLetter from "../pages/GenerateLetters";
import AllLetters from "../pages/AllLetters";
import LetterDetails from "../pages/LetterDetails";
import NotFound from "../pages/NotFound";
import FloatingHearts from "../components/hero/FloatingHearts";
import SharedLetter from "../pages/SharedLetter";
import PolicyPage from "../pages/PolicyPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <FloatingHearts />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<GenerateLetter />} />
        <Route path="/letters" element={<AllLetters />} />
        <Route path="/letters/:id" element={<LetterDetails />} />
        <Route path="/about" element={<PolicyPage key="about" page="about" />} />
        <Route path="/contact" element={<PolicyPage key="contact" page="contact" />} />
        <Route path="/pricing" element={<PolicyPage key="pricing" page="pricing" />} />
        <Route path="/terms" element={<PolicyPage key="terms" page="terms" />} />
        <Route path="/privacy" element={<PolicyPage key="privacy" page="privacy" />} />
        <Route path="/refunds" element={<PolicyPage key="refunds" page="refunds" />} />
        <Route path="/delivery" element={<PolicyPage key="delivery" page="delivery" />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/letter/:token" element={<SharedLetter />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default AppRoutes;