import { Toaster as Sonner } from "@/components/ui/sonner";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { ROUTE_PATHS } from "@/lib/index";
import { Layout } from "@/components/Layout";
import { CartDrawer } from "@/components/CartDrawer";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Shop from "@/pages/Shop";
import Blog from "@/pages/Blog";
import BlogDetail from "@/pages/BlogDetail";
import About from "@/pages/About";

function ScrollToTop(): null {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Layout onCartClick={() => setCartOpen(true)}>
        <ScrollToTop />
        <Routes>
          <Route path={ROUTE_PATHS.HOME} element={<Home />} />
          <Route path={ROUTE_PATHS.SERVICES} element={<Services />} />
          <Route path={ROUTE_PATHS.SHOP} element={<Shop />} />
          <Route path={ROUTE_PATHS.BLOG} element={<Blog />} />
          <Route path={ROUTE_PATHS.BLOG_DETAIL} element={<BlogDetail />} />
          <Route path={ROUTE_PATHS.ABOUT} element={<About />} />
        </Routes>
      </Layout>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}

const App = () => (
  <>
    <Sonner />
    <HashRouter>
      <AppContent />
    </HashRouter>
  </>
);

export default App;
