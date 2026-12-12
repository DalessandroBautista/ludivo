# Tweets — Ludivo v0.2.0 (actualización)

URL de la web: https://ludivo.vercel.app
Descarga Windows: https://ludivo.vercel.app/download/windows
Descarga Linux (AppImage): https://ludivo.vercel.app/download/linux

---

## v0.2.0 — Español

Salió **Ludivo 0.2.0** 🎮

• Se actualiza sola: te avisa y se instala con un clic, sin perder tu biblioteca
• Game Pass según tu plan (PC, Ultimate, Premium, Essential) + EA Play y Ubisoft+ Classics
• "Instalar" abre la ficha del juego en su launcher
• Filtros nuevos con co-op offline
• Ahora también en Linux (AppImage)

https://ludivo.vercel.app

## v0.2.0 — English

**Ludivo 0.2.0** is out 🎮

• Updates itself: one click, your library stays put
• PC Game Pass for your plan (PC, Ultimate, Premium, Essential) + EA Play and Ubisoft+ Classics
• "Install" opens the game's page in its own launcher
• Regrouped filters with offline co-op
• Now on Linux too (AppImage)

https://ludivo.vercel.app

---

# Tweets de lanzamiento — Ludivo v0.1.0

URL de la web: https://ludivo.vercel.app
Descarga directa (.exe): https://ludivo.vercel.app/download/windows
Video para adjuntar: `video/ludivo-launch.mp4` (o `public/media/ludivo-launch.mp4`)

---

## Opción 1 — Español (Tweet único recomendado)

> *(Adjuntar `ludivo-launch.mp4`)*

Armé **Ludivo** porque me cansé de tener juegos repartidos entre Steam, Epic, GOG, Game Pass, EA, Ubisoft y carpetas sueltas sin saber qué estaba realmente instalado.

• 100% local en Rust + Tauri 2 (instalador de 4.5 MB, sin Electron)
• Te muestra **por qué** sabe que un juego está instalado (manifiesto, registro, disco)
• Filtros reales (incluye co-op offline / pantalla dividida)
• Cero cuentas, cero telemetría

Descargalo para Windows acá 👇
https://ludivo.vercel.app

---

## Option 2 — English (Recommended single tweet)

> *(Attach `ludivo-launch.mp4`)*

I built **Ludivo** because managing PC games across Steam, Epic, GOG, Game Pass, EA, Ubisoft, Battle.net, Riot and local folders shouldn't need a bloated launcher.

• 4.5 MB native Windows installer (Rust + Tauri 2, SQLite)
• Shows **why** it knows a game is installed (manifest, registry, disk check)
• Grouped co-op & offline split-screen filters + cross-store dedupe
• Zero accounts, zero telemetry

Download v0.1.0 for Windows 👇
https://ludivo.vercel.app

---

## Opción 3 — Hilo corto (Español, 3 tweets)

**1/3** *(con el video `ludivo-launch.mp4`)*
Lancé **Ludivo v0.1.0**, una biblioteca unificada para PC hecha en Rust + Tauri 2 (4.5 MB).

Junta Steam, Epic, GOG, Xbox / PC Game Pass, EA app, Ubisoft Connect, Battle.net, Riot y carpetas propias en un solo lugar, sin pedirte cuenta ni subir nada a la nube.

Web y descarga (.exe): https://ludivo.vercel.app

**2/3**
Lo que más odiaba de otros launchers es cuando dicen "Instalado" y al abrirlo no está, o cuando te mezclan secuelas como duplicados.

Ludivo usa `(tienda, id_nativo)` como identidad, veta secuelas automático y te muestra la evidencia exacta de cada juego (manifiesto, registro de Windows o carpeta verificada en disco).

**3/3**
También incluye:
- Catálogos explorables de PC Game Pass, EA Play y Ubisoft+ Classics cruzados con lo que ya instalaste
- Filtros por Co-op online, Co-op offline, Crossplay y soporte de joystick
- Importación local de horas de Steam sin API key

Código de la web y releases en GitHub: https://github.com/DalessandroBautista/ludivo

---

## Option 4 — Short Thread (English, 3 tweets)

**1/3** *(with `ludivo-launch.mp4`)*
Just shipped **Ludivo v0.1.0** — a 4.5 MB unified PC game library built in Rust + Tauri 2.

It pulls together Steam, Epic, GOG, Xbox / PC Game Pass, EA app, Ubisoft Connect, Battle.net, Riot and custom folders into one local SQLite library.

Download for Windows: https://ludivo.vercel.app

**2/3**
Two things I wanted fixed vs. existing launchers:
1. Visible install confidence: every installed game lists the exact signals (manifest, registry, disk verification) instead of guessing.
2. Safe cross-store dedupe: keys on `(provider, native_id)` with sequel veto and manual merge/split overrides.

**3/3**
Also built in:
- Grouped filters (Single-player, Online Co-op, Offline Co-op, Crossplay, Controller)
- Browsable PC Game Pass, EA Play & Ubisoft+ Classics catalogs crossed with your library
- Local artwork cache + Steam playtime import without an API key

Releases & source info: https://github.com/DalessandroBautista/ludivo
