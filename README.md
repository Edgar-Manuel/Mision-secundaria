# Misiones Secundarias · 50 Side Quests

Una app web para completar las **50 misiones secundarias** de la vida (inspiradas en [@philosophysage](https://x.com/philosophysage)). Sistema de progresión por pasos, login con Google, y sincronización entre dispositivos.

> *"You're bored because you don't do side quests, bro. Life is more than just work and bed rotting."*

**🌐 Live:** [https://k52z9met.insforge.site](https://k52z9met.insforge.site)

## ✨ Características

- **50 misiones** con **214 pasos** progresivos en 5 categorías:
  - 💪 **Físicas** — cuerpo, disciplina, resistencia
  - 🧠 **Mentales** — lectura, meditación, aprendizaje
  - 🤝 **Sociales** — vínculos, conversaciones, gratitud
  - 🧭 **Aventura** — viajes, miedos, lo desconocido
  - 🎨 **Creativas** — construir, escribir, expresarse
- **Progresión por pasos** — cada misión tiene 4-5 hitos intermedios; nada de "todo o nada".
- **Anillos de progreso** visuales por misión con indicador del siguiente paso.
- **Diálogo de detalle** con lista de pasos, barra de progreso, notas, y avance/retroceso.
- Sistema de **XP, nivel y rangos** estilo RPG (dual: misiones completadas + pasos totales).
- **Login con Google** — opcional; cada usuario tiene su progreso independiente.
- **Modo anónimo** — funciona sin registro; sincroniza por `client_id` (UUID del dispositivo).
- **Sincronización** en tiempo real con backend InsForge (PostgreSQL + RLS).
- **Notas** por misión para registrar tu experiencia.
- **Filtro por categoría** con contadores en vivo.
- **Exportar / importar** progreso como JSON.
- **Offline-first** — todo funciona con `localStorage`, la nube es un plus.
- 100% vanilla HTML + CSS + JS, sin frameworks, sin build.

## 🚀 Cómo usarla

### Opción rápida

Visita [https://k52z9met.insforge.site](https://k52z9met.insforge.site) y empieza.

### Local

```bash
# cualquier servidor estático sirve
python3 -m http.server 8000
# → http://localhost:8000
```

> La sincronización con InsForge requiere `http://` o `https://`.

## 🔐 Autenticación

| Modo | Cómo funciona |
|------|---------------|
| **Anónimo** | Se genera un `client_id` UUID por dispositivo. El progreso vive en `localStorage` + nube. |
| **Google** | Click en "Entrar con Google" → OAuth redirect → progreso vinculado a tu cuenta. |

Al hacer login con Google, los datos anónimos del dispositivo se migran automáticamente a la cuenta.

## ☁️ Backend (InsForge)

La app sincroniza tu progreso con un proyecto de **InsForge** via REST.

Los credenciales en `insforge.js` son publicables (`apikey` + `anon JWT`). El aislamiento se hace via:
- **Anónimos:** filtro por `client_id` (UUID aleatorio).
- **Autenticados:** filtro por `user_id` (ID de la cuenta Google).

### Configurar la base de datos

1. Ejecuta `db/schema.sql` en tu proyecto (tabla `quest_state` + trigger + RLS para `anon`).
2. Ejecuta `db/migrate-v2.sql` (añade columna `user_id` + RLS para `authenticated`).

```bash
# Via CLI de InsForge:
insforge db import db/schema.sql
insforge db import db/migrate-v2.sql
```

### Cambiar de proyecto

Edita `insforge.js` y reemplaza `url`, `anonKey` y `anonJwt` por los de tu propio proyecto.

## 🚢 Deploy a InsForge

```bash
# Login y link (una vez)
insforge login --user-api-key uak_TU_KEY
insforge link --project-id 812f6d80-43c3-4ef9-881c-5305954c7b11

# Deploy
insforge deployments deploy .
```

O usa el script automatizado:
```bash
./deploy.sh uak_TU_USER_API_KEY
```

## 📂 Estructura

```
.
├── index.html        # App shell + auth bar + quest dialog
├── styles.css        # Tema oscuro RPG con glassmorphism
├── quests-data.js    # 50 misiones con 214 pasos progresivos
├── app.js            # Lógica + progresión + auth UI + sync
├── insforge.js       # Cliente REST + Auth SDK (@insforge/sdk)
├── db/
│   ├── schema.sql    # Tabla quest_state + trigger + RLS (anon)
│   └── migrate-v2.sql # user_id + RLS (authenticated)
└── deploy.sh         # Login + link + deploy en un comando
```

## 🏆 Rangos

| Misiones | Rango                  |
| -------- | ---------------------- |
| 0        | Aventurero Novato      |
| 5        | Buscador de Caminos    |
| 10       | Explorador             |
| 20       | Caballero del Camino   |
| 30       | Maestro de Sí Mismo    |
| 40       | Sabio Errante          |
| 50       | Leyenda Viva 🏆        |

## 🛠️ Stack

- **Frontend:** HTML5 + Vanilla CSS + Vanilla JS (cero dependencias locales)
- **Backend:** InsForge (PostgreSQL, REST API, Auth, OAuth)
- **Auth SDK:** `@insforge/sdk@1.2.7` via [esm.sh](https://esm.sh) CDN
- **Hosting:** InsForge Deployments

---

Ahora deja el teléfono y completa una misión. 🗡️
