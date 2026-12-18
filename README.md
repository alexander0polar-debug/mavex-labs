# Mavex Labs — Sitio Web Corporativo (3D Claymorphism)

Sitio web estático de **Mavex Labs** desarrollado en HTML5 semántico, CSS3 moderno (3D Claymorphism + modo claro/oscuro) y JavaScript Vanilla, sin dependencias de compilación.

## Estructura de archivos

```text
mavex-labs/
├── index.html
├── styles.css
├── script.js
├── README.md
└── public/
    └── assets/
        ├── brand/          # Logotipo SVG y favicon de Mavex Labs
        ├── mascot/         # Mascota original 3D Claymorphism en 6 poses (PNG transparente)
        ├── illustrations/  # 8 ilustraciones 3D Claymorphism independientes (PNG transparente)
        ├── icons/          # 12 iconos 3D Claymorphism consistentes (PNG transparente)
        ├── decorative/     # 6 elementos decorativos 3D flotantes (PNG transparente)
        └── products/
            └── esfm-go/    # Ícono oficial y 11 capturas reales de ESFM Go
```

## Cómo ejecutar localmente

1. Descomprime `mavex-labs.zip`.
2. Abre `mavex-labs/index.html` directamente en cualquier navegador moderno, o ejecuta un servidor local rápido:
   ```bash
   cd mavex-labs
   python3 -m http.server 8080
   ```
   Luego abre `http://localhost:8080`.

## Cómo publicar en producción

- **GitHub Pages:** Sube el contenido de `mavex-labs/` a un repositorio y activa *Settings → Pages → Deploy from branch*.
- **Netlify / Vercel / Cloudflare Pages:** Arrastra la carpeta `mavex-labs/` directamente al panel de despliegue estático (no requiere comando de build).

## Cómo añadir nuevos productos

Edita el arreglo `PRODUCTS_DATA` al inicio de `script.js` y agrega un nuevo objeto con `name`, `category`, `status`, `icon`, `description`, `highlights`, `accessNote` y `screens`. La sección **Productos y Proyectos** lo renderizará automáticamente con su propio carrusel interactivo.

## Integraciones pendientes

1. **Backend del formulario de contacto:** El formulario valida todos los campos en frontend y ofrece envío real inmediato mediante WhatsApp (`WhatsApp oficial`) y correo (`mavex.technology.labs@gmail.com`). Para habilitar envío automático por servidor (Formspree, API propia o Cloud Function), asigna la URL del endpoint en la constante `FORM_ENDPOINT` dentro de `script.js`.
2. **Enlace de Google Play para ESFM Go:** Actualmente ESFM Go se muestra en estado *Acceso anticipado — Solicitar habilitación* redirigiendo al contacto directo. Cuando la app sea publicada en Google Play, podrás actualizar el estado y enlace directamente dentro de `PRODUCTS_DATA` en `script.js`.
