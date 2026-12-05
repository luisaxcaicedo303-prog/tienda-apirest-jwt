# Tienda API REST - Spring Boot

API REST desarrollada con **Java y Spring Boot** para gestionar productos, ventas y detalles de venta. El proyecto implementa operaciones CRUD, persistencia de datos con MySQL, validación de información y autenticación mediante tokens JWT.

Incluye una interfaz web desarrollada con HTML, CSS y JavaScript que consume los servicios del backend.

## Tecnologías utilizadas

- Java 17
- Spring Boot 4.1.0
- Spring Web MVC
- Spring Data JPA
- Spring Security
- JSON Web Token (JWT)
- MySQL
- Maven
- Lombok
- SpringDoc OpenAPI / Swagger
- HTML5, CSS3 y JavaScript

## Funcionalidades

### Autenticación
- Inicio de sesión mediante usuario y contraseña.
- Generación de tokens JWT.
- Validación de tokens en las solicitudes protegidas.
- Control de acceso a los endpoints mediante Spring Security.

### Gestión de productos
- Registrar productos.
- Consultar todos los productos.
- Consultar productos por ID.
- Buscar productos por nombre.
- Actualizar información.
- Eliminar productos.

### Gestión de ventas
- Registrar ventas.
- Consultar todas las ventas.
- Consultar ventas por ID.
- Filtrar ventas por valor.
- Consultar ventas entre fechas.
- Actualizar y eliminar ventas.

### Gestión de detalles de venta
- Registrar detalles de venta.
- Consultar detalles.
- Consultar detalles por ID.
- Buscar detalles por producto o venta.
- Filtrar por cantidad.
- Actualizar y eliminar registros.

## Arquitectura del proyecto

El backend está organizado por responsabilidades:

```text
backend/
└── src/
    ├── main/
    │   ├── java/com/k4/proyecto_k4/
    │   │   ├── auth/
    │   │   ├── config/
    │   │   ├── controller/
    │   │   ├── dto/
    │   │   │   ├── request/
    │   │   │   └── response/
    │   │   ├── exception/
    │   │   ├── mapper/
    │   │   ├── model/
    │   │   ├── repository/
    │   │   └── service/
    │   │       └── impl/
    │   └── resources/
    └── test/

frontend/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Endpoints principales

| Recurso | Método | Endpoint |
|---|---|---|
| Autenticación | POST | `/auth/login` |
| Productos | POST | `/api/producto` |
| Productos | GET | `/api/producto` |
| Producto por ID | GET | `/api/producto/{id}` |
| Buscar producto | GET | `/api/producto/buscarPorNombre?nombre={nombre}` |
| Actualizar producto | PUT | `/api/producto/{id}` |
| Eliminar producto | DELETE | `/api/producto/{id}` |
| Ventas | POST | `/api/venta` |
| Ventas | GET | `/api/venta` |
| Venta por ID | GET | `/api/venta/{id}` |
| Filtrar ventas | GET | `/api/venta/mayorOIgualQue?total={total}` |
| Filtrar por fechas | GET | `/api/venta/filtroEntreFechas?fechaInicio={fechaInicio}&fechaFin={fechaFin}` |
| Detalles | POST | `/api/detalle` |
| Detalles | GET | `/api/detalle` |
| Detalle por ID | GET | `/api/detalle/{id}` |
| Detalles por producto | GET | `/api/detalle/producto/{id}` |
| Detalles por venta | GET | `/api/detalle/venta/{id}` |
| Filtrar detalles | GET | `/api/detalle/filtro?cantidades={cantidad}` |

## Documentación de la API

El proyecto utiliza SpringDoc OpenAPI para documentar los servicios.

Con el backend en ejecución, puedes consultar Swagger UI en:

```text
http://localhost:8080/swagger-ui/index.html
```

## Instalación y ejecución

### Requisitos

- JDK 17 o superior.
- MySQL.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/luisaxcaicedo303-prog/tienda-apirest-jwt.git
```

### 2. Configurar la base de datos

Crear una base de datos en MySQL y configurar las siguientes variables de entorno:

```text
DB_HOST=localhost
DB_PORT=3306
DB_NAME=nombre_de_la_base_de_datos
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
```

El proyecto utiliza Hibernate para actualizar la estructura de las tablas mediante la configuración JPA.

### 3. Ejecutar el backend

Ingresar a la carpeta `backend`:

```bash
cd backend
```

Ejecutar la aplicación con Maven Wrapper:

```bash
./mvnw spring-boot:run
```

En Windows:

```bash
mvnw.cmd spring-boot:run
```

El backend estará disponible en:

```text
http://localhost:8080
```

### 4. Ejecutar el frontend

Abrir la carpeta `frontend` con Visual Studio Code y ejecutar `index.html` mediante Live Server.

La interfaz está configurada para comunicarse con el backend local en el puerto 8080.

## Pruebas

El proyecto incluye una estructura inicial de pruebas con JUnit y Spring Boot Test.

## Autora

**Luisa Fernanda Caicedo**

Estudiante de Ingeniería de Sistemas.

Proyecto académico desarrollado como práctica de construcción de API REST con Spring Boot.
