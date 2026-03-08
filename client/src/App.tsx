import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import NotFound from "@/pages/not-found";

// Components & Pages
import { AppSidebar } from "@/components/layout/app-sidebar";
import Dashboard from "@/pages/dashboard";
import Roadmap from "@/pages/roadmap";
import TopicDetail from "@/pages/topic-detail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/roadmap" component={Roadmap} />
      <Route path="/topic/:id" component={TopicDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const sidebarStyle = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  } as React.CSSProperties;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={sidebarStyle}>
          <div className="flex min-h-screen w-full bg-background overflow-hidden">
            <AppSidebar />
            <div className="flex flex-col flex-1 w-full min-w-0">
              <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border/50 bg-background/80 backdrop-blur-sm px-4 sticky top-0 z-30">
                <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
                <div className="w-px h-6 bg-border mx-2" />
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Learn Vibe Coding
                </span>
              </header>
              <main className="flex-1 overflow-auto scroll-smooth relative">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
