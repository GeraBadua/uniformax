# UniformaX

Plataforma de catalogo y compra de uniformes profesionales con flujo de cotizacion, carrito, checkout y panel admin.

## Stack tecnologico

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Zustand
- Lucide Icons

## Como correr localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador.

## Credenciales Admin

- Usuario: `admin`
- Contrasena: `uniformax2025`

Acceso: `/admin`

## Estructura del proyecto

```
app/
  admin/                # Panel admin y secciones
  auth/                 # Login / Registro
  carrito/              # Carrito de compras
  catalogo/             # Catalogo y filtros
  checkout/             # Flujo de checkout
  cotizacion/           # Formulario de cotizacion
  producto/[id]/        # Detalle de producto
  perfil/               # Perfil del usuario
components/             # UI compartida
data/                   # JSON de productos
store/                  # Zustand store
public/                 # Assets publicos
```
