# Shipping Quote Frontend

Frontend para la aplicación de cotización de envíos multi‑proveedor, desarrollado con:

- React
- Vite
- TailwindCSS
- Clerk (autenticación)

Este frontend consume un backend en Symfony que corre también en local.

- Backend: https://github.com/raymundo-salazar/shipping-quote-backend
- Frontend: https://github.com/raymundo-salazar/shipping-quote-frontend

## Objetivo

Proveer una interfaz simple para:

- Mostrar la lista de proveedores de paquetería disponibles.
- Capturar los datos de un envío:
    - Código postal origen/destino
    - Peso
    - Dimensiones (largo, ancho, alto)
    - Proveedor opcional (o “Todos”).
- Ejecutar cotizaciones de forma asíncrona y paralela contra el backend.
- Mostrar en una tabla:
    - Proveedor
    - Servicio
    - Precio base
    - Markup aplicado
    - Precio final
    - Moneda
    - Errores por proveedor (por ejemplo, Fedex simulando 500).

## Stack técnico

- React + Vite
- TailwindCSS
- Clerk para autenticación
- Consumo de API REST del backend Symfony.

## Capturas de pantalla

![Captura de pantalla 1](./public/image1.png)
![Captura de pantalla 2](./public/image2.png)

## Requisitos

- Node.js >= 18
- npm / pnpm / yarn
- Backend corriendo en local y exponiendo su API en:

    http://localhost:8080/api

