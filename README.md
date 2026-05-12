# Misiones Secundarias · 50 Side Quests

Una app web ligera, sin dependencias, para completar las **50 misiones secundarias** de la vida (inspiradas en el post de [@philosophysage](https://x.com/philosophysage)).

> *"You're bored because you don't do side quests, bro. Life is more than just work and bed rotting."*

## ✨ Características

- **50 misiones** organizadas en 5 categorías:
  - 💪 **Físicas** — cuerpo, disciplina, resistencia
  - 🧠 **Mentales** — lectura, meditación, aprendizaje
  - 🤝 **Sociales** — vínculos, conversaciones, gratitud
  - 🧭 **Aventura** — viajes, miedos, lo desconocido
  - 🎨 **Creativas** — construir, escribir, expresarse
- Sistema de **XP, nivel y rangos** estilo RPG.
- **Notas** por misión para registrar tu experiencia.
- **Filtro por categoría** y progreso por categoría.
- Persistencia local con `localStorage` (no se sube nada a la nube).
- **Exportar / importar** progreso como JSON.
- 100% sin frameworks, sin build, sin tracking.

## 🚀 Cómo usarla

```bash
# servidor local (recomendado para que funcione fetch)
python3 -m http.server 8000
# luego visita http://localhost:8000
```

Abrirla con `file://` también funciona en modo offline, pero la sincronización
con InsForge requiere `http://` o `https://`.

## ☁️ Backend (InsForge)

La app sincroniza tu progreso con un proyecto de **InsForge** vía REST. Los
credenciales en `insforge.js` son publicables (`apikey` + `anon JWT`):
el aislamiento por dispositivo se hace con un `client_id` (UUID) generado en el
navegador.

### 1) Crear la tabla `quest_state`

Ejecuta `db/schema.sql` **una sola vez** en tu proyecto. Tres formas:

**a) Dashboard de InsForge** → SQL editor → pegar `db/schema.sql` → Run.

**b) `psql` desde tu máquina** (no funciona desde este sandbox por firewall):

```bash
PGPASSWORD='<tu_password>' psql \
  "host=k52z9met.eu-central.database.insforge.app port=5432 \
   dbname=insforge user=postgres sslmode=require" \
  -f db/schema.sql
```

**c) CLI de InsForge** (cuando tengas una `uak_` user API key):

```bash
npx @insforge/cli login --user-api-key uak_xxx
npx @insforge/cli link --project-id 812f6d80-43c3-4ef9-881c-5305954c7b11
npx @insforge/cli db sql < db/schema.sql      # o copia/pega en el dashboard
```

### 2) Cambiar de proyecto

Edita `insforge.js` y reemplaza `url`, `anonKey` y `anonJwt` por los de tu
propio proyecto (los obtienes en el dashboard → Settings → API).

### 3) Compartir progreso entre dispositivos

Cada navegador genera su propio `client_id` (visible en la barra superior).
Para usar el mismo progreso desde otro navegador / teléfono:

1. Cópialo desde el chip "ID: …" en la barra superior.
2. En el otro dispositivo, pulsa **🔑 Cambiar ID**, pega el UUID y recarga.

## 🚢 Deploy a InsForge

Esta app es estática, así que el deploy es un solo comando.

```bash
# Desde tu máquina (no funciona desde un sandbox con red restringida):
./deploy.sh uak_TU_USER_API_KEY
```

Lo que hace:

1. `npx @insforge/cli login --user-api-key uak_…`
2. `npx @insforge/cli link --project-id 812f6d80-43c3-4ef9-881c-5305954c7b11`
3. Aplica `db/schema.sql` si la CLI lo soporta (si no, córrelo en el dashboard).
4. `npx @insforge/cli deployments deploy .` — sube el sitio estático.

La CLI imprime al final la URL pública (algo como
`https://<deploy-id>.app.insforge.dev`). El deploy excluye automáticamente
`.git`, `node_modules`, `.claude` y similares.

> Desde este sandbox no puedo ejecutarlo: el firewall bloquea
> `api.insforge.dev` con `x-deny-reason: host_not_allowed`. Por eso te dejo
> `deploy.sh` para que lo corras tú con un solo comando.

## 📂 Estructura

```
.
├── index.html      # Marcado de la app
├── styles.css      # Tema oscuro tipo RPG
├── app.js          # Lógica + datos de las 50 misiones + sync
├── insforge.js     # Cliente REST contra InsForge
├── db/schema.sql   # Tabla quest_state + RLS para rol anon
└── deploy.sh       # Login + link + deploy en un solo comando
```

## 🏆 Rangos

| XP    | Rango                  |
| ----- | ---------------------- |
| 0     | Aventurero Novato      |
| 5     | Buscador de Caminos    |
| 10    | Explorador             |
| 20    | Caballero del Camino   |
| 30    | Maestro de Sí Mismo    |
| 40    | Sabio Errante          |
| 50    | Leyenda Viva 🏆        |

Ahora deja el teléfono y completa una misión. 🗡️
