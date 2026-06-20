import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Chatbot } from "../shared/Chatbot";
import { WhatsAppButton } from "../shared/WhatsAppButton";
import { RiGithubFill, RiLinkedinFill, RiTwitterXFill } from "react-icons/ri";

const NAV_LINKS = [
  { label: "Accueil", href: "/", type: "route" },
  { label: "Services", href: "#services", type: "anchor" },
  { label: "Process", href: "#process", type: "anchor" },
  { label: "Portfolio", href: "#portfolio", type: "anchor" },
  { label: "Vision", href: "#vision", type: "anchor" },
  { label: "Blog", href: "/blog", type: "route" },
  { label: "Contact", href: "#contact", type: "anchor" },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="w-6 h-5 flex flex-col justify-between cursor-pointer">
      <motion.span
        animate={open ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="block h-0.5 w-full bg-slate-900 rounded-full origin-center"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="block h-0.5 w-full bg-slate-900 rounded-full"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="block h-0.5 w-full bg-slate-900 rounded-full origin-center"
      />
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = (href: string, type: string) => {
    setMenuOpen(false);
    if (type === "anchor") {
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans text-slate-600 bg-white selection:bg-primary/20">
      {/* ── HEADER ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group" onClick={() => setMenuOpen(false)}>
            <img
              src="/logo.png"
              alt="ALPHA OMÉGA DIGITAL"
              className="h-20 w-auto object-contain transition-opacity group-hover:opacity-85"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            {NAV_LINKS.map((link) =>
              link.type === "route" ? (
                <Link key={link.label} href={link.href} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ) : (
                <a key={link.label} href={link.href} className="hover:text-primary transition-colors">
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/devis"
            className="hidden md:inline-flex bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm hover:shadow active:scale-95"
          >
            Réserver un appel
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 -mr-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </div>
      </header>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[80vw] max-w-sm bg-white shadow-2xl flex flex-col md:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 h-20 border-b border-slate-100">
                <Link href="/" onClick={() => setMenuOpen(false)}>
                  <img src="/logo.png" alt="ALPHA OMÉGA DIGITAL" className="h-14 w-auto object-contain" />
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label="Fermer"
                >
                  <HamburgerIcon open={true} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.3, ease: "easeOut" }}
                    >
                      {link.type === "route" ? (
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          onClick={() => handleNavClick(link.href, link.type)}
                          className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors"
                        >
                          {link.label}
                        </a>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Drawer footer CTA */}
              <div className="px-6 py-8 border-t border-slate-100 space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                >
                  <Link
                    href="/devis"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center w-full bg-primary text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-blue-700 transition-colors shadow-md"
                  >
                    Réserver un appel
                  </Link>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.48, duration: 0.3 }}
                  className="flex items-center justify-center gap-2 text-xs text-slate-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Disponible pour de nouveaux projets
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN ── */}
      <main className="flex-1 pt-20">
        {children}
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-50 border-t border-slate-200/50 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center mb-6">
                <img src="/logo.png" alt="ALPHA OMÉGA DIGITAL" className="h-16 w-auto object-contain" />
              </Link>
              <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">
                Ingénierie digitale haut de gamme. Chaque pixel est pensé avec intention pour élever votre entreprise.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors shadow-sm">
                  <RiGithubFill size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors shadow-sm">
                  <RiLinkedinFill size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors shadow-sm">
                  <RiTwitterXFill size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-6">Navigation</h4>
              <ul className="space-y-4 text-sm">
                <li><Link href="/" className="hover:text-primary transition-colors">Accueil</Link></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
                <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li>+229 01 67 72 80 61</li>
                <li>Alphaomegadigital35@gmail.com</li>
                <li>Cotonou, Bénin</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2025 ALPHA OMÉGA DIGITAL — Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-900 transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>

      <Chatbot />
      <WhatsAppButton />
    </div>
  );
}
