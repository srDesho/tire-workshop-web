import { motion } from "framer-motion"
import { Zap, Wrench, MapPin } from "lucide-react"

const trustPoints = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Atención Rápida en Avenida",
    description: "Estamos ubicados estratégicamente para que llegues sin vueltas ni demoras. Te atendemos rápido para que sigas tu camino.",
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: "Materiales de Calidad",
    description: "Trabajamos con parche Tiptop (lona), parche frío, parche caliente y vulcanizado profesional. Materiales que garantizan durabilidad y seguridad en cada reparación.",
  },
  {
    icon: <MapPin className="h-5 w-5" />,
    title: "Auxilio Técnico vía WhatsApp",
    description: "¿No podés moverte? Mandanos tu ubicación por WhatsApp y vamos a donde estés. Te asistimos en el lugar o traemos tu goma al taller.",
  },
]

const imageVariants = {
  hidden: { opacity: 0, x: -60, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

const contentVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const pointVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: 0.3 + i * 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export function TrustSection() {
  return (
    <section id="nosotros" className="relative py-24 lg:py-32">
      {/* Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 max-w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#262626]"
          >
            <img
              src="/images/vulcanizado.jpg"
              alt="Vulcanizado de cámaras en la gomería Don Choco"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 to-transparent" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#0a0a0a]/70 px-3 py-1.5 backdrop-blur-md sm:px-4 sm:py-2">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-[11px] font-medium text-[#e2e8f0] sm:text-xs font-sans">
                  L-V 07:00-19:00 / S horario variable
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              variants={contentVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span className="mb-3 inline-block text-sm font-medium tracking-wider text-primary uppercase font-sans">
                Por qué Don Choco
              </span>
              <h2
                className="text-2xl font-bold tracking-tight text-[#e2e8f0] sm:text-3xl md:text-4xl font-sans"
                style={{ textWrap: 'balance' }}
              >
                {"Más que una gomería, tu aliado en la ruta"}
              </h2>
              <p
                className="mt-4 leading-relaxed text-[#94a3b8] font-sans"
                style={{ textWrap: 'pretty' }}
              >
                Con +20 años de experiencia en Santa Cruz, Don Choco se ha ganado la confianza de ciclistas, transportistas y agricultores. Reparamos gomas tubulares con parche Tiptop (lona), parche frío, parche caliente y realizamos vulcanizado profesional de cámaras para todo tipo de vehículos. Rapidez, honestidad y trabajo bien hecho.
              </p>
            </motion.div>

            <div className="mt-10 flex flex-col gap-6">
              {trustPoints.map((point, i) => (
                <motion.div
                  key={point.title}
                  custom={i}
                  variants={pointVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  className="flex gap-4 cursor-default"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#1a1a1a] text-primary">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#e2e8f0] font-sans">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#94a3b8] font-sans">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
