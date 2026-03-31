"use client";
import React from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

const menu = [
  { nombre: "Tacos de Brasa", desc: "Carne ahumada, pico de gallo, cilantro", precio: "$120", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80" },
  { nombre: "Ensalada de la Casa", desc: "Verduras frescas, aderezo de limón", precio: "$95", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80" },
  { nombre: "Burger Especial", desc: "Doble carne, queso manchego, jalapeño", precio: "$145", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
  { nombre: "Quesadillas", desc: "Queso fundido, champiñones, epazote", precio: "$105", img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&q=80" },
  { nombre: "Ceviche Fresco", desc: "Camarón, limón, chile, pepino", precio: "$130", img: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400&q=80" },
  { nombre: "Lava Cake", desc: "Pastel de chocolate con helado de vainilla", precio: "$85", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80" },
];

const galeria = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&q=80",
  "https://images.unsplash.com/photo-1482275548304-a58859dc31b7?w=600&q=80",
];

const resenas = [
  { nombre: "Ana G.", texto: "Increíble experiencia, los tacos de brasa son únicos. Volveré pronto.", estrellas: 5 },
  { nombre: "Carlos M.", texto: "Ambiente muy agradable y el servicio excelente. La burger es de otro nivel.", estrellas: 5 },
  { nombre: "Sofía R.", texto: "El ceviche fresco es espectacular, muy buena relación precio-calidad.", estrellas: 4 },
];

const promociones = [
  { titulo: "2x1 en tacos", desc: "Todos los martes de 2pm a 6pm", badge: "MARTES" },
  { titulo: "Menú del día", desc: "Plato fuerte + agua + postre por $149", badge: "DIARIO" },
  { titulo: "Happy Hour", desc: "Bebidas al 50% de 5pm a 7pm", badge: "VIERNES" },
];

const navLinks = ["#menu", "#promociones", "#galeria", "#reservar", "#ubicacion"];
const navLabels = ["Menú", "Promociones", "Galería", "Reservar", "Ubicación"];

export default function Home() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)", color: "var(--color-text-primary)" }}>

      {/* NAVBAR */}
      <nav style={{ backgroundColor: "var(--color-bg)", borderBottom: "1px solid var(--color-border)" }} className="sticky top-0 z-10 px-6 py-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-medium tracking-widest">BRASA & CO.</span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {/* Botón hamburguesa solo en móvil */}
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ border: "1px solid var(--color-border)" }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div style={{ width: 18, height: 2, backgroundColor: "var(--color-text-primary)", marginBottom: 4 }} />
              <div style={{ width: 18, height: 2, backgroundColor: "var(--color-text-primary)", marginBottom: 4 }} />
              <div style={{ width: 18, height: 2, backgroundColor: "var(--color-text-primary)" }} />
            </button>
            {/* Links en desktop */}
            <div className="hidden md:flex gap-6 text-sm" style={{ color: "var(--color-text-muted)" }}>
              {navLabels.map((label, i) => (
                <a key={label} href={navLinks[i]} style={{ color: "var(--color-text-muted)" }}>{label}</a>
              ))}
            </div>
          </div>
        </div>
        {/* Menú desplegable en móvil */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pt-4 pb-2 text-sm" style={{ color: "var(--color-text-muted)", borderTop: "1px solid var(--color-border)", marginTop: 12 }}>
            {navLabels.map((label, i) => (
              <a key={label} href={navLinks[i]} style={{ color: "var(--color-text-muted)" }} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative flex items-center justify-center text-white text-center" style={{ height: "clamp(300px, 60vw, 500px)" }}>
        <Image src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80" alt="Restaurante" fill sizes="100vw" className="object-cover brightness-50" />
        <div className="relative z-10 px-6">
          <p className="text-xs tracking-widest text-gray-300 mb-3">COCINA CASUAL · MODERNA</p>
          <h1 className="font-medium mb-4" style={{ fontSize: "clamp(28px, 6vw, 48px)" }}>Sabor que conecta</h1>
          <p className="text-gray-300 mb-8" style={{ fontSize: "clamp(14px, 3vw, 18px)" }}>Platillos frescos, ambiente relajado y buena vibra</p>
          <a href="#menu" style={{ backgroundColor: "var(--color-accent)" }} className="text-white px-8 py-3 rounded-lg text-sm">Ver menú</a>
        </div>
      </section>

      {/* PROMOCIONES */}
      <section id="promociones" className="px-6 py-14" style={{ backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-text-muted)" }}>OFERTAS</p>
          <h2 className="text-2xl font-medium mb-8">Promociones especiales</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {promociones.map((promo) => (
              <div key={promo.titulo} style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)" }} className="rounded-2xl p-6">
                <span style={{ backgroundColor: "var(--color-accent)" }} className="text-xs text-white px-3 py-1 rounded-full">{promo.badge}</span>
                <p className="font-medium text-lg mt-4 mb-2">{promo.titulo}</p>
                <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>{promo.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENÚ */}
      <section id="menu" className="px-6 py-14">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-text-muted)" }}>MENÚ</p>
          <h2 className="text-2xl font-medium mb-8">Nuestros platillos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {menu.map((item) => (
              <div key={item.nombre} style={{ border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-card)" }} className="rounded-2xl overflow-hidden">
                <div className="relative h-48">
                  <Image src={item.img} alt={item.nombre} fill sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="font-medium mb-1">{item.nombre}</p>
                  <p className="text-sm mb-3" style={{ color: "var(--color-text-muted)" }}>{item.desc}</p>
                  <p className="font-medium" style={{ color: "var(--color-accent)" }}>{item.precio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="px-6 py-14" style={{ backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-text-muted)" }}>FOTOS</p>
          <h2 className="text-2xl font-medium mb-8">Galería</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galeria.map((foto, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(120px, 30vw, 200px)" }}>
                <Image src={foto} alt={`Foto ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEÑAS */}
      <section className="px-6 py-14">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-text-muted)" }}>OPINIONES</p>
          <h2 className="text-2xl font-medium mb-8">Lo que dicen nuestros clientes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {resenas.map((r) => (
              <div key={r.nombre} style={{ border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-card)" }} className="rounded-2xl p-6">
                <p className="mb-3" style={{ color: "var(--color-accent)" }}>{"★".repeat(r.estrellas)}{"☆".repeat(5 - r.estrellas)}</p>
                <p className="text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>"{r.texto}"</p>
                <p className="font-medium text-sm">{r.nombre}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVACIONES */}
      <section id="reservar" className="px-6 py-14" style={{ backgroundColor: "#111111", color: "#ffffff" }}>
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs tracking-widest text-gray-400 mb-2">MESA</p>
          <h2 className="text-2xl font-medium mb-8">Reserva tu mesa</h2>
          <div className="flex flex-col gap-4 text-left">
            <input type="text" placeholder="Tu nombre" style={{ backgroundColor: "#222222", border: "1px solid #444", color: "#ffffff" }} className="rounded-xl px-4 py-3 placeholder-gray-500 focus:outline-none w-full" />
            <input type="tel" placeholder="Teléfono" style={{ backgroundColor: "#222222", border: "1px solid #444", color: "#ffffff" }} className="rounded-xl px-4 py-3 placeholder-gray-500 focus:outline-none w-full" />
            <input type="date" style={{ backgroundColor: "#222222", border: "1px solid #444", color: "#ffffff" }} className="rounded-xl px-4 py-3 focus:outline-none w-full" />
            <select style={{ backgroundColor: "#222222", border: "1px solid #444", color: "#ffffff" }} className="rounded-xl px-4 py-3 focus:outline-none w-full">
              <option>1 persona</option>
              <option>2 personas</option>
              <option>3-4 personas</option>
              <option>5 o más personas</option>
            </select>
            <a href="https://wa.me/528001234567" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--color-accent)" }} className="text-white text-center py-3 rounded-xl w-full">Confirmar reservación por WhatsApp</a>
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section id="ubicacion" className="px-6 py-14" style={{ backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-text-muted)" }}>UBICACIÓN</p>
          <h2 className="text-2xl font-medium mb-8">¿Dónde estamos?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="font-medium text-lg mb-2">Brasa & Co. — Saltillo</p>
              <p className="mb-1">Av. Venustiano Carranza 450, Col. Centro</p>
              <p className="mb-1">Saltillo, Coahuila</p>
              <p className="mb-6">Lun–Dom: 12:00 – 22:00</p>
              <a href="https://wa.me/528001234567" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--color-whatsapp)" }} className="inline-flex items-center gap-2 text-white px-8 py-3 rounded-xl text-sm w-full justify-center md:w-auto">Pedir por WhatsApp</a>
            </div>
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(200px, 40vw, 260px)" }}>
              <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80" alt="Interior del restaurante" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#111111", color: "#aaaaaa" }} className="px-6 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-medium tracking-widest mb-3" style={{ color: "#ffffff" }}>BRASA & CO.</p>
            <p className="text-sm">Cocina casual moderna en el corazón de Saltillo.</p>
          </div>
          <div>
            <p className="font-medium mb-3" style={{ color: "#ffffff" }}>Horarios</p>
            <p className="text-sm">Lunes a Viernes: 12:00 – 22:00</p>
            <p className="text-sm">Sábado y Domingo: 11:00 – 23:00</p>
          </div>
          <div>
            <p className="font-medium mb-3" style={{ color: "#ffffff" }}>Redes sociales</p>
            <div className="flex gap-4 text-sm">
              <a href="#" style={{ color: "#aaaaaa" }}>Instagram</a>
              <a href="#" style={{ color: "#aaaaaa" }}>Facebook</a>
              <a href="#" style={{ color: "#aaaaaa" }}>TikTok</a>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto border-t border-neutral-800 pt-6 text-xs text-center">
          © 2025 Brasa & Co. — Todos los derechos reservados para ivan
        </div>
      </footer>

    </main>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  if (!mounted) return (
    <button style={{ border: "1px solid var(--color-border)", color: "var(--color-text-muted)" }} className="rounded-lg px-3 py-1 text-xs">
      🌙 Oscuro
    </button>
  );

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      style={{ border: "1px solid var(--color-border)", color: "var(--color-text-muted)" }}
      className="rounded-lg px-3 py-1 text-xs transition-colors"
    >
      {theme === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}