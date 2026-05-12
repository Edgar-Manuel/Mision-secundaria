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

Solo abre `index.html` en cualquier navegador moderno. Eso es todo.

```bash
# opcional: servidor local
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## 📂 Estructura

```
.
├── index.html   # Marcado de la app
├── styles.css   # Tema oscuro tipo RPG
└── app.js       # Lógica + datos de las 50 misiones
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
