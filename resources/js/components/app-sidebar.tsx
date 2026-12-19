'use client';

import { usePage } from '@inertiajs/react';
import {
    LayoutListIcon,
    LayoutDashboardIcon,
    BookOpenTextIcon,
    ListCollapseIcon,
    ChartNoAxesCombinedIcon,
    ChartLineIcon,
    UserCircle2Icon,
    ListIcon,
    LandmarkIcon,
    PhoneCallIcon,
} from 'lucide-react';
import * as React from 'react';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Role } from '@/types/general';

const dataForAdmin = {
    navMain: [
        {
            title: 'Dashboard',
            url: '/dashboard',
            icon: <LayoutDashboardIcon />,
        },
        {
            title: 'News',
            url: '/news',
            icon: <LayoutListIcon />,
            items: [
                {
                    title: 'All News',
                    url: '/news',
                },
                {
                    title: 'Create News',
                    url: '/news/create',
                },
            ],
        },
        {
            title: 'Faculties',
            url: '/faculties',
            icon: <LandmarkIcon />,
        },
        {
            title: 'Vision & Missions',
            url: '/vision',
            icon: <BookOpenTextIcon />,
        },
        {
            title: 'Services',
            url: '/services',
            icon: <ListCollapseIcon />,
        },
        {
            title: 'Contacts',
            url: '/contacts',
            icon: <PhoneCallIcon />,
        },
        {
            title: 'Hero Sections',
            url: '/hero-sections',
            icon: <ChartLineIcon />,
        },
        {
            title: 'About Sections',
            url: '/about-sections',
            icon: <ListIcon />,
        },
        {
            title: 'Statistic Sections',
            url: '/statistics',
            icon: <ChartNoAxesCombinedIcon />,
        },
        {
            title: 'User',
            url: '/users',
            icon: <UserCircle2Icon />,
        },
    ],
};

const dataForUser = {
    navMain: [
        {
            title: 'Dashboard',
            url: '/',
            icon: <LayoutDashboardIcon />,
        },
        {
            title: 'News',
            url: '/news',
            icon: <LayoutListIcon />,
            items: [
                {
                    title: 'All News',
                    url: '/news',
                },
                {
                    title: 'Create News',
                    url: '/news/create',
                },
            ],
        },
    ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const {
        auth: { user },
    } = usePage().props;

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
                                <span className="truncate font-medium">
                                    Unival
                                </span>
                                <span className="truncate text-xs">
                                    Universitas Al-Khairiyah
                                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain
                    items={
                        user.role === Role.admin
                            ? dataForAdmin.navMain
                            : dataForUser.navMain
                    }
                />
            </SidebarContent>
            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
