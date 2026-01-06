const footerLinks = {
  services: [
    { name: "Medicina Preventiva", href: "#services" },
    { name: "Enfermedades Crónicas", href: "#services" },
    { name: "Medicina Familiar", href: "#services" },
    { name: "Salud Mental", href: "#services" },
    { name: "Laboratorio", href: "#services" },
    { name: "Telemedicina", href: "#services" },
  ],
  quickLinks: [
    { name: "Sobre el Dr. García", href: "#about" },
    { name: "Testimonios", href: "#testimonials" },
    { name: "Agendar Cita", href: "#contact" },
    { name: "Información de Seguros", href: "#" },
    { name: "Portal de Pacientes", href: "#" },
  ],
  legal: [
    { name: "Aviso de Privacidad", href: "#" },
    { name: "Términos de Servicio", href: "#" },
    { name: "Derechos del Paciente", href: "#" },
    { name: "Accesibilidad", href: "#" },
  ],
};

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C8.396 0 7.989.015 6.756.072 5.526.13 4.664.333 3.912.63c-.787.309-1.453.72-2.117 1.384-.664.664-1.075 1.33-1.384 2.117-.297.752-.5 1.614-.558 2.844C-.015 8.013 0 8.42 0 12.042c0 3.621.015 4.028.072 5.26.058 1.231.261 2.093.558 2.845.309.787.72 1.453 1.384 2.117.664.664 1.33 1.075 2.117 1.384.752.297 1.614.5 2.844.558 1.233.058 1.64.072 5.26.072 3.621 0 4.028-.015 5.26-.072 1.231-.058 2.093-.261 2.845-.558.787-.309 1.453-.72 2.117-1.384.664-.664 1.075-1.33 1.384-2.117.297-.752.5-1.614.558-2.844.058-1.233.072-1.64.072-5.26 0-3.621-.015-4.028-.072-5.26-.058-1.231-.261-2.093-.558-2.845-.309-.787-.72-1.453-1.384-2.117C21.17 1.35 20.504.938 19.717.63c-.752-.297-1.614-.5-2.845-.558C15.639.015 15.232 0 11.612 0h.405zm-.405 2.163c3.561 0 3.983.014 5.39.069 1.3.059 2.007.276 2.477.458.622.242.966.531 1.389.954.423.423.712.767.954 1.389.182.47.399 1.177.458 2.477.055 1.407.069 1.829.069 5.39s-.014 3.983-.069 5.39c-.059 1.3-.276 2.007-.458 2.477-.242.622-.531.966-.954 1.389-.423.423-.767.712-1.389.954-.47.182-1.177.399-2.477.458-1.407.055-1.829.069-5.39.069s-3.983-.014-5.39-.069c-1.3-.059-2.007-.276-2.477-.458-.622-.242-.966-.531-1.389-.954-.423-.423-.712-.767-.954-1.389-.182-.47-.399-1.177-.458-2.477-.055-1.407-.069-1.829-.069-5.39s.014-3.983.069-5.39c.059-1.3.276-2.007.458-2.477.242-.622.531-.966.954-1.389.423-.423.767-.712 1.389-.954.47-.182 1.177-.399 2.477-.458 1.407-.055 1.829-.069 5.39-.069zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <span className="font-bold text-xl text-white">Dr. García</span>
            </a>
            <p className="text-gray-400 mb-6 max-w-sm">
              Brindando atención médica compasiva e integral para ti y tu
              familia. Experimenta la medicina moderna con un toque humano.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Servicios</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Consultorio Dr. García. Todos los
            derechos reservados.
          </p>
          <p className="text-gray-500 text-sm">
            Hecho con dedicación para tu salud
          </p>
        </div>
      </div>
    </footer>
  );
}
