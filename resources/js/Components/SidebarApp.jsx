// import { Sidebar } from 'lucide-react'
import { Label } from './ui/label'
import { List ,UserRound,LayoutDashboard,LogOut} from 'lucide-react'
import { Tooltip,TooltipContent,TooltipTrigger } from './ui/tooltip'
import {
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar"
// import Dashboard from '@/Pages/Dashboard'

import React from 'react'

export const SidebarApp = () => {
  return (
    <div>
        <Sidebar collapsible='icon'>
            <SidebarHeader>
              <div className="flex items-center">
    <SidebarTrigger>
      <List className="h-5 w-5" />
    </SidebarTrigger>

    <Label className="ml-2 group-data-[collapsible=icon]:hidden">
      PRUEBA UNO
    </Label>
  </div>
              
              {/* <Label>PRUEBA UNO</Label>   */}
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    <SidebarGroupContent>


                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild>
                              < a href={route('dashboard')}>
                              <Tooltip>
                                <TooltipTrigger render={  
                                  <LayoutDashboard className='h-4 w-4'/>
                                }/>
                                <TooltipContent side='right'>Dashboard</TooltipContent>
                              </Tooltip>
                                      <span className='group-data-[collapsible=icon]:hidden'>Dashboard</span>
                              </a>
                </SidebarMenuButton>
                        </SidebarMenuItem>


                        <SidebarMenuItem>
                            <SidebarMenuButton asChild>
                              < a href={route('usuarios')}>
                              <Tooltip>
                                <TooltipTrigger render={  
                                  <UserRound className='h-4 w-4'/>
                                }/>
                                <TooltipContent side='right'>Usuarios</TooltipContent>
                              </Tooltip>
                                      <span className='group-data-[collapsible=icon]:hidden'>Usuarios</span>
                              </a>
                </SidebarMenuButton>
                        </SidebarMenuItem>

                    </SidebarMenu>
                     </SidebarGroupContent>

                </SidebarGroup>


            </SidebarContent>

                  <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>

              <Tooltip>
                <TooltipTrigger render = {<LogOut className='h-4 w-4 text-[#e31616]' />}/>
                <TooltipContent side='right'>Cerrar Sesión</TooltipContent>
              </Tooltip>                    
                <span className='group-data-[collapsible=icon]:hidden'>Cerrar sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
        </Sidebar>

    </div>
  )
}


export default SidebarApp;