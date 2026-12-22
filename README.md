# ShopAlarmas

Sitio web de **ShopAlarmas** — seguridad electrónica profesional en Colombia: cámaras CCTV, sistemas de alarma, GPS vehicular, instalación y soporte.

Página web estática de una sola vista, construida con HTML y Tailwind CSS. El formulario de contacto usa [Formspree](https://formspree.io/) y los botones de contacto abren WhatsApp.

## Publicación

Publicado con **GitHub Pages** desde la rama `main`, en https://carvaldiegosanl-hue.github.io/shopalarmas/

Todo lo que hay en la raíz del repo se publica tal cual. No hay proceso de despliegue: al hacer merge a `main`, el sitio se actualiza solo.

## Desarrollo

Para ver el sitio basta con abrir `index.html` en el navegador. No hace falta instalar nada.

### Si cambias clases de Tailwind en el HTML

Los estilos están **compilados** en `styles.css` (antes se cargaban desde el CDN de Tailwind). Eso hace que la página cargue mucho más rápido y que no dependa de un servidor externo para verse bien, pero significa que **si agregas o cambias clases de Tailwind en el HTML tienes que regenerar el CSS**:

```bash
npm install      # solo la primera vez
npm run build
```

Mientras editas, `npm run dev` deja el compilador escuchando y regenera `styles.css` en cada cambio.

`styles.css` **se versiona a propósito**: es el archivo que GitHub Pages publica. Si no está en el repo, el sitio se ve sin estilos.

### Estructura

| Archivo | Qué es |
| --- | --- |
| `index.html` | Toda la página |
| `404.html` | Página de error |
| `src/input.css` | Fuente de los estilos: directivas de Tailwind y CSS propio |
| `styles.css` | CSS compilado y minificado. **Generado — no editar a mano** |
| `tailwind.config.js` | Colores, tipografías y espaciados de la marca |
| `*.webp` | Imágenes que se sirven en la página |
| `*.png` | Originales sin comprimir de esas imágenes |
| `og-image.jpg` | Imagen de la vista previa al compartir el enlace |

### Imágenes

Las imágenes de la página se sirven en WebP porque pesan alrededor de un 95 % menos que los PNG originales. Los PNG se conservan como originales editables.

Si reemplazas una imagen, genera también su versión WebP y actualiza la referencia en `index.html`.

`og-image.jpg` es la imagen que aparece al compartir el enlace por WhatsApp o redes sociales. Debe medir 1200x630 y pesar **menos de 300 KB**: WhatsApp descarta las imágenes más pesadas y entonces el enlace se comparte sin vista previa.

## Pendientes

- [ ] **Política de tratamiento de datos.** El formulario ya pide autorización expresa (Ley 1581 de 2012), pero falta publicar la política a la que debería enlazar ese texto.
- [ ] **Identificación del comerciante** en el pie de página: razón social, NIT y dirección (Ley 1480 de 2011 para comercio electrónico).
- [ ] **Respaldo de las afirmaciones comerciales.** Se retiraron "Empresa Certificada", "Aliado Estratégico", "Soporte 24/7", "100% Asegurado" y "Entrega promedio 24-48h" por no tener respaldo publicado. Volver a ponerlas solo con el dato que las demuestre.
- [ ] **Fotos reales** de instalaciones y equipo, para sustituir las ilustrativas (`img_portada`, `img_camara`, `img_gps_moto`, `img_instalacion`).
- [ ] **Video de demostración real.** `SHOPALARMAS.mp4` solo muestra el logo animado, por eso ya no aparece en la página.
- [ ] **Dominio propio.** Un dominio como `shopalarmas.com.co` mejora la credibilidad y el posicionamiento frente a la URL de github.io. Al configurarlo hay que actualizar `og:url`, `canonical`, `sitemap.xml` y el JSON-LD.
