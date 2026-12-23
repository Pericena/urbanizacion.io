# Cómo editar la información (`src/data/`)

Edite el JSON, guarde y ejecute `npm run build`. Si algo está mal escrito, el build se detiene e indica el archivo y el campo.

Reglas: cada registro tiene un `id` único y permanente (no lo cambie ni lo reutilice). `null` significa "todavía no hay dato"
y la web lo oculta. `published: false` (o `confirmed: false`) oculta el registro.

| Archivo | Campos |
|---|---|
| `site.json` | `name`, `shortName`, `tagline` (lema), `description`, `locale`, `language` |
| `branding.json` | `logo`, `logoOnDark` (`src`, `width`, `height`), `ogImage` |
| `navigation.json` | `label`, `href`, `icon` (clase Boxicons), `mobileBar` (aparece en la barra inferior del celular) |
| `about.json` | `heroImageId`; bloques `presentation`, `history`, `mission`, `vision`, `philosophy` (`title`, `text`, `published`); `values` |
| `project.json` | `summary`, `heroImageId`; `sections` (`title`, `icon`, `items`: lista de frases, `published`) |
| `features.json` | `title`, `text`, `icon`, `source` (`document`, `image`, `owner`), `published` |
| `statistics.json` | `{ "id": "stat-001", "label": "Manzanos", "value": "0", "confirmed": false }` |
| `location.json` | `country`, `department`, `province`, `municipality`, `zone`, `address`, `coordinates` (`{ "lat": 0, "lng": 0 }`), `references`, `access`; `reference` (`lat`, `lng`, `label`) es el mapa aproximado que se ve mientras `coordinates` sea `null`; `internalNotes` no se publica |
| `gallery.json` | `categories`; `items`: `type` (`image`, `video`), `categoryId`, `src`, `poster` (obligatorio en videos), `width`, `height`, `title`, `description`, `alt`, `featured` |
| `lots.json` | ver abajo |
| `contact.json` | `whatsapp` (solo dígitos con código de país), `phone`, `email`, `address`, `hours` (`{ "id": "hours-001", "days": "...", "time": "..." }`), `whatsappMessage` |
| `social-media.json` | `{ "id": "social-001", "name": "Facebook", "url": "https://...", "icon": "bxl-facebook" }` |
| `faq.json` | `question`, `answer`, `published` (preguntas de `/ayuda`) |
| `guide.json` | `title`, `text` (guía del comprador) |
| `seo.json` | `keywords` generales; `path`, `title`, `description`, `keywords` por página |

## Lotes
Ejemplo de formato (datos ficticios, no copiar como reales):

```json
{
  "publicStatuses": ["available", "reserved", "sold"],
  "blocks": [{ "id": "block-mz01", "name": "Manzano 1" }],
  "lots": [
    {
      "id": "lot-mz01-001",
      "code": "MZ01-001",
      "blockId": "block-mz01",
      "number": 1,
      "areaM2": 300,
      "dimensions": { "frontM": 12, "depthM": 25 },
      "price": null,
      "status": "available",
      "imageIds": [],
      "description": "Texto opcional"
    }
  ]
}
```

`status`: `available` (disponible), `reserved` (reservado), `sold` (vendido), `unpublished` (nunca se muestra).
`price`: `null` (se muestra "Consultar") o `{ "amount": 1000, "currency": "USD" }` (`USD` o `BOB`).
`showExample`: con `true`, mientras no haya lotes se ofrece un "ejemplo de ficha" marcado como ficticio.
`publicStatuses` decide qué estados ven los visitantes.

Para añadir una foto: copie el archivo en `public/images/gallery/` y añada su registro en `gallery.json`.
