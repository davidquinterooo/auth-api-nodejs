# Auth API - Node.js + Express
API REST con sistema completo de autenticación y autorización.

## Tecnologías
- Node.js
- Express.js
- JWT (JSON Web Tokens)
- bcryptjs
- Morgan
- CORS

## Endpoints

### Auth
| Método | Ruta              | Descripción       | Acceso    |
| POST   | /api/auth/registro| Registrar usuario | Público   |
| POST   | /api/auth/login   | Iniciar sesión    | Público   |
| GET    | /api/auth/perfil  | Ver perfil        | Protegido |

### Productos
| Método | Ruta               | Descripción        | Acceso     |
| GET    | /api/productos     | Listar productos   | Público    |
| GET    | /api/productos/:id | Obtener producto   | Público    |
| POST   | /api/productos     | Crear producto     | Protegido  |
| PUT    | /api/productos/:id | Actualizar producto| Protegido  |
| DELETE | /api/productos/:id | Eliminar producto  | Solo Admin |

## Carpetas
src/
├── config/         # Configuración
├── controllers/    # Lógica de negocio
├── middlewares/    # Auth, validación, errores
├── routes/         # Definición de rutas
└── utils/          # AppError, catchAsync

## Instalación
```bash
git clone https://github.com/davidquinterooo/auth-api-nodejs.git
cd auth-api-nodejs
npm install
cp .env.example .env
npm run dev
