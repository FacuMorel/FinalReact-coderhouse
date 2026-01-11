# E-commerce React - Proyecto Final Coderhouse

Aplicación web de e-commerce desarrollada con React, Firebase Firestore y React Router. Permite a los usuarios navegar por un catálogo de productos tecnológicos, gestionar un carrito de compras y realizar compras guardando las órdenes en la nube.

## 📋 Descripción

Esta es una Single Page Application (SPA) de e-commerce que implementa las mejores prácticas de React, incluyendo:
- Componentes contenedores y de presentación
- Context API para estado global del carrito
- React Router para navegación sin recargas
- Firebase Firestore como base de datos en la nube
- Manejo de eventos y validaciones
- Renderizado condicional

## 🚀 Características Principales

### Catálogo de Productos
- ✅ Listado dinámico de productos desde Firestore
- ✅ Filtrado por categorías (Notebooks, Tablets, Smartphones, Accesorios)
- ✅ Vista de detalle de cada producto
- ✅ Información completa: nombre, descripción, precio, imagen, stock
- ✅ Validación de stock disponible
- ✅ Renderizado condicional de mensajes (producto sin stock, últimas unidades)

### Carrito de Compras
- ✅ Agregar productos al carrito con cantidad específica
- ✅ Visualizar todos los productos agregados
- ✅ Modificar cantidades (incrementar/decrementar)
- ✅ Eliminar productos individuales del carrito
- ✅ Vaciar carrito completo
- ✅ Cálculo automático de subtotales y total
- ✅ Validación de stock al modificar cantidades
- ✅ Persistencia en localStorage
- ✅ Widget con contador de items en tiempo real

### Proceso de Compra
- ✅ Formulario de checkout básico
- ✅ Validación de campos (nombre, email, teléfono)
- ✅ Guardar orden completa en Firestore
- ✅ Mostrar ID de orden al usuario
- ✅ Limpiar carrito después de la compra exitosa

### Navegación
- ✅ Navegación SPA sin recargas de página
- ✅ Rutas dinámicas para categorías y productos
- ✅ Barra de navegación con enlaces a categorías
- ✅ Widget de carrito visible en toda la aplicación

## 🛠️ Tecnologías Utilizadas

- **React 18.3.1** - Biblioteca para interfaces de usuario
- **React Router DOM 7.12.0** - Enrutamiento para React
- **Firebase 12.7.0** - Servicios en la nube
  - Firestore - Base de datos NoSQL
- **Vite 7.2.4** - Herramienta de construcción
- **CSS3** - Estilos (sin frameworks)

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── AddProducts/          # Componente para agregar productos a Firestore
│   │   ├── AddProducts.jsx
│   │   └── AddProducts.css
│   ├── Cart/                 # Vista del carrito de compras
│   │   ├── Cart.jsx
│   │   └── Cart.css
│   ├── CartItem/             # Item individual en el carrito
│   │   ├── CartItem.jsx
│   │   └── CartItem.css
│   ├── CartWidget/           # Widget del carrito (contador)
│   │   ├── CartWidget.jsx
│   │   └── CartWidget.css
│   ├── Checkout/             # Formulario de compra
│   │   ├── Checkout.jsx
│   │   └── Checkout.css
│   ├── Item/                 # Card de producto (presentación)
│   │   ├── Item.jsx
│   │   └── Item.css
│   ├── ItemCount/            # Selector de cantidad
│   │   ├── ItemCount.jsx
│   │   └── ItemCount.css
│   ├── ItemDetail/           # Detalle de producto (presentación)
│   │   ├── ItemDetail.jsx
│   │   └── ItemDetail.css
│   ├── ItemDetailContainer/  # Contenedor del detalle
│   │   ├── ItemDetailContainer.jsx
│   │   └── ItemDetailContainer.css
│   ├── ItemList/             # Lista de productos (presentación)
│   │   ├── ItemList.jsx
│   │   └── ItemList.css
│   ├── ItemListContainer/    # Contenedor de la lista
│   │   ├── ItemListContainer.jsx
│   │   └── ItemListContainer.css
│   └── NavBar/               # Barra de navegación
│       ├── NavBar.jsx
│       └── NavBar.css
├── context/
│   └── CartContext.jsx       # Context API para el carrito
├── data/
│   └── products.js           # Datos mock de productos (24 productos)
├── services/
│   ├── firebase.js           # Configuración de Firebase
│   ├── products.js           # Servicios para obtener productos
│   └── orders.js             # Servicios para crear órdenes
├── utils/
│   └── addProductsToFirestore.js  # Utilidad para poblar Firestore
├── App.jsx                   # Componente principal con rutas
├── App.css
├── main.jsx                  # Punto de entrada
└── index.css                 # Estilos globales
```

## 🎯 Arquitectura de Componentes

### Separación Contenedor/Presentación

**Contenedores (Container Components):**
- `ItemListContainer`: Maneja la lógica de obtención de productos desde Firestore
- `ItemDetailContainer`: Maneja la lógica de obtención de un producto específico

**Presentación (Presentational Components):**
- `ItemList`: Renderiza la lista de productos
- `Item`: Muestra la tarjeta de un producto
- `ItemDetail`: Muestra el detalle completo de un producto
- `ItemCount`: Selector de cantidad con validaciones

### Context API

- `CartContext`: Proporciona estado global del carrito a toda la aplicación
  - Funciones: `addItem`, `removeItem`, `updateQuantity`, `clearCart`
  - Propiedades: `cart`, `getTotalQuantity`, `getTotalPrice`

## 🔥 Configuración de Firebase

### Estructura de Datos en Firestore

#### Colección: `products`
```javascript
{
  name: "MacBook Pro 16\" M3 Pro",
  description: "Notebook de alto rendimiento...",
  price: 3299,
  image: "https://...",
  category: "notebooks",  // notebooks | tablets | smartphones | accesorios
  stock: 15
}
```

#### Colección: `orders`
```javascript
{
  buyer: {
    name: "Juan Pérez",
    email: "juan@example.com",
    phone: "+54 11 1234-5678"
  },
  items: [
    {
      id: "1",
      name: "MacBook Pro...",
      price: 3299,
      quantity: 2,
      stock: 15
    }
  ],
  total: 6598
}
```

### Reglas de Seguridad

Configura las reglas en Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Productos: lectura pública, escritura para desarrollo
    match /products/{document=**} {
      allow read: if true;
      allow write: if true;  // En producción, agregar autenticación
    }
    
    // Órdenes: solo escritura, lectura con autenticación
    match /orders/{document=**} {
      allow read, write: if true;  // En producción, usar request.auth != null
    }
  }
}
```

