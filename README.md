# La Visión TV — Sitio web de noticias

Sitio web de noticias para **La Visión TV** (Ecuador), con un enfoque moderno
estilo *Deutsche Welle*: portada con titulares en vivo, sección **Nacional**,
sección **Internacional**, página de **Redes Sociales** con los últimos posts
embebidos, y espacios para **patrocinadores** en cada página.

Está hecho con **HTML, CSS y JavaScript puros** (sin frameworks ni build), por
lo que funciona directamente en el hosting de **HostGator** y se actualiza solo
cada vez que haces un *commit* en GitHub.

---

## 📁 Estructura del proyecto

```
.
├── index.html              # Portada / Inicio
├── nacional.html           # Noticias Nacionales (Ecuador)
├── internacional.html      # Noticias Internacionales (Mundo)
├── redes-sociales.html     # Últimos posts de Facebook, TikTok, Instagram y YouTube
├── css/styles.css          # Estilos (azul marino + destellos celestes)
├── js/main.js              # Menú móvil y pequeñas interacciones
├── assets/                 # Logo y favicon (SVG)
├── .htaccess               # Configuración de Apache (caché, compresión)
├── robots.txt / sitemap.xml
└── .github/workflows/deploy.yml   # Despliegue automático a HostGator
```

---

## 🔗 Redes sociales conectadas

- **Facebook:** https://www.facebook.com/lavisiontvec  → se muestra la línea de tiempo en vivo
- **TikTok:** https://www.tiktok.com/@lavisionec  → se muestran los últimos videos
- **Instagram:** https://www.instagram.com/lavisiontvec/
- **YouTube:** https://www.youtube.com/@lavisiontvec

> La línea de tiempo de Facebook y los videos de TikTok se actualizan solos:
> muestran siempre **tus publicaciones más recientes** sin tener que editar nada.

---

## 🚀 Conectar GitHub con HostGator (despliegue automático)

Cada vez que subas un *commit* a la rama **`main`**, GitHub publicará los
archivos en tu hosting por FTP de forma automática.

### Paso 1 — Consigue tus datos FTP en HostGator
En el **cPanel** de HostGator entra a **Archivos → Cuentas FTP** (o usa la
cuenta FTP principal). Anota:

- **Servidor (host):** normalmente `ftp.tudominio.com` o la IP del servidor.
- **Usuario FTP**
- **Contraseña FTP**

### Paso 2 — Guarda esos datos como *Secrets* en GitHub
En tu repositorio de GitHub:
**Settings → Secrets and variables → Actions → New repository secret**, y crea:

| Nombre del secret | Valor |
|-------------------|-------|
| `FTP_SERVER`      | `ftp.tudominio.com` |
| `FTP_USERNAME`    | tu usuario FTP |
| `FTP_PASSWORD`    | tu contraseña FTP |

### Paso 3 — Revisa la carpeta de destino
En `.github/workflows/deploy.yml`, la opción `server-dir` indica dónde se
publican los archivos:

- Dominio principal → `public_html/`
- Subdominio → `public_html/nombre-del-subdominio/`

### Paso 4 — ¡Listo!
Haz cualquier cambio, súbelo a `main` y el sitio se actualiza solo. También
puedes lanzar el despliegue a mano desde la pestaña **Actions** del repositorio
(botón *Run workflow*).

> **Alternativa sin GitHub Actions:** HostGator también ofrece **Git Version
> Control** en cPanel. Puedes clonar este repositorio ahí y hacer *Pull/Deploy*
> desde el panel. El método con GitHub Actions (arriba) es más automático.

---

## ✏️ Cómo editar las noticias

Las noticias están escritas directamente en el HTML para que carguen rápido y
posicionen bien en Google. Para cambiar una nota:

1. Abre `nacional.html` o `internacional.html`.
2. Busca un bloque `<article class="card"> … </article>`.
3. Cambia el **título** (`<h3>`), el **resumen** (`<p>`), la **fecha** y la imagen.
4. Guarda, haz *commit* y *push*. El sitio se actualiza solo.

### Sobre las imágenes
Las imágenes de ejemplo usan un servicio de fotos libres por palabra clave
(`loremflickr.com`) para que el sitio se vea con **imágenes reales** desde el
primer momento. Para usar tus **propias fotos**:

1. Sube tus imágenes a la carpeta `assets/` (por ejemplo `assets/noticia1.jpg`).
2. Reemplaza la URL del `<img src="...">` por `assets/noticia1.jpg`.

---

## 🎨 Identidad visual

- **Azul marino** `#0a2a5e` (color principal de la marca)
- **Celeste** `#2f9fe6` / `#4aa9ec` (destellos y acentos)
- Tipografías: *Archivo* (titulares) e *Inter* (texto), vía Google Fonts.

---

## 🖥️ Ver el sitio en tu computadora

Solo abre `index.html` en el navegador, o levanta un servidor local:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```
