import { MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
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
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground font-sans">
              Parchado profesional de gomas tubulares con parche Tiptop (lona) en distintos tamaños. Vulcanizado de cámaras para autos, micros, camionetas y volquetas. Parche caliente, parche frío y vulcanizado de calidad. Desde bicicletas hasta tractores.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground font-sans">
              Navegación
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Servicios", href: "#servicios" },
                { label: "Por qué Don Choco", href: "#nosotros" },
                { label: "Auxilio técnico", href: "#proceso" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary font-sans"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground font-sans">
              Contacto
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground font-sans">
                  Santa Cruz de la Sierra, Bolivia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href="https://wa.me/59169105312?text=Hola%20Don%20Choco%2C%20necesito%20auxilio%20con%20mi%20neum%C3%A1tico.%20Mi%20ubicaci%C3%B3n%20es%3A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary font-sans"
                >
                  WhatsApp: +591 69105312
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground font-sans">
                  L-V: 07:00 - 19:00 / Sábados: horario variable
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground font-sans">
            {"© 2026 Gomería Don Choco. Todos los derechos reservados. Santa Cruz, Bolivia."}
          </p>
        </div>
      </div>
    </footer>
  )
}