## 📦 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd ProyectoFinal-Coder
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

Las credenciales de Firebase ya están configuradas en `src/services/firebase.js`:
- Proyecto: `ecommerce-72351`
- Firestore Database habilitada

### 4. Configurar reglas de Firestore

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona el proyecto `ecommerce-72351`
3. Firestore Database → Reglas
4. Configura las reglas según el código anterior
5. Haz clic en "Publicar"

### 5. Poblar la base de datos con productos

1. Ejecuta la aplicación:
```bash
npm run dev
```

2. Navega a: `http://localhost:5173/add-products`

3. Haz clic en "Agregar Productos" (solo ejecutar una vez)

4. Verifica en Firebase Console que los productos se hayan creado

### 6. Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🎮 Uso de la Aplicación

### Navegación

- **Inicio** (`/`): Listado completo de todos los productos
- **Categorías** (`/category/:categoryId`): Productos filtrados por categoría
  - `/category/notebooks`
  - `/category/tablets`
  - `/category/smartphones`
  - `/category/accesorios`
- **Detalle** (`/item/:itemId`): Vista detallada de un producto
- **Carrito** (`/cart`): Vista del carrito de compras
- **Checkout** (`/checkout`): Formulario para finalizar compra

### Flujo de Compra

1. **Explorar productos**: Navega por el catálogo o filtra por categoría
2. **Ver detalle**: Haz clic en un producto para ver información completa
3. **Agregar al carrito**: Selecciona cantidad y agrega al carrito
4. **Gestionar carrito**: Modifica cantidades o elimina productos
5. **Comprar**: Haz clic en "Comprar" y completa el formulario
6. **Confirmación**: Recibe el ID de tu orden

## 🧩 Componentes Clave

### ItemCount
Componente que permite seleccionar la cantidad de productos:
- Validación de mínimo (1 unidad)
- Validación de máximo (stock disponible)
- Se oculta después de agregar al carrito
- Opción para agregar más unidades

### CartContext
Context API que maneja todo el estado del carrito:
- Persistencia automática en localStorage
- Cálculos de totales
- Validaciones de stock
- Funciones para manipular el carrito

## 📝 Catálogo de Productos

El proyecto incluye un catálogo de 24 productos tecnológicos:

- **5 Notebooks**: MacBook Pro, Dell XPS, Lenovo ThinkPad, HP Spectre, ASUS ROG
- **5 Tablets**: iPad Pro, Samsung Galaxy Tab, Surface Pro, iPad Air, Fire Max
- **6 Smartphones**: iPhone 15 Pro Max, Galaxy S24, Pixel 8 Pro, OnePlus 12, Xiaomi 14, iPhone 15
- **8 Accesorios**: AirPods Pro, Sony WH-1000XM5, Apple Watch, Galaxy Watch, Mouse, Teclado, Cargador, Dock

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo en http://localhost:5173

# Producción
npm run build        # Construye la aplicación para producción
npm run preview      # Previsualiza la build de producción
```

## ✅ Funcionalidades Implementadas

### Requisitos del Proyecto
- ✅ Listado y detalle de productos
- ✅ Separación contenedores/presentación
- ✅ Componente ItemCount con validaciones
- ✅ Ocultar ItemCount después de agregar al carrito
- ✅ Navegación con React Router (SPA)
- ✅ Context para el carrito de compras
- ✅ CartWidget con contador
- ✅ Firebase Firestore configurado
- ✅ Consultas a Firestore para productos
- ✅ Guardar órdenes en Firestore
- ✅ Renderizado condicional (loaders, mensajes)
- ✅ Mostrar ID de orden al usuario

## 🎨 Estilos

El proyecto utiliza CSS puro sin frameworks, con:
- Diseño responsive
- Variables CSS para colores principales
- Animaciones y transiciones suaves
- Estados hover y focus
- Media queries para dispositivos móviles

## 🐛 Solución de Problemas

### Los productos no se muestran
1. Verifica que las reglas de Firestore permitan lectura
2. Comprueba que los productos estén agregados en Firestore
3. Revisa la consola del navegador para errores

### Error al agregar productos
1. Verifica las reglas de Firestore (permitir escritura)
2. Comprueba la conexión a Firebase
3. Revisa que el proyecto de Firebase esté correctamente configurado

### Error al crear orden
1. Verifica las reglas de Firestore para la colección `orders`
2. Comprueba que todos los campos del formulario estén completos
3. Revisa la consola para más detalles del error

## 📄 Licencia

Este proyecto fue desarrollado como proyecto final del curso de React en Coderhouse.

## 👤 Autor

Proyecto Final - Curso React - Coderhouse

---

**Nota**: Este es un proyecto educativo. Para uso en producción, se recomienda implementar autenticación de usuarios, validación de pagos, y mejorar las reglas de seguridad de Firestore.
