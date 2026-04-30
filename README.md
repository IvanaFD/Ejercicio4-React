# Cat Explorer

Mini-blog de razas de gatos construido con React + Vite, consumiendo [The Cat API](https://thecatapi.com/).

**Nivel declarado: Senior**

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- [Docker](https://www.docker.com/) y Docker Compose (opcional)
- API Key de [The Cat API](https://thecatapi.com/) (registro gratuito)

---

## Obtener la API Key

1. Ir a [https://thecatapi.com/](https://thecatapi.com/) y hacer click en **Sign up for free**
2. Registrarse con un correo electrónico
3. Recibirás la API key por correo
4. Copiarla para usarla en el paso de configuración

---

## Configuración

Crear un archivo `.env` en la raíz del proyecto basándose en `.env.example`:

```bash
cp .env.example .env
```

Editar `.env` y agregar la API key:

```
VITE_CAT_API_KEY=tu_api_key_aqui
```

---

## Correr el proyecto

### Sin Docker

```bash
npm install
npm run dev
```

La app estará disponible en `http://localhost:5173`

### Con Docker

Copiar el archivo de ejemplo de docker-compose:

```bash
cp docker-compose.yml.example docker-compose.yml
```

Luego levantar el contenedor:

```bash
docker compose up --build
```

La app estará disponible en `http://localhost:5173`

---

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Home con hero, galería de imágenes y ruleta aleatoria |
| `/breeds` | Listado de todas las razas de gatos |
| `/breeds/:id` | Detalle de una raza específica |
| `*` | Página 404 para rutas no encontradas |

---

## Estructura del proyecto

```
src/
├── components/
│   ├── BreedCard.jsx       # Tarjeta de raza (usada en /breeds)
│   ├── BreedSearch.jsx     # Buscador con autocomplete en el NavBar
│   ├── Masonry.jsx         # Grilla bento de imágenes
│   ├── NavBar.jsx          # Barra de navegación principal
│   ├── NavLinks.jsx        # Links de navegación con íconos
│   ├── Roulette.jsx        # Ruleta de raza aleatoria
│   ├── SearchBar.jsx       # Input de búsqueda reutilizable
│   └── ThemeToggle.jsx     # Switch de tema claro/oscuro
├── context/
│   └── ThemeContext.jsx    # Context API para el tema global
├── data/
│   └── api.js              # Todas las llamadas a The Cat API
├── pages/
│   ├── Home.jsx            # Página principal
│   ├── BreedList.jsx       # Listado de razas
│   ├── BreedDetail.jsx     # Detalle de raza
│   ├── Layout.jsx          # Layout compartido con NavBar
│   └── NotFound.jsx        # Página 404
└── index.css               # Variables CSS globales y tema
```



## Funcionalidades por nivel

### Junior
---

| Requerimiento | Implementación |
|--------------|----------------|
| Generado con Vite | `npm create vite@latest` |
| React Router v6 | `BrowserRouter` + `Routes` + `Route` |
| 3 rutas mínimas | `/`, `/breeds`, `/breeds/:id` |
| Datos separados | Toda la lógica de API en `src/data/api.js` |
| `useParams` | Usado en `BreedDetail.jsx` para leer el id de la URL |
| Navegación con `<Link>` | Sin ninguna etiqueta `<a>` manual |

### Mid
---

| Requerimiento | Implementación |
|--------------|----------------|
| Página 404 | Ruta `*` con `NotFound.jsx` y botón de regreso |
| Búsqueda | Autocomplete con dropdown en NavBar |
| Elemento aleatorio | Ruleta animada en Home que navega a raza al azar con `useNavigate` |
| Componente reutilizable | `SearchBar`, `BreedCard` y `Masonry` con props documentadas abajo |

### Senior
---

| Requerimiento | Implementación |
|--------------|----------------|
| Context API | `ThemeContext` maneja modo claro/oscuro globalmente |
| PropTypes | Definidos en `SearchBar`, `BreedCard` y `Masonry` |
| API externa | Datos consumidos desde [The Cat API](https://thecatapi.com/) |


## Componentes reutilizables

### `SearchBar`

Input de búsqueda genérico reutilizable.

```jsx
<SearchBar
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  placeholder="Buscar raza..."
/>
```

| Prop | Tipo | Requerida | Default | Descripción |
|------|------|-----------|---------|-------------|
| `value` | `string` | No | — | Valor controlado del input |
| `onChange` | `func` | No | — | Handler del cambio de valor |
| `placeholder` | `string` | No | `'Buscar raza...'` | Texto placeholder |

---

### `BreedCard`

Tarjeta que muestra la información resumida de una raza con enlace a su detalle.

```jsx
<BreedCard breed={breed} />
```

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `breed` | `object` | Sí | Objeto de raza devuelto por The Cat API |
| `breed.id` | `string` | Sí | Identificador único de la raza |
| `breed.name` | `string` | Sí | Nombre de la raza |
| `breed.origin` | `string` | No | País de origen |
| `breed.description` | `string` | No | Descripción de la raza |
| `breed.reference_image_id` | `string` | No | ID de imagen en The Cat API |

---

### `Masonry`

Grilla estilo bento de imágenes de gatos.

```jsx
<Masonry images={images} />
```

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `images` | `array` | Sí | Array de objetos de imagen |
| `images[].id` | `string` | Sí | Identificador único de la imagen |
| `images[].url` | `string` | Sí | URL de la imagen |

---

## Tecnologías

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router v6](https://reactrouter.com/)
- [The Cat API](https://thecatapi.com/)
- [lucide-react](https://lucide.dev/)
- [prop-types](https://www.npmjs.com/package/prop-types)
- Docker + Docker Compose
