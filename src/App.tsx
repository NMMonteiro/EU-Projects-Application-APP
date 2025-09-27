import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SessionProvider } from "./contexts/SessionContext";

import { Layout } from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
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
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/project-profile/:projectId" element={<ProjectProfilePage />} />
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
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SessionProvider>
        <Toaster />
        <Sonner />
        <AppRoutes />
      </SessionProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;