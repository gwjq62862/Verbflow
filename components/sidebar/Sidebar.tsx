import {
    Notebook,
    Languages,
    Bookmark,

    LucideIcon,
    Home,
    User
} from 'lucide-react'
import Link from 'next/link'

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger
} from '@/components/ui/sidebar'
import { UserButton } from '@neondatabase/auth/react'

const iconMap: Record<string, LucideIcon> = {
    Notebook,
    Languages,
    Bookmark,
   User,
    Home,
}

type NavItem = {
    label?: string
    isSection?: boolean
    title?: string
    iconName?: string
    href?: string
}

export const navData: NavItem[] = [
    { title: "Home", iconName: "Home", href: "/dashboard" },
    { label: "Data Management", isSection: true },
    { title: "Topics", iconName: "Notebook", href: "/dashboard/topics" }, 
    
    
    { title: "All Verbs", iconName: "Languages", href: "/dashboard/verbs" }, 
    // ^ Keep this for searching/filtering across everything.
]


const SidebarPage = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='flex min-h-dvh w-full'>
            <SidebarProvider>
                <Sidebar>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel>Learning</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {navData.filter(i => !i.isSection).map((item, idx) => {
                                        const Icon = iconMap[item.iconName!]
                                        return (
                                            <SidebarMenuItem key={idx}>
                                                <SidebarMenuButton asChild>
                                                    <Link href={item.href!}>
                                                        <Icon />
                                                        <span>{item.title}</span>
                                                    </Link>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        )
                                    })}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                </Sidebar>

                <div className='flex flex-1 flex-col'>
                    <header className='bg-card sticky top-0 z-50 flex h-13.75 items-center justify-between gap-6 border-b px-4 py-2 sm:px-6'>
                        <SidebarTrigger className='[&_svg]:size-5!' />
                        <UserButton 
                            size={'icon'} 
                            additionalLinks={[
                                {
                                    label: "Back to Home",
                                    href: "/",
                                    icon: <Home className="size-4" />,
                                },
                            ]}
                        />
                    </header>
                    <main className='size-full flex-1 px-4 py-6 sm:px-6'>
                        {children}  
                    </main>
                    <footer className='bg-card h-10 border-t px-4 sm:px-6'>
                        <div className='border-card-foreground/10 h-full bg-[repeating-linear-gradient(45deg,color-mix(in_oklab,var(--card-foreground)10%,transparent),color-mix(in_oklab,var(--card-foreground)10%,transparent)_1px,var(--card)_2px,var(--card)_15px)]' />
                    </footer>
                </div>
            </SidebarProvider>
        </div>
    )
}

export default SidebarPage