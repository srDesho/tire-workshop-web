import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/Button"

const WHATSAPP_URL =
  "https://wa.me/59169105312?text=Hola%20Don%20Choco%2C%20necesito%20auxilio%20con%20mi%20neum%C3%A1tico.%20Mi%20ubicaci%C3%B3n%20es%3A"

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
]

function useIsOpen() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const check = () => {
      const now = new Date()
      const day = now.getDay()
      const hours = now.getHours()
      const minutes = now.getMinutes()
      const totalMinutes = hours * 60 + minutes
      const open = day >= 1 && day <= 6 && totalMinutes >= 400 && totalMinutes <= 1140
      setIsOpen(open)
    }
    check()
    const interval = setInterval(check, 60000)
    return () => clearInterval(interval)
  }, [])

  return isOpen
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isOpen = useIsOpen()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center">
                <img 
                  src="/icon.png" 
                  alt="Don Choco Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
          <span className="text-lg font-bold tracking-tight text-foreground font-sans">
            {"Don "}<span className="text-primary">Choco</span>
          </span>
        </a>

        {/* Desktop nav + status */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary font-sans"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop right: schedule + CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1.5 backdrop-blur-sm">
            <span
              className={`h-2 w-2 rounded-full ${
                isOpen ? "bg-green-500 animate-pulse" : "bg-muted-foreground"
              }`}
            />
            <span className="text-xs text-muted-foreground font-sans">
              {isOpen ? "Abierto ahora" : "Cerrado"}
            </span>
            <Clock className="h-3 w-3 text-muted-foreground" />
          </div>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 font-sans">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-4 w-4" />
              Pedir Auxilio
            </a>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-foreground md:hidden"
          aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-6 sm:px-6">
              {/* Open status mobile */}
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOpen ? "bg-green-500 animate-pulse" : "bg-muted-foreground"
                  }`}
                />
                <span className="text-xs text-muted-foreground font-sans">
                  {isOpen ? "Abierto ahora" : "Cerrado"} &middot; L-V 07:00-19:00 / S horario variable
                </span>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary font-sans"
                >
                  {link.label}
                </a>
              ))}
              <Button asChild className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-sans">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <Phone className="mr-2 h-4 w-4" />
                  Pedir Auxilio por WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
