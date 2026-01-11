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

Este proyecto fue desarrollado como proyecto final del curso de React en Coderhouse.

Proyecto Final - Curso React - Coderhouse

