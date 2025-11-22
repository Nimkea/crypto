import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { PageHeader } from '@/components/page-header';
import { getSession } from '@/lib/auth';

export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  return (
    <SidebarProvider>
      <div className="relative flex min-h-screen">
          <Sidebar className="border-r border-border/50">
            <MainNav />
          </Sidebar>
          <SidebarInset className="flex-1 flex flex-col">
            <PageHeader user={session} />
            <main className="flex-1 bg-background">
              {children}
            </main>
          </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
