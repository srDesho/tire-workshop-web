import { motion } from "framer-motion"
import { Phone, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/Button"

const WHATSAPP_URL =
  "https://wa.me/59169105312?text=Hola%20Don%20Choco%2C%20necesito%20auxilio%20con%20mi%20neum%C3%A1tico.%20Mi%20ubicaci%C3%B3n%20es%3A"

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background Image with parallax-like zoom */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-tire.jpeg"
          alt="Taller de gomería Don Choco en Santa Cruz, Bolivia"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlay layers */}
      <div className="absolute inset-0 bg-[#0a0a0a]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-[#0a0a0a]/70" />

      {/* Warm glow accent */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary/[0.08] blur-[120px]"
      />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6"
      >
        <motion.div variants={fadeUp}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#141414]/70 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-[#94a3b8] font-sans">
              {"Sobre la avenida \u00b7 Santa Cruz, Bolivia"}
            </span>
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold leading-tight tracking-tight text-[#e2e8f0] sm:text-5xl md:text-6xl lg:text-7xl font-sans"
          style={{ textWrap: 'balance' }}
        >
          {"Gomer\u00eda "}
          <motion.span
            className="text-primary inline-block"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Don Choco
          </motion.span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#94a3b8] font-sans"
          style={{ textWrap: 'pretty' }}
        >
          {"Reparación profesional de neumáticos y vulcanizado de cámaras. Desde bicicletas hasta tractores, te devolvemos a la ruta con seguridad y calidad."}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 font-sans shadow-[0_0_30px_rgba(249,115,22,0.3)]"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-5 w-5" />
              Pedir Auxilio por WhatsApp
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[#262626] text-[#e2e8f0] hover:bg-[#1a1a1a] hover:text-[#e2e8f0] text-base px-8 py-6 font-sans"
          >
            <a href="#servicios">Ver Servicios</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-20"
        >
          <a
            href="#servicios"
            className="inline-flex flex-col items-center gap-1 text-[#94a3b8] transition-colors hover:text-primary"
            aria-label="Ver servicios"
          >
            <span className="text-xs font-sans">Descubre nuestros servicios</span>
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
