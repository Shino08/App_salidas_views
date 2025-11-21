# Salidas v2 - Aplicación Completa y Funcional

Versión mejorada de la aplicación móvil para compartir gastos con funcionalidad completa simulada.

## 🆕 Mejoras en la Versión 2

### ✨ Funcionalidad Completa
- ✅ **Sistema de almacenamiento local** con localStorage
- ✅ **Lógica JavaScript completa** para todas las operaciones
- ✅ **Modales en lugar de alerts** para mejor UX
- ✅ **Cálculos automáticos** de balances y liquidaciones
- ✅ **Navegación funcional** entre todas las vistas
- ✅ **Datos persistentes** que se mantienen entre sesiones

### 📱 Responsive Mejorado
- ✅ **Optimizado para todos los tamaños** de pantalla móvil
- ✅ **Breakpoints adaptativos** (sm, md, lg)
- ✅ **Touch-friendly** con áreas de toque amplias
- ✅ **Animaciones suaves** y transiciones fluidas

### 🎨 Diseño Premium
- ✅ **Animaciones CSS** personalizadas
- ✅ **Efectos hover y active** mejorados
- ✅ **Gradientes vibrantes** y glassmorphism
- ✅ **Tipografía escalable** según dispositivo

## 📂 Estructura de Archivos

```
v2/
## 📱 Vistas Implementadas

### Vistas Principales (12 vistas completas)

1. **`index.html`** - Pantalla de bienvenida
   - Animaciones suaves de entrada
   - Modal de login funcional
   - Diseño atractivo con gradientes

2. **`dashboard.html`** - Panel principal
   - Lista dinámica de salidas activas
   - Estadísticas en tiempo real
   - Modal de notificaciones
   - Navegación inferior

3. **`crear-salida.html`** - Crear nueva salida
   - Formulario multi-paso
   - Selección de categorías
   - Generación de código de 6 dígitos
   - Compartir invitación

4. **`unirse-salida.html`** - Unirse a salida
   - Input de código de 6 dígitos
   - Auto-submit al completar
   - Validación en tiempo real

5. **`detalle-salida.html`** - Detalle de salida
   - Lista de miembros
   - Lista de gastos
   - Balances individuales
   - Opciones de compartir y editar
   - Acceso a liquidación

6. **`agregar-gasto.html`** - Agregar gasto
   - Upload de foto de recibo
   - Selección de pagador
   - Categorización
   - División personalizada

7. **`liquidacion.html`** - Resumen de liquidación
   - Cálculo optimizado de pagos
   - Balance por persona
   - Desglose de gastos
   - Marcar pagos como completados
   - Compartir resumen

8. **`historial.html`** - Historial de salidas
   - Búsqueda de salidas
   - Filtros por estado (activas/finalizadas)
   - Agrupación por mes
   - Estadísticas generales

9. **`estadisticas.html`** - Estadísticas y análisis
   - Resumen de gastos totales
   - Desglose por categoría
   - Top pagadores
   - Actividad reciente
   - Promedios y tendencias

10. **`perfil.html`** - Perfil de usuario
    - Información del usuario
    - Estadísticas personales
    - Acciones rápidas
    - Opciones de cuenta
    - Exportar datos

11. **`configuracion.html`** - Configuración
    - Preferencias de notificaciones
    - Configuración regional
    - Gestión de datos y privacidad
    - Información de la app

12. **`galeria.html`** - Galería de vistas
    - Navegación visual de todas las vistas
    - Estadísticas del proyecto
    - Enlaces directos a cada vista

### Archivos de Soporte

- **`app.js`** - Lógica principal de la aplicación
  - Clase `SalidasApp` para gestión de datos
  - Clase `ModalManager` para modales personalizados
  - Integración con localStorage
  - Cálculos de balances y liquidación
- **`README.md`** - Esta documentación
```

## 🚀 Características Implementadas

### Gestión de Salidas
- [x] Crear nueva salida con categorías
- [x] Unirse a salida con código de 6 dígitos
- [x] Ver lista de salidas activas
- [x] Ver detalle completo de cada salida
- [x] Compartir código de invitación
- [x] Copiar código al portapapeles

### Gestión de Gastos
- [x] Agregar nuevo gasto
- [x] Asignar quién pagó
- [x] División equitativa automática
- [x] Categorización de gastos
- [x] Subir foto de factura (simulado)
- [x] Ver lista de gastos por salida

### Cálculos y Liquidación
- [x] Cálculo automático de balance por persona
- [x] Optimización de pagos (quién debe a quién)
- [x] Porcentaje de pago completado
- [x] Estadísticas en tiempo real
- [x] Total gastado por salida
- [x] Deudas pendientes

