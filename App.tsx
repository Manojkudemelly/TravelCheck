import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import PlaceInsights from "./pages/PlaceInsights";
import POIAnalytics from "./pages/POIAnalytics";
import RegionalResemblance from "./pages/RegionalResemblance";
import RoadSafety from "./pages/RoadSafety";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<PlaceInsights />} />
            <Route path="/poi-analytics" element={<POIAnalytics />} />
            <Route path="/regional-resemblance" element={<RegionalResemblance />} />
            <Route path="/road-safety" element={<RoadSafety />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
