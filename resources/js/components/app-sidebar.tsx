"use client"

import { LayoutListIcon, LayoutDashboardIcon, BookOpenTextIcon, ListCollapseIcon, ChartNoAxesCombinedIcon, ChartLineIcon, UserCircle2Icon } from "lucide-react"
import * as React from "react"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: (
        <LayoutDashboardIcon />
      ),
    },
    {
      title: "News",
      url: "/news",
      icon: (
        <LayoutListIcon />
      ),
      items: [
        {
          title: "All News",
          url: "/news",
        },
        {
          title: "Create News",
          url: "/news/create",
        },
      ]
    },
    {
      title: "Faculties",
      url: "/faculties",
      icon: (
        <BookOpenTextIcon />
      ),
    },
    {
      title: "Services",
      url: "/services",
      icon: (
        <ListCollapseIcon />
      ),
    },
    {
      title: "Hero Sections",
      url: "/hero-sections",
      icon: (
        <ChartLineIcon />
      ),
    },
    {
      title: "Statistic Sections",
      url: "/statistics",
      icon: (
        <ChartNoAxesCombinedIcon />
      ),
    },
    {
      title: "User",
      url: "/users",
      icon: (
        <UserCircle2Icon />
      ),
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<a href="#" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg">
                <img src="/unival.webp" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Unival</span>
                <span className="truncate text-xs">Universitas Al-Khairiyah</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}
