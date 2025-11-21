# 🚀 Instrucciones para Subir a GitHub

## ✅ Commit Realizado Exitosamente

El commit se ha realizado correctamente con:
- **15 archivos** agregados
- **4,661 líneas** de código
- **Commit hash:** a6ad8a6

## 📤 Cómo Subir a GitHub (Opción 1 - Recomendada)

### Paso 1: Crear Repositorio en GitHub
1. Ve a https://github.com/new
2. Nombre del repositorio: `salidas-app-v2`
3. Descripción: `App móvil para compartir gastos equitativamente - 100% funcional con HTML, Tailwind CSS y JavaScript`
4. Selecciona: **Público**
5. **NO** inicialices con README (ya tenemos uno)
6. Haz clic en **"Create repository"**

### Paso 2: Conectar y Subir
Copia y pega estos comandos en tu terminal:

```bash
cd /home/shino/Documentos/Vistas_salidas/v2

# Agregar el repositorio remoto (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/salidas-app-v2.git

# Subir el código
git push -u origin main
```

**Nota:** Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub.

---

## 📤 Opción 2: Usar GitHub CLI (Automático)

Si prefieres usar GitHub CLI, primero instálalo:

```bash
# Instalar GitHub CLI
sudo apt install gh

# Autenticarse
gh auth login

# Crear y subir el repositorio automáticamente
cd /home/shino/Documentos/Vistas_salidas/v2
gh repo create salidas-app-v2 --public --source=. --remote=origin --push
```

---

## 📤 Opción 3: Usar SSH (Si tienes SSH configurado)

```bash
cd /home/shino/Documentos/Vistas_salidas/v2

# Agregar el repositorio remoto con SSH
git remote add origin git@github.com:TU_USUARIO/salidas-app-v2.git

# Subir el código
git push -u origin main
```

---

## 📋 Información del Repositorio

### Nombre Sugerido
`salidas-app-v2`

### Descripción Sugerida
```
App móvil para compartir gastos equitativamente - 100% funcional con HTML, Tailwind CSS y JavaScript
```

### Descripción Larga (para el README de GitHub)
```
🎉 Salidas v2 - App de Gastos Compartidos

Aplicación móvil completa para gestionar gastos compartidos entre amigos.
Sin backend, 100% funcional con localStorage.

✨ Características:
- 12 vistas HTML completas y responsivas
- Sistema de modales personalizado
- Cálculo automático de balances
- Diseño premium con Tailwind CSS
- Navegación fluida
- Persistencia de datos local

🚀 Demo: Abre index.html en tu navegador
```

### Topics/Tags Sugeridos
```
javascript
html
tailwind-css
mobile-app
expense-tracker
split-bills
pwa
localstorage
responsive-design
spanish
```

---

## 🔍 Verificar Estado del Repositorio

```bash
cd /home/shino/Documentos/Vistas_salidas/v2
git status
git log --oneline
```

---

## 📝 Después de Subir

Una vez subido, puedes:

1. **Habilitar GitHub Pages** para demo en vivo:
   - Ve a Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/` (root)
   - Guarda y espera unos minutos
   - Tu app estará en: `https://TU_USUARIO.github.io/salidas-app-v2/`

2. **Agregar README badges**:
   ```markdown
   ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
   ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
   ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
   ```

3. **Agregar screenshot** al README:
   - Toma un screenshot de la galería
   - Súbelo a GitHub
   - Agrégalo al README

---

## ✅ Checklist

- [x] Repositorio Git inicializado
- [x] Todos los archivos agregados
- [x] Commit realizado
- [ ] Repositorio creado en GitHub
- [ ] Código subido a GitHub
- [ ] GitHub Pages habilitado (opcional)
- [ ] README actualizado con URL del demo (opcional)

---

## 🆘 Ayuda

Si tienes problemas:

1. **Error de autenticación**: Asegúrate de estar logueado en GitHub
2. **Error de permisos**: Verifica que el repositorio sea tuyo
3. **Error de conexión**: Verifica tu conexión a internet

Para más ayuda: https://docs.github.com/es/get-started/quickstart
