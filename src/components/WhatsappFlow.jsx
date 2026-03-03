import { motion } from "framer-motion"
import { MessageCircle, MapPin, Wrench, Phone } from "lucide-react"
import { Button } from "@/components/ui/Button"

const WHATSAPP_URL =
  "https://wa.me/59169105312?text=Hola%20Don%20Choco%2C%20necesito%20auxilio%20con%20mi%20neum%C3%A1tico.%20Mi%20ubicaci%C3%B3n%20es%3A"

const steps = [
  {
    number: "01",
    icon: <MessageCircle className="h-6 w-6" />,
    title: "Escribinos por WhatsApp",
    description:
      "Mandanos un mensaje contándonos que problema tienes y en qué vehículo. Así de simple.",
  },
  {
    number: "02",
    icon: <MapPin className="h-6 w-6" />,
    title: "Comparte tu ubicación",
    description:
      "No puedes moverte? Comparti tu ubicación y te decimos cuánto tardamos en llegar.",
  },
  {
    number: "03",
    icon: <Wrench className="h-6 w-6" />,
    title: "Te devolvemos a la ruta",
    description: "Elige la opción que mejor te ayude:\n\n• Llevamos una goma auxiliar y te la cambiamos.\n• Traemos tu goma dañada, la reparamos y volvemos a instalarla.\n• Recogemos tu goma, la parchamos acá y la regresamos.",
  },
]

const stepVariants = {
  hidden: (i) => ({
    opacity: 0,
    x: i % 2 === 0 ? -40 : 40,
    y: 20,
  }),
  visible: (i) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
}

export function WhatsappFlow() {
  return (
    <section id="proceso" className="relative py-24 lg:py-32">
      {/* Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 max-w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-wider text-primary uppercase font-sans">
            Auxilio Técnico
          </span>
          <h2
            className="text-2xl font-bold tracking-tight text-[#e2e8f0] sm:text-3xl md:text-4xl lg:text-5xl font-sans"
            style={{ textWrap: 'balance' }}
          >
            Auxilio en 3 pasos
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-[#94a3b8] font-sans leading-relaxed"
            style={{ textWrap: 'pretty' }}
          >
            ¿Te quedaste en el camino? Don Choco te resuelve rápido y sin complicaciones.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative mx-auto max-w-4xl">
          {/* Animated connecting line - desktop only */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="absolute left-6 top-0 hidden h-full w-px origin-top bg-gradient-to-b from-primary/40 via-primary/20 to-transparent md:left-1/2 md:block"
          />

          <div className="flex flex-col gap-8 sm:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className={`relative flex flex-col items-start gap-4 sm:gap-6 md:flex-row md:items-center ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Card */}
                <div className="w-full flex-1">
                  <motion.div
                    whileHover={{
                      y: -4,
                      borderColor: "rgba(249, 115, 22, 0.4)",
                      transition: { duration: 0.25 },
                    }}
                    className="group relative overflow-hidden rounded-xl border border-[#262626] bg-[#141414]/60 p-5 backdrop-blur-md sm:p-6"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative z-10">
                      <span className="mb-1 block text-xs font-semibold tracking-wider text-primary font-mono">
                        PASO {step.number}
                      </span>
                      <h3 className="mb-2 text-lg font-bold text-[#e2e8f0] sm:text-xl font-sans">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#94a3b8] font-sans whitespace-pre-line">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Center Icon with pulse */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.2 + 0.3,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-[#0a0a0a] text-primary"
                >
                  <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
                  {step.icon}
                </motion.div>

                {/* Spacer - desktop only */}
                <div className="hidden w-full flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 text-center"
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
        </motion.div>
      </div>
    </section>
  )
}
