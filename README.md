# TechNova - E-commerce Completo

Una aplicación web completa de e-commerce para una tienda de tecnología con todas las funcionalidades modernas de una tienda en línea.

## Descripción

TechNova es una aplicación web de comercio electrónico completa que incluye todas las características esenciales de una tienda en línea moderna. Construida con HTML5, CSS3 (Tailwind CSS), y JavaScript vanilla, ofrece una experiencia de usuario fluida con navegación SPA (Single Page Application), gestión de carrito y lista de deseos, sistema de autenticación, filtrado de productos, y proceso de checkout.

## Características Principales

### 🛒 Gestión de Carrito
- Agregar/remover productos del carrito
- Actualizar cantidades de productos
- Cálculo automático de subtotales, impuestos y envío
- Persistencia en localStorage
- Contador en tiempo real en el header

### ❤️ Lista de Deseos (Wishlist)
- Agregar/quitar productos de la wishlist
- Visualización dedicada de productos guardados
- Integración con el carrito de compras
- Persistencia en localStorage

### 🔐 Sistema de Autenticación
- Modal de inicio de sesión
- Registro de nuevos usuarios
- Validación de formularios
- Gestión de estado de usuario

### 🏪 Catálogo de Productos
- 6 productos iniciales con información completa
- Sistema de filtrado por categoría, precio y calificación
- Ordenamiento por nombre, precio y rating
- Vista detallada de productos individuales
- Sistema de calificaciones con estrellas

### 📱 Navegación SPA
- Navegación sin recarga de página
- Páginas dedicadas: Inicio, Productos, Carrito, Wishlist, Acerca de, Contacto
- Header sticky con navegación responsive
- Estados activos en el menú

### 🛍️ Proceso de Checkout
- Formulario completo de información de envío
- Opciones de método de pago (simulado)
- Resumen del pedido con cálculos
- Validación de formulario

### 🎨 Interfaz de Usuario
- Diseño responsivo con Tailwind CSS
- Animaciones y transiciones suaves
- Notificaciones toast para feedback
- Modales para formularios
- Tema moderno con gradientes y efectos hover

### 📊 Características Técnicas
- Arquitectura de aplicación de una sola página
- Gestión de estado en memoria con localStorage
- Manipulación dinámica del DOM
- Event-driven programming
- Validación de formularios del lado cliente

## Estructura de Archivos

```
/
├── index.html          # Estructura HTML principal con todas las páginas
├── styles.css          # Estilos CSS personalizados
├── script.js           # Lógica JavaScript completa
└── README.md           # Documentación del proyecto
```

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Tailwind CSS para diseño utility-first
- **JavaScript ES6+**: Funcionalidades interactivas y gestión de estado
- **Font Awesome**: Iconografía moderna
- **Google Fonts**: Tipografía Inter para mejor legibilidad
- **LocalStorage**: Persistencia de datos del cliente

## Funcionalidades Detalladas

### Gestión de Estado
```javascript
// Variables globales para estado de la aplicación
let cart = [];           // Productos en el carrito
let wishlist = [];       // Productos en la wishlist
let currentUser = null;  // Usuario autenticado
let currentProduct = null; // Producto actualmente visualizado
```

### Navegación SPA
```javascript
function navigateTo(page) {
    // Oculta todas las páginas
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Muestra la página seleccionada
    document.getElementById(page + '-page').classList.add('active');
}
```

### Gestión del Carrito
```javascript
function addToCart(productId) {
    // Lógica para agregar productos al carrito
    // Actualización del contador
    // Persistencia en localStorage
}

function updateCartQuantity(productId, newQuantity) {
    // Actualización de cantidades
    // Recálculo de totales
}
```

### Sistema de Filtrado
```javascript
function filterProducts() {
    // Filtrado por categoría, precio y rating
    // Actualización dinámica de la vista de productos
}
```

## Instalación y Uso

1. **Clonar o descargar** los archivos del proyecto
2. **Abrir `index.html`** en un navegador web moderno
3. **Navegar** por las diferentes secciones usando el menú superior
4. **Interactuar** con los productos: agregar al carrito, wishlist, filtros
5. **Probar el checkout** con datos de ejemplo

## Funcionalidades Interactivas

