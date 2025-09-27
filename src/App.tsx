import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Layout } from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import ProjectProfilePage from "./pages/ProjectProfilePage";
import FundingMatchPage from "./pages/FundingMatchPage";
import CIFPage from "./pages/funds/CIFPage";
import EVZPage from "./pages/funds/EVZPage";
import CERVPage from "./pages/funds/CERVPage";
import HorizonEuropePage from "./pages/funds/HorizonEuropePage";
import EYFPage from "./pages/funds/EYFPage";
import ElectionCivicTechFundPage from "./pages/funds/ElectionCivicTechFundPage";
import ApplicationPreviewPage from "./pages/ApplicationPreviewPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/project-profile" element={<ProjectProfilePage />} />
            <Route path="/funding-match" element={<FundingMatchPage />} />
            <Route path="/funds/cif" element={<CIFPage />} />
            <Route path="/funds/evz" element={<EVZPage />} />
            <Route path="/funds/cerv" element={<CERVPage />} />
            <Route path="/funds/horizon-europe" element={<HorizonEuropePage />} />
            <Route path="/funds/eyf" element={<EYFPage />} />
            <Route
              path="/funds/election-civic-tech"
              element={<ElectionCivicTechFundPage />}
            />
            <Route path="/application-preview" element={<ApplicationPreviewPage />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;