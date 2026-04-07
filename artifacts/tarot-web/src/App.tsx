import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";
import { PremiumProvider } from "@/contexts/PremiumContext";

import Home from "@/pages/home";
import Reading from "@/pages/reading";
import Account from "@/pages/account";
import Transformation from "@/pages/transformation";
import Tarot from "@/pages/tarot";
import Reports from "@/pages/reports";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/reading" component={Reading} />
        <Route path="/transformation" component={Transformation} />
        <Route path="/tarot" component={Tarot} />
        <Route path="/reports" component={Reports} />
        <Route path="/account" component={Account} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PremiumProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </PremiumProvider>
    </QueryClientProvider>
  );
}

export default App;
