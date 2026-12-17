# Lit Design System

Sistema de diseño pequeño hecho con **Web Components** usando [Lit](https://lit.dev) y **TypeScript**, organizado según **Atomic Design**.

Los componentes son elementos HTML nativos (`<ds-button>`, `<ds-card>`, …): funcionan en cualquier página o framework (React, Angular, Vue o HTML plano) sin dependencias extra.

## Componentes

| Nivel | Componente | Etiqueta | Propiedades |
|---|---|---|---|
| Átomo | Botón | `<ds-button>` | `variant`: `primary` · `secondary` · `danger`; `disabled` |
| Átomo | Insignia | `<ds-badge>` | `variant`: `success` · `warning` · `info` |
| Átomo | Campo de texto | `<ds-input>` | `placeholder` |
| Molécula | Tarjeta | `<ds-card>` | slots `header`, contenido y `footer` |
| Molécula | Barra de búsqueda | `<ds-search-bar>` | combina `ds-input` y `ds-button` |
| Organismo | Vitrina | `<ds-showcase>` | `heading` |

```html
<ds-button variant="danger">Eliminar</ds-button>
<ds-button variant="secondary" disabled>Editar</ds-button>
```

## Decisiones técnicas

- **Shadow DOM y estilos encapsulados**: cada componente define sus estilos en un archivo `*.css.ts` propio, así que no chocan con los de la página.
- **Variantes tipadas**: las variantes del botón son un `enum` de TypeScript, y un `Record` relaciona cada variante con su clase CSS. Agregar una variante nueva obliga a darle estilo, o el código no compila. Como el atributo HTML es texto libre, se valida con un *type guard*, y si el valor no es válido se usa la variante por defecto.
- **Atomic Design**: `atoms/` → `molecules/` → `organisms/`. Cada nivel solo se apoya en los niveles anteriores.

## Estructura

```
src/
├── components/
│   ├── atoms/       button, badge, input
│   ├── molecules/   card, search-bar
│   └── organisms/   showcase
├── types/button/    enum de variantes, interfaz de props y mapa de estilos
└── styles/          estilos globales
```

## Ejecutar

```bash
npm install
npm run dev      # servidor de desarrollo con Vite
npm run build    # comprobación de tipos (tsc) y compilación de producción
```

## Tecnologías

Lit 3 · TypeScript · Vite
