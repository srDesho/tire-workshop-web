import { motion } from "framer-motion"
import { Car, Bus, Tractor, Flame } from "lucide-react"

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

function ServiceCard({ icon, title, description, className = "", delay = 0 }) {
  return (
    <motion.div
      custom={delay}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{
        y: -8,
        borderColor: "rgba(249, 115, 22, 0.4)",
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className={`group relative overflow-hidden rounded-xl border border-[#262626] bg-[#141414]/60 p-6 backdrop-blur-md sm:p-8 ${className}`}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 h-20 w-20 translate-x-8 -translate-y-8 rounded-full bg-primary/5 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        <motion.div
          whileHover={{ rotate: 5, scale: 1.1 }}
          transition={{ duration: 0.3 }}
          className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#262626] bg-[#1a1a1a] text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10"
        >
          {icon}
        </motion.div>
        <h3 className="mb-3 text-lg font-semibold text-[#e2e8f0] sm:text-xl font-sans">{title}</h3>
        <p className="text-sm leading-relaxed text-[#94a3b8] font-sans">{description}</p>
      </div>
    </motion.div>
  )
}

const services = [
  {
    icon: <Car className="h-6 w-6" />,
    title: "Parchado de Gomas Tubulares y con Cámaras",
    description:
      "Reparamos gomas de bicicletas, carretillas y autos con parche frío, parche caliente y Tiptop. Trabajo limpio y duradero para que vuelvas a rodar.",
  },
  {
    icon: <Flame className="h-6 w-6" />,
    title: "Vulcanizado de Cámaras y Gomas Tubulares",
    description:
      "Realizamos vulcanizado profesional de cámaras para todo tipo de vehículos, desde autos pequeños hasta camionetas. También vulcanizamos gomas tubulares, especialmente de autos, garantizando una reparación profunda que extiende su vida útil. Calor y presión controlada para un resultado seguro y duradero.",
  },
  {
    icon: <Bus className="h-6 w-6" />,
    title: "Transporte Público y Pesado",
    description:
      "Servicio de parchado profesional para micros, camionetas y volquetas. Parches de alta resistencia para los vehículos que más trabajan en la ruta.",
  },
  {
    icon: <Tractor className="h-6 w-6" />,
    title: "Maquinaria Pesada y Agrícola",
    description:
      "Reparación experta de gomas de tractor y maquinaria agrícola. Estamos preparados para los neumáticos más exigentes del campo cruceño.",
  },
]

export function ServicesGrid() {
  return (
    <section id="servicios" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.15em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-3 inline-block text-sm font-medium text-primary uppercase font-sans"
          >
            Nuestros Servicios
          </motion.span>
          <h2
            className="text-2xl font-bold tracking-tight text-[#e2e8f0] sm:text-3xl md:text-4xl lg:text-5xl font-sans"
            style={{ textWrap: 'balance' }}
          >
            Parchado y vulcanizado para cada necesidad
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-[#94a3b8] font-sans leading-relaxed"
            style={{ textWrap: 'pretty' }}
          >
            Desde la bicicleta de tu hijo hasta el tractor de tu campo. Usamos parche Tiptop (lona), parche frio, parche caliente y vulcanizado profesional de cámaras. Todo tipo de vehículos, todo tipo de reparaciones.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={services[0].icon}
            title={services[0].title}
            description={services[0].description}
            className="sm:col-span-2 lg:col-span-2"
            delay={0}
          />
          <ServiceCard
            icon={services[1].icon}
            title={services[1].title}
            description={services[1].description}
            className="sm:col-span-2 lg:col-span-1 lg:row-span-2"
            delay={0.1}
          />
          <ServiceCard
            icon={services[2].icon}
            title={services[2].title}
            description={services[2].description}
            delay={0.2}
          />
          <ServiceCard
            icon={services[3].icon}
            title={services[3].title}
            description={services[3].description}
            delay={0.3}
          />
        </div>
      </div>
    </section>
  )
}
