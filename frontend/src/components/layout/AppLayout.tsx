import { Sidebar, SidebarContent, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from './Header';
import { NavMenu } from '../navigation/NavMenu';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <Sidebar>
          <SidebarContent className="flex flex-col">
            <div className="p-6">
              <h2 className="text-lg font-semibold">Navigation</h2>
            </div>
            <NavMenu />
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};