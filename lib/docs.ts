import { Doc } from "@/types/doc";

const documentsMock: Doc[] = [
  {
    id: 1,
    title: "Getting Started",
    language: "en",
    body: "This guide walks you through setting up your project from scratch. Install dependencies with npm install, then start the development server with npm run dev. You can configure environment variables in a .env.local file at the project root.",
  },
  {
    id: 2,
    title: "API Reference",
    language: "en",
    body: "The REST API exposes a set of JSON endpoints for managing resources. All requests must include an Authorization header with a valid bearer token. Responses follow a consistent envelope format with data, error, and meta fields.",
  },
  {
    id: 3,
    title: "Authentication",
    language: "en",
    body: "Authentication is handled via JSON Web Tokens (JWT). After a successful login, the server returns an access token valid for one hour and a refresh token valid for seven days. Store tokens securely and never expose them in URLs or logs.",
  },
  {
    id: 4,
    title: "Deployment Guide",
    language: "en",
    body: "To deploy to production, run npm run build to generate an optimized build. The output can be served with npm start or uploaded to any Node.js-compatible hosting platform. Configure environment variables on the hosting provider before deploying.",
  },
  {
    id: 5,
    title: "Guía de Inicio",
    language: "es",
    body: "Esta guía te lleva paso a paso por la configuración inicial del proyecto. Instala las dependencias con npm install y luego inicia el servidor de desarrollo con npm run dev. Las variables de entorno se definen en el archivo .env.local en la raíz del proyecto.",
  },
  {
    id: 6,
    title: "Referencia de la API",
    language: "es",
    body: "La API REST expone una serie de endpoints JSON para gestionar recursos. Todas las solicitudes deben incluir un encabezado Authorization con un token bearer válido. Las respuestas siguen un formato de envoltorio consistente con los campos data, error y meta.",
  },
  {
    id: 7,
    title: "Autenticación",
    language: "es",
    body: "La autenticación se realiza mediante JSON Web Tokens (JWT). Tras un inicio de sesión exitoso, el servidor devuelve un token de acceso válido por una hora y un token de actualización válido por siete días. Almacena los tokens de forma segura y nunca los expongas en URLs ni en registros.",
  },
];

export async function getDocs(): Promise<Doc[]> {
  return documentsMock;
}