### Carrito de Compras
- **Agregar productos**: Click en el botón "+" en cualquier tarjeta de producto
- **Ver carrito**: Click en el icono del carrito en el header
- **Modificar cantidades**: Usar los botones +/- o editar directamente
- **Remover productos**: Click en el icono de basura
- **Proceder al pago**: Botón "Proceder al Pago" cuando hay items

### Lista de Deseos
- **Agregar a wishlist**: Click en el corazón en las tarjetas de producto
- **Ver wishlist**: Click en el icono de corazón en el header
- **Mover al carrito**: Botón "Agregar al Carrito" desde la wishlist

### Sistema de Autenticación
- **Iniciar sesión**: Click en "Iniciar Sesión" en el header
- **Registro**: Opción "Regístrate" en el modal de login
- **Validación**: Campos requeridos y verificación de contraseñas

### Filtrado de Productos
- **Por categoría**: Auriculares, Smartwatches, Laptops, Accesorios
- **Por precio**: Rangos predefinidos ($0-300, $300-600, etc.)
- **Por rating**: 4+ estrellas, 3+ estrellas
- **Ordenamiento**: Nombre, precio ascendente/descendente, mejor rating

## Estructura de Datos

### Producto
```javascript
{
    id: 1,
    name: "Auriculares NoiseCancel Pro",
    price: 299,
    originalPrice: 375, // Opcional para descuentos
    image: "url_de_imagen",
    category: "auriculares",
    rating: 5,
    reviews: 128,
    description: "Descripción del producto",
    features: ["Característica 1", "Característica 2"],
    inStock: true,
    discount: 20, // Porcentaje opcional
    isNew: false // Flag para productos nuevos
}
```

### Item del Carrito
```javascript
{
    ...productData, // Todos los campos del producto
    quantity: 2     // Cantidad seleccionada
}
```

## API y Eventos

### Eventos del DOM
- `DOMContentLoaded`: Inicialización de la aplicación
- `submit`: Validación y envío de formularios
- `change`: Filtros y ordenamiento
- `click`: Navegación e interacciones

### Funciones Principales
- `navigateTo(page)`: Navegación entre páginas
- `addToCart(productId)`: Agregar producto al carrito
- `toggleWishlist(productId)`: Agregar/quitar de wishlist
- `filterProducts()`: Aplicar filtros activos
- `loadCart()`: Renderizar contenido del carrito
- `handleCheckout(event)`: Procesar pedido

## Diseño y UX

### Paleta de Colores
- **Primary**: `#2563eb` (Azul principal)
- **Secondary**: `#1e40af` (Azul oscuro)
- **Accent**: `#0ea5e9` (Azul claro)
- **Dark**: `#0f172a` (Fondo oscuro)

### Componentes UI
- **Botones**: Gradientes con efectos hover
- **Tarjetas**: Sombras y transformaciones
- **Modales**: Centrados con overlay
- **Formularios**: Validación visual
- **Notificaciones**: Toast en esquina inferior derecha

### Responsive Design
- **Mobile-first**: Optimizado para dispositivos móviles
- **Breakpoints**: sm, md, lg para diferentes tamaños
- **Flexbox/Grid**: Layouts adaptativos
- **Navigation**: Collapsible en móviles

## Persistencia de Datos

La aplicación utiliza `localStorage` para mantener el estado entre sesiones:

```javascript
// Guardar datos
localStorage.setItem('cart', JSON.stringify(cart));
localStorage.setItem('wishlist', JSON.stringify(wishlist));

// Cargar datos
cart = JSON.parse(localStorage.getItem('cart')) || [];
wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
```

## Validación y Seguridad

### Validación del Lado Cliente
- Campos requeridos en formularios
- Validación de email con regex
- Verificación de coincidencia de contraseñas
- Validación de números de tarjeta (básica)

### Sanitización
- Escape de contenido HTML dinámico
- Validación de entrada de usuario
- Prevención de XSS básico

## Próximas Mejoras

- Integración con API backend real
- Sistema de pagos real (Stripe, PayPal)
- Autenticación con JWT
- Base de datos de productos
- Sistema de reseñas de usuarios
- Búsqueda avanzada de productos
- Notificaciones push
- Progressive Web App (PWA)

## Contribución

Este proyecto fue desarrollado como parte del curso de Proyecto Integrador I. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## Autor

Proyecto desarrollado como parte del curso de Proyecto Integrador I - Universidad Tecnológica