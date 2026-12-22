# Presskit web — Nacho Llerandi

Sitio estático publicado con GitHub Pages. Sin servidor ni contraseña.

- `index.html`: la página completa.
- `assets/`: estilos, scripts, fuentes, fotos, video del loop y PDFs públicos (rider y bio).
- El material en alta (fotos, logos, videos) **no está en este repositorio**. Está en un Drive con acceso restringido, enlazado desde la sección "Material de prensa".

## Publicar
Settings → Pages → Source: "Deploy from a branch" → Branch `main` / `(root)` → Save.
Queda en `https://<usuario>.github.io/<repositorio>/`.

## Dominio propio
Settings → Pages → Custom domain, y después configurar el DNS del dominio como indica GitHub.

## Actualizar contenido
Las fechas, los lanzamientos, los sets y las publicaciones de Instagram están en listas al final de `index.html` (`dates`, `rel`, `sets`, `ig`).
