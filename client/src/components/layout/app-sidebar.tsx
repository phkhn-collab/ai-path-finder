import { Link, useLocation } from "wouter";
import { 
  BookOpen, 
  LayoutDashboard, 
  Map, 
  CheckCircle2, 
  Code2
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useTopics } from "@/hooks/use-topics";

export function AppSidebar() {
  const [location] = useLocation();
  const { data: topics = [] } = useTopics();
  
  const completedCount = topics.filter(t => t.completed).length;
  const totalCount = topics.length || 30;

  const navItems = [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "30-Day Roadmap", url: "/roadmap", icon: Map },
  ];

  return (
    <Sidebar variant="inset" className="border-r border-border/50 bg-sidebar/50 backdrop-blur-xl">
      <SidebarHeader className="p-6 pb-2">
        <div className="flex items-center gap-3 font-display font-bold text-xl text-primary mb-6">
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <Code2 size={24} strokeWidth={2.5} />
          </div>
          VibeCoder
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location === item.url || (item.url !== "/" && location.startsWith(item.url));
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={`
                        mb-1 rounded-xl transition-all duration-200
                        ${isActive 
                          ? 'bg-primary/10 text-primary hover:bg-primary/15 font-semibold' 
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }
                      `}
                    >
                      <Link href={item.url} className="flex items-center gap-3 py-5 px-4">
                        <item.icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-8 px-2">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-5 border border-primary/10">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <h4 className="font-semibold text-sm text-foreground">Your Progress</h4>
            </div>
            <div className="flex items-end justify-between mb-2">
              <span className="text-2xl font-display font-bold text-primary">{completedCount}</span>
              <span className="text-sm text-muted-foreground font-medium pb-1">/ {totalCount} days</span>
            </div>
            <div className="h-2.5 w-full bg-primary/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out rounded-full"
                style={{ width: `${topics.length > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
