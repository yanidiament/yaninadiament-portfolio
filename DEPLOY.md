# 🚀 Guía de despliegue — Portfolio en Render.com

Esta guía te explica paso a paso cómo publicar tu portfolio online usando **GitHub** (para almacenar los archivos) y **Render.com** (para hostearlo).

---

## 📋 Requisitos previos

- Una cuenta gratuita en [GitHub](https://github.com/signup)
- Una cuenta gratuita en [Render](https://render.com) (podés iniciar sesión con Google o GitHub)
- **Git instalado** en tu computadora. Si no lo tenés: descargalo de [git-scm.com](https://git-scm.com) e instalalo con todas las opciones por defecto.
- Los archivos del portfolio en la carpeta `portfolio/`

---

## ⚠️ Antes de empezar: datos efímeros en Render gratis

Render **gratis** tiene un sistema de archivos **temporal**. Esto significa que:

| ¿Qué pasa con... | En Render gratis |
|---|---|
| El portfolio se ve bien | ✅ Siempre funciona |
| Las imágenes subidas por el admin | ❌ **Se pierden** al reiniciar |
| Los cambios de texto guardados | ❌ **Se pierden** al reiniciar |

**¿Por qué?** Cada vez que el servicio se duerme (después de ~15 min sin visitas), Render reinicia el servidor con los archivos originales de GitHub.

**¿Entonces cómo hago cambios?** Editá los archivos directamente en tu computadora (`data.json` para textos, `images/` para fotos) y subilos a GitHub. Render se actualiza solo.

Esto está explicado en detalle más abajo.

---

## Paso 1: Crear un repositorio en GitHub

> Un repositorio (repo) es como una carpeta online donde se guardan tus archivos.

1. Andá a [github.com](https://github.com) e iniciá sesión
2. Hacé clic en el botón verde **"New"** (arriba a la derecha)
3. Completa los campos así:
   - **Repository name**: `yanina-portfolio`
   - **Description**: (opcional) `Portfolio interactivo con backend admin`
   - **Public**: ✅ seleccionado
   - **"Add a README"**: ❌ **NO** marques esto
   - **"Add .gitignore"**: ❌ **NO** marques esto
4. Hacé clic en **"Create repository"**

✅ **Listo — Ya tenés tu repositorio vacío en GitHub**

---

## Paso 2: Subir los archivos a GitHub

### 2.1. Abrir la terminal

En Windows, abrí **Git Bash** (o PowerShell) y navegá hasta la carpeta del portfolio:

```bash
cd /c/Users/Yani/Desktop/Yanina/Educación/UNICEF/portfolio
```

### 2.2. Inicializar Git y hacer el primer commit

```bash
# Inicializar el repositorio local
git init

# Agregar todos los archivos (node_modules/ está excluido automáticamente por .gitignore)
git add .

# Crear el primer commit (guardado local)
git commit -m "Primer commit - portfolio interactivo"
```

### 2.3. Conectar con GitHub

> ⚠️ **IMPORTANTE**: Reemplazá `TU_USUARIO` con tu nombre de usuario de GitHub.

```bash
git branch -M main
git remote add origin https://github.com/TU_USUARIO/yanina-portfolio.git
git push -u origin main
```

### 2.4. Solucionar el problema de la contraseña

Cuando ejecutes `git push`, te va a pedir usuario y contraseña. **No uses tu contraseña normal de GitHub**. Necesitás un **Token de acceso personal**. Para crearlo:

1. Andá a [github.com/settings/tokens](https://github.com/settings/tokens)
2. Hacé clic en **"Generate new token (classic)"**
3. Ponele un nombre, por ejemplo: `deploy-portfolio`
4. En **Scopes**, marcá solo: **`repo`** (primer checkbox, que incluye todos los sub-items)
5. Hacé clic en **"Generate token"**
6. **Copiá el token ahora** — GitHub te lo muestra solo una vez
7. En la terminal, cuando te pida contraseña, **pegá ese token**

✅ **Listo — Tus archivos ya están en GitHub** 🎉

Podés verificarlo entrando a:
```
https://github.com/TU_USUARIO/yanina-portfolio
```

---

## Paso 3: Desplegar en Render

### 3.1. Entrar a Render

1. Andá a [dashboard.render.com](https://dashboard.render.com)
2. Iniciá sesión (podés usar **"Sign in with GitHub"**)
3. Hacé clic en el botón azul **"New +"** → **"Web Service"**

### 3.2. Conectar tu repositorio

1. Si es la primera vez, hacé clic en **"Connect account"** junto a GitHub
2. Seleccioná el repositorio: **`yanina-portfolio`**

### 3.3. Configurar el servicio

Completá los campos así:

| Campo | Valor |
|---|---|
| **Name** | `yanina-portfolio` |
| **Runtime** | `Node` |
| **Region** | `Ohio (US East)` — el más cercano para Argentina |
| **Branch** | `main` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Plan** | **Free** ✅ |

### 3.4. Agregar variable de entorno (Admin Password)

1. Hacé clic en **"Advanced"** (abajo del formulario)
2. Hacé clic en **"Add Environment Variable"**
3. Agregá:
   - **Key**: `ADMIN_PASSWORD`
   - **Value**: `elegí_una_contraseña_segura` (NO uses "admin123")
4. Aparecerá así:

![Ejemplo: ADMIN_PASSWORD = micontraseña123]

### 3.5. Crear el servicio

1. Hacé clic en **"Create Web Service"**
2. Render va a empezar a construir tu app
3. **Monitoreá el progreso**: en el dashboard de Render, hacé clic en la pestaña **"Logs"** para ver en vivo cómo se construye tu app
4. Esperá **2-3 minutos** hasta que veas este mensaje en los logs:

```
✦ Portfolio Server running at:
  ➜  Portfolio:  http://localhost:10000
```

✅ **¡Tu portfolio ya está online!** 🚀

La URL va a ser algo como:
```
https://yanina-portfolio.onrender.com
```

Y el panel admin:
```
https://yanina-portfolio.onrender.com/admin.html
```

---

## Paso 4: Verificar que funciona

1. Abrí la URL de tu portfolio en el navegador
2. Verificá que se vean:
   - ✅ El nombre y título en el hero
   - ✅ Los proyectos con sus imágenes
   - ✅ Las competencias
   - ✅ La sección de contacto

3. Probá el panel admin:
   - Andá a `https://yanina-portfolio.onrender.com/admin.html`
   - Ingresá la contraseña que pusiste en las variables de entorno
   - Deberías poder ver y editar el contenido

---

## ⚠️ Advertencia importante: datos efímeros

Render **gratis** tiene un sistema de archivos **temporal**. Esto significa que:

| ¿Qué pasa con... | En Render gratis |
|---|---|
| El portfolio se ve bien | ✅ Siempre funciona |
| Las imágenes subidas por el admin | ❌ **Se pierden** al reiniciar |
| Los cambios de texto guardados | ❌ **Se pierden** al reiniciar |

**¿Por qué?** Porque cada vez que el servicio se duerme (después de ~15 min sin visitas), Render reinicia el servidor con los archivos originales de GitHub.

### Solución: cómo hacer cambios permanentes

Si querés cambiar textos, fotos o cualquier contenido **de forma permanente**:

1. **Editá directamente los archivos** en tu computadora
2. **Subí los cambios a GitHub**:
   ```bash
   cd /c/Users/Yani/Desktop/Yanina/Educación/UNICEF/portfolio
   
   # Si agregaste imágenes nuevas, copialas a la carpeta images/
   # Si querés cambiar textos, editá data.json
   
   git add .
   git commit -m "Actualicé contenido del portfolio"
   git push
   ```
3. **Render se actualiza automáticamente**: cuando hacés `git push`, Render lo detecta y redeploya solo. Esto tarda **1-2 minutos**. Podés ver el progreso en el dashboard de Render → pestaña **"Events"** o **"Logs"**.
4. **¡Listo!** En un par de minutos los cambios están visibles en tu página.

---

## 📁 Estructura de archivos (referencia)

```
portfolio/
├── index.html         → Portfolio (se ve online)
├── admin.html         → Panel de administración
├── server.js          → Servidor backend
├── data.json          → TODO el contenido editable
├── package.json       → Configuración de Node.js
├── render.yaml        → Config de Render (opcional)
├── .gitignore         → Archivos que NO se suben a GitHub
├── DEPLOY.md          → Esta guía
├── node_modules/      → No se sube (lo genera Render)
└── images/            → Imágenes del portfolio
    ├── image1.jpg
    ├── image2.jpg
    ├── ...
    └── image17.jpg
```

---

## 🤔 Solución de problemas

### "Error: listen EADDRINUSE"
El puerto está ocupado. Esperá unos segundos y volvé a intentar.

### "npm ERR!"
Asegurate de que todos los archivos se hayan subido correctamente a GitHub. Verificá que `package.json` y `server.js` estén en la raíz del repositorio.

### "Failed to load data" en el portfolio
Render no puede leer `data.json`. Verificá que el archivo exista en GitHub.

### El panel admin no acepta mi contraseña
La contraseña que configuraste en las variables de entorno de Render no coincide. Verificá que la variable `ADMIN_PASSWORD` esté bien escrita en el dashboard de Render.

---

## 🎯 Resumen rápido

```
1. GitHub:    Crear repositorio → yanina-portfolio
2. Terminal:  git init → git add . → git commit → git push
3. Render:    New Web Service → conectar GitHub → crear
4. Esperar:   2-3 minutos → 🚀 Online!
```

---

**¿Alguna duda?** Consultame que te ayudo paso a paso.