Nota: el backend se levanta con Docker ([ver README del backend](https://github.com/raymundo-salazar/shipping-quote-backend)). El contenedor expone el puerto 8080 hacia tu máquina.

## Variables de entorno (frontend)

El frontend usa dos variables de entorno:

```env
VITE_CLERK_PUBLISHABLE_KEY=
VITE_API_ENDPOINT=
```

### VITE_API_ENDPOINT

Endpoint base de la API del backend Symfony (incluyendo `/api`).

Como todo es local:

```env
VITE_API_ENDPOINT=http://localhost:8080/api
```

En el código se usa así:

```ts
const API_ENDPOINT = import.meta.env.VITE_API_ENDPOINT

// GET lista de providers
await fetch(`${API_ENDPOINT}/shipping-providers`)

// POST cotización para un provider
await fetch(`${API_ENDPOINT}/quotes`, {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	body: JSON.stringify(payload),
})
```

### VITE_CLERK_PUBLISHABLE_KEY

Clave pública de Clerk para el frontend:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_bmljZS1nbGlkZXItNDIuY2xlcmsuYWNjb3VudHMuZGV2JA
```

Se usa en el `ClerkProvider`:

```tsx
import { ClerkProvider } from "@clerk/clerk-react"

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

ReactDOM.createRoot(document.getElementById("root")!).render(
	<ClerkProvider publishableKey={clerkPubKey}>
		<App />
	</ClerkProvider>
)
```

## Setup local (solo local, sin despliegues)

### 1. Clonar el repo

```bash
git clone https://github.com/raymundo-salazar/shipping-quote-frontend.git
cd shipping-quote-frontend
```

### 2. Instalar dependencias

```bash
npm install
# o
pnpm install
# o
yarn
```

### 3. Crear archivo `.env.local`

En la raíz del proyecto frontend, crea un archivo `.env.local` con:

```env
VITE_API_ENDPOINT=http://localhost:8080/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_bmljZS1nbGlkZXItNDIuY2xlcmsuYWNjb3VudHMuZGV2JA
```

### 4. Asegurarte de que el backend está corriendo

En otro directorio (el del backend), sigue su README para:

1. Levantar Docker (PHP + DB, etc.).
2. Ejecutar migraciones y fixtures.
3. Confirmar que responde en local:

    ```bash
    curl http://localhost:8080/api/shipping-providers
    ```

    Si ves un JSON con la lista de providers, está funcionando.

### 5. Levantar el frontend

En el directorio del frontend:

```bash
npm run dev
```

Por defecto Vite levanta en:

http://localhost:5173

Abre esa URL en el navegador.

## Endpoints que consume el frontend

El frontend usa dos endpoints del backend:

- `GET {VITE_API_ENDPOINT}/shipping-providers`
- `POST {VITE_API_ENDPOINT}/quotes`

Y el flujo real es:

1. El usuario llena el formulario y hace clic en el botón "Cotizar".
2. En ese momento el frontend llama a:
    - `GET /shipping-providers`.
3. Cuando esa llamada responde:
    - Toma la lista de proveedores devueltos.
    - Ejecuta `POST /quotes` N veces en paralelo, una por cada proveedor de esa respuesta.
4. A medida que van llegando las respuestas de `/quotes`, se actualiza la tabla en pantalla.

Es decir:

- No se cargan los providers al montar la vista, sino bajo demanda al presionar "Cotizar".
- Siempre se usan los providers actuales que devuelve el backend (puedes activar/desactivar providers en BD sin tocar el frontend).

### 1. `GET {VITE_API_ENDPOINT}/shipping-providers` (al hacer clic en Cotizar)

Ejemplo con todo local:

```http
GET http://localhost:8080/api/shipping-providers
```

Respuesta típica:

```json
[
	{ "id": 1, "name": "Estafeta", "active": true, ... },
	{ "id": 2, "name": "Fedex", "active": true, ... },
	{ "id": 3, "name": "DHL", "active": true, ... },
	{ "id": 4, "name": "UPS", "active": true, ... }
]
```

Uso en el frontend al presionar "Cotizar":

- Se envía `GET /shipping-providers`.
- Con la respuesta se obtiene el array de providers activos.
- En base a esos providers se construyen las llamadas a `/quotes`.

### 2. POST {VITE_API_ENDPOINT}/quotes (N veces en paralelo)

Tras recibir la respuesta de `/shipping-providers`:

1. Se usan los providers devueltos (por ejemplo, sus `id`).
2. Se arma el payload común del formulario (origen, destino, peso, dimensiones).
3. Se ejecuta un `POST /quotes` por cada provider en paralelo.

Ejemplo con todo local:

```http
POST http://localhost:8080/api/quotes
Content-Type: application/json
```

Payload por provider:

```json
{
	"origin_zipcode": "64000",
	"destination_zipcode": "03020",
	"weight": 1.5,
	"length": 20,
	"width": 15,
	"height": 10,
	"provider_id": 1
}
```

Ejemplo conceptual en código:

```ts
const API_ENDPOINT = import.meta.env.VITE_API_ENDPOINT

async function handleQuote() {
	// 1) Obtener providers activos al hacer clic
	const providersRes = await fetch(`${API_ENDPOINT}/shipping-providers`)
	const providers = await providersRes.json() // [{ id, name, code }, ...]

	const payloadBase = {
		origin_zipcode,
		destination_zipcode,
		weight,
		length,
		width,
		height,
	}

	// 2) Ejecutar POST /quotes N veces en paralelo (una por provider)
	const requests = providers.map(provider =>
		fetch(`${API_ENDPOINT}/quotes`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				...payloadBase,
				provider_id: provider.id,
			}),
		})
			.then(res => res.json())
			.catch(error => ({
				error: true,
				error_message: String(error),
				provider_id: provider.id,
			}))
	)

	const quotesResults = await Promise.all(requests)

	// 3) Actualizar estado/UI con resultados por provider
	setQuotes(quotesResults)
}
```

Ventajas de este diseño:

- El frontend siempre usa la lista viva de providers que devuelve el backend (no está hardcodeada).
- Se aprovecha el paralelismo: todas las cotizaciones se disparan al mismo tiempo.
- Si un provider falla o tarda más (por ejemplo Fedex con error 500), el resto sigue funcionando y se muestran sus resultados.

## Scripts disponibles

```json
{
	"scripts": {
		"dev": "vite",
		"build": "vite build",
		"preview": "vite preview",
		"lint": "eslint ."
	}
}
```

- `npm run dev` → desarrollo con hot reload.
- `npm run build` → build de producción en `dist/`.
- `npm run preview` → sirve el build de forma local.

## Limpieza

Para limpiar dependencias y artefactos de build:

```bash
rm -rf node_modules
rm -rf dist
```

## Contacto

Si tienes alguna pregunta o comentario sobre este proyecto, no dudes en contactarme:

- **Nombre:** Raymundo Salazar
- **Correo electrónico:** [hola@raymundosalazar.dev](mailto:hola@raymundosalazar.dev)
- **Teléfono:** [+52 818 684 3534](tel:+528186843534)
- **LinkedIn:** [Raymundo Salazar](https://www.linkedin.com/in/raymundosalazar/)
- **GitHub:** [raymundo-salazar](https://github.com/raymundo-salazar)

### Nota importante

Este proyecto ha sido desarrollado como parte de una **prueba técnica** y su propósito es demostrar mis habilidades y conocimientos en el desarrollo de aplicaciones web con Symfony, React, Docker y otras tecnologías. Su uso es exclusivo para la evaluación de dicha prueba.
