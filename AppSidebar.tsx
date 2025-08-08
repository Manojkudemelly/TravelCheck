import { useState } from "react";
import { 
  MapPin, 
  BarChart3, 
  Globe, 
  Shield, 
  Search,
  ChevronDown
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { 
    title: "Place Insights", 
    url: "/", 
    icon: MapPin,
    description: "At a glance feedback"
  },
  { 
    title: "POI Deep Dive", 
    url: "/poi-analytics", 
    icon: BarChart3,
    description: "Where, When, Who, How"
  },
  { 
    title: "Regional Resemblance", 
    url: "/regional-resemblance", 
    icon: Globe,
    description: "Global connections"
  },
  { 
    title: "Road Safety", 
    url: "/road-safety", 
    icon: Shield,
    description: "Safe journeys"
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMainGroupOpen, setIsMainGroupOpen] = useState(true);

  const isActive = (path: string) => currentPath === path;
  const isCollapsed = state === "collapsed";

  const getNavClassName = (path: string) => {
    const baseClasses = "w-full justify-start transition-colors";
    return isActive(path) 
      ? `${baseClasses} bg-primary text-primary-foreground` 
      : `${baseClasses} hover:bg-accent hover:text-accent-foreground`;
  };

  return (
    <Sidebar className="border-r">
      <SidebarContent className="pt-4">
        <SidebarGroup>
          <SidebarGroupLabel 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setIsMainGroupOpen(!isMainGroupOpen)}
          >
            <span>Analytics Sections</span>
            <ChevronDown 
              className={`w-4 h-4 transition-transform ${
                isMainGroupOpen ? 'rotate-0' : '-rotate-90'
              }`} 
            />
          </SidebarGroupLabel>

          {isMainGroupOpen && (
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        className={getNavClassName(item.url)}
                        end
                      >
                        <item.icon className="w-4 h-4 mr-2 shrink-0" />
                        {!isCollapsed && (
                          <div className="flex flex-col items-start">
                            <span className="font-medium">{item.title}</span>
                            <span className="text-xs opacity-70">{item.description}</span>
                          </div>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          )}
        </SidebarGroup>

        {!isCollapsed && (
          <SidebarGroup className="mt-6">
            <SidebarGroupLabel>Quick Search</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="px-3 py-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search locations..."
                    className="w-full pl-8 pr-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}