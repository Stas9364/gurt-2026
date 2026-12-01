import { Header } from "./Header";
import { Footer } from "./Footer";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageWrapperProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageWrapper({ children, breadcrumbs }: PageWrapperProps) {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16">
        {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
        {children}
      </main>
      <Footer />
    </>
  );
}
