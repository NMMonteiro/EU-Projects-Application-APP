import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ProjectProfile from "./pages/ProjectProfile";
import FundingMatch from "./pages/FundingMatch";
import CifPage from "./pages/funds/CifPage";
import EvzPage from "./pages/funds/EvzPage";
import CervPage from "./pages/funds/CervPage";
import HorizonEuropePage from "./pages/funds/HorizonEuropePage";
import EyfPage from "./pages/funds/EyfPage";
import ElectionCivicTechFundPage from "./pages/funds/ElectionCivicTechFundPage";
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
            <Route path="/" element={<Dashboard />} />
            <Route path="/project-profile" element={<ProjectProfile />} />
            <Route path="/funding-match" element={<FundingMatch />} />
            <Route path="/funds/cif" element={<CifPage />} />
            <Route path="/funds/evz" element={<EvzPage />} />
            <Route path="/funds/cerv" element={<CervPage />} />
            <Route path="/funds/horizon-europe" element={<HorizonEuropePage />} />
            <Route path="/funds/eyf" element={<EyfPage />} />
            <Route
              path="/funds/election-civic-tech"
              element={<ElectionCivicTechFundPage />}
            />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;