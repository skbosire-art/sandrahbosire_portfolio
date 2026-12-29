import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import CaseStudies from "./pages/CaseStudies";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import DesignThroughDecades from "./pages/case-studies/DesignThroughDecades";
import LaserCraft from "./pages/case-studies/LaserCraft";
import ShambaTech from "./pages/case-studies/ShambaTech";
import DeJure from "./pages/case-studies/DeJure";
import EMasomo from "./pages/case-studies/EMasomo";
import WaterPumping from "./pages/case-studies/WaterPumping";
import SportX from "./pages/case-studies/SportX";
import CDAPetroglyph from "./pages/case-studies/CDAPetroglyph";
import DPN from "./pages/case-studies/DPN";
import ShambaTechIoT from "./pages/case-studies/ShambaTechIoT";
import ArizonaScienceCenter from "./pages/case-studies/ArizonaScienceCenter";
import ChatWidget from "./components/ChatWidget";
import RouteMeta from "./components/RouteMeta";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Toaster />
      <Sonner theme="dark" />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <RouteMeta />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/design-through-decades" element={<DesignThroughDecades />} />
          <Route path="/case-studies/lasercraft" element={<LaserCraft />} />
          <Route path="/case-studies/shambatech" element={<ShambaTech />} />
          <Route path="/case-studies/de-jure" element={<DeJure />} />
          <Route path="/case-studies/e-masomo" element={<EMasomo />} />
          <Route path="/case-studies/water-pumping" element={<WaterPumping />} />
          <Route path="/case-studies/sportx" element={<SportX />} />
          <Route path="/case-studies/cda-petroglyph" element={<CDAPetroglyph />} />
          <Route path="/case-studies/dpn" element={<DPN />} />
          <Route path="/case-studies/arizona-science-center" element={<ArizonaScienceCenter />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/case-studies/shambatech-iot" element={<ShambaTechIoT />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ChatWidget />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
