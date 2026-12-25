# Axionix — Sistema Operativo Empresarial

> **v3.2** · Automatiza y escala tu negocio con Axionix.

Axionix es una plataforma empresarial y sistema de Punto de Venta (POS) en la nube, diseñada para adaptarse desde comercios locales hasta operaciones corporativas. Tres divisiones unificadas bajo un mismo núcleo: autenticación, base de datos, permisos granulares y sincronización en tiempo real.

🌐 **[Ver demo en producción →](https://www.axionixco.com/index.html)**

---

## 📸 Vista previa

| Landing | POS | Proyectos |
|---|---|---|
| ![Landing](https://www.axionixco.com/index.html) | Sistema de punto de venta | Casos de éxito |

---

## 🏗️ Estructura del proyecto

axionix/

├── index.html          # Landing page principal

├── POS.html            # Página de producto — Axionix POINT POS

├── Proyectos.html      # Portafolio y casos de éxito

├── Energy.html         # Axionix Energy — paneles solares (instalación, reparación, mantenimiento)

├── home.css / home.js  # Estilos y animaciones por scroll del inicio
├── servicios.css      # Servicios: usa home.css, paquetes.css y proyectos.css, con las pantallas de ejemplo de Paquetes
├── menu.html          # Menú de servicios para mandar por link (/menu); oculto: no se enlaza desde el sitio
├── energy.css         # Energy: usa home.css, paquetes.css y servicios.css
├── barra.js           # Barra fija de Proyectos, Servicios y Energy
├── nav.js              # Menú del celular (inicio, paquetes, proyectos y servicios)
├── paquetes.css / .js  # Paquetes: cada giro como página de producto y "arma el tuyo"

├── hero-core.js        # Esfera 3D del inicio (Three.js)

├── pos.jsx             # Componente de la división POS

├── proyectos.css      # Proyectos: usa home.css y paquetes.css, con capturas reales en assets/proyectos

├── assets/             # Imágenes, íconos y recursos estáticos

└── uploads/            # Archivos subidos / multimedia

---

## 🧩 Divisiones del producto

### 01 · Axionix Core — SaaS
Automatización para negocios basados en servicio: clínicas, barberías, restaurantes y spas. Incluye agenda inteligente, expediente digital, flujos operativos y reportes en una sola vista.

### 02 · Axionix POINT — POS
Sistema de Punto de Venta ágil y hardware-friendly para refaccionarias, retail y tortillerías. Búsqueda instantánea, inventario multi-sucursal, facturación y cortes de caja en segundos.

### 03 · Enterprise — Proyectos a la medida
Desarrollo enterprise con equipo dedicado, SLA definido y roadmap compartido. Orientado a industria, refacciones y logística.

---

## ⚡ Métricas de plataforma

| Indicador | Valor |
|-----------|-------|
| Región | MX-CENTRAL |
| Tiempo de respuesta | < 2 horas hábiles |

---

## 🛠️ Stack tecnológico

- **Frontend:** HTML5, JSX / React (sin bundler, cargado vía CDN)
- **Deploy:** [Vercel](https://vercel.com) — CI/CD automático desde `main`
- **Lenguajes:** JavaScript (73.5%) · HTML (26.5%)
- **Casos de clientes:** Vercel · Netlify (edge)

---

## 🚀 Desarrollo local

Clona el repositorio e inicia un servidor local (no se requiere build step):

```bash
git clone https://github.com/rodrigost1455-hub/axionix.git
cd axionix

# Con cualquier servidor estático, por ejemplo:
npx serve .
# o
python -m http.server 3000
```

Luego abre `http://localhost:3000/index.html` en tu navegador.

---

## 📁 Páginas

| Ruta | Descripción |
|------|-------------|
| `/index.html` | Landing page — presentación del producto |
| `/POS.html` | Página de Axionix POINT POS |
| `/Proyectos.html` | Portafolio y casos de éxito |
| `/Energy.html` (`/energy`) | Axionix Energy — energía solar, misión y visión |

---

## 🤝 Clientes activos

- Tracto Partes La Curva
- Sir Domingo
- Clamatos JJ

Demos por giro (negocios de ejemplo): La Fornería, Casa Mañana, Café Origen.

---

## 📬 Contacto

| Canal | Detalle |
|-------|---------|
| WhatsApp | [+52 618 325 9452](https://wa.me/526183259452) |
| Email | axionix.mx@gmail.com |
| Ubicación | Durango, MX · Operando 24/7 |

---

## 📄 Licencia

© 2026 Axionix · Durango, MX. Todos los derechos reservados.  
[Privacidad](https://www.axionixco.com) · [Términos](https://www.axionixco.com) · [Estado del sistema](https://www.axionixco.com)