### Sistema de Modales
- [x] Modal de login
- [x] Modal de notificaciones
- [x] Modal de confirmación
- [x] Modal de éxito
- [x] Modal de error
- [x] Modales responsive

### Navegación
- [x] Barra de navegación inferior fija
- [x] Navegación entre vistas con parámetros
- [x] Botón de retroceso funcional
- [x] Links contextuales

## 💾 Almacenamiento de Datos

### LocalStorage Schema

```javascript
{
  "current_user": {
    "id": "user_1",
    "nombre": "María",
    "email": "maria@example.com",
    "avatar": "M",
    "color": "from-purple-400 to-pink-500"
  },
  
  "salidas": [
    {
      "id": "salida_1",
      "nombre": "🍕 Cena con amigos",
      "categoria": "comida",
      "emoji": "🍕",
      "color": "from-orange-400 to-pink-500",
      "codigo": "ABC123",
      "createdAt": "2025-11-21T00:00:00.000Z",
      "estado": "activa",
      "miembros": [...],
      "gastos": [...]
    }
  ]
}
```

## 🎯 Funciones JavaScript Principales

### Clase SalidasApp
```javascript
- getCurrentUser()          // Obtener usuario actual
- getSalidas()             // Obtener todas las salidas
- getSalidaById(id)        // Obtener salida específica
- createSalida(data)       // Crear nueva salida
- addGasto(salidaId, gasto) // Agregar gasto
- calculateBalance(salidaId) // Calcular balances
- joinSalida(codigo)       // Unirse con código
- generateCode()           // Generar código único
```

### Clase ModalManager
```javascript
- show(modalId)            // Mostrar modal
- hide(modalId)            // Ocultar modal
- confirm(title, message, callback) // Modal de confirmación
- success(title, message, callback) // Modal de éxito
- error(title, message)    // Modal de error
```

## 🎨 Sistema de Diseño

### Colores por Categoría
```css
Comida:   from-orange-400 to-pink-500
Viaje:    from-blue-500 to-cyan-500
Ocio:     from-purple-500 to-pink-500
Casa:     from-green-500 to-emerald-500
Fiesta:   from-yellow-500 to-orange-500
Otro:     from-gray-500 to-gray-600
```

### Breakpoints Responsive
```css
sm:  640px  (móviles grandes)
md:  768px  (tablets)
lg:  1024px (desktop)
```

### Espaciado
```css
Padding contenedor: px-4 sm:px-6
Padding botones:    py-3 sm:py-4
Gap entre elementos: gap-3 sm:gap-4
```

## 🔧 Cómo Usar

### 1. Abrir la Aplicación
```
Abre index.html en tu navegador
```

### 2. Crear una Salida
```
1. Click en "Comenzar"
2. Click en "Nueva salida"
3. Ingresa nombre y selecciona categoría
4. Click en "Continuar"
5. Comparte el código generado
```

### 3. Unirse a una Salida
```
1. Click en "Unirse"
2. Ingresa el código de 6 dígitos
3. Automáticamente te unes al grupo
```

### 4. Agregar un Gasto
```
1. Entra a una salida
2. Click en "Agregar gasto"
3. Completa el formulario
4. Click en "Guardar gasto"
```

### 5. Ver Liquidación
```
1. Entra a una salida
2. Click en "Ver resumen"
3. Revisa quién debe a quién
4. Marca pagos como completados
```

## 📱 Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (iOS 12+)
- ✅ Chrome Mobile (Android)
- ✅ Safari Mobile (iOS)

## 🔒 Privacidad

- Todos los datos se almacenan localmente en el navegador
- No hay conexión a servidor
- Los datos persisten solo en tu dispositivo
- Puedes limpiar los datos borrando localStorage

## 🐛 Limitaciones Conocidas

- No hay sincronización entre dispositivos
- No hay autenticación real
- Las fotos de facturas son simuladas
- No hay notificaciones push reales
- El código QR es decorativo

## 🚀 Próximas Mejoras

- [ ] Backend real con API
- [ ] Base de datos en la nube
- [ ] Sincronización en tiempo real
- [ ] OCR para facturas
- [ ] Notificaciones push
- [ ] Integración de pagos
- [ ] Chat grupal
- [ ] Exportar a PDF/Excel
- [ ] Modo oscuro
- [ ] Multi-idioma

## 📄 Licencia

Proyecto de demostración - Uso educativo

---

**Desarrollado con ❤️ usando Tailwind CSS y JavaScript Vanilla**

*Sin conflictos, solo buenos momentos* 🎉
