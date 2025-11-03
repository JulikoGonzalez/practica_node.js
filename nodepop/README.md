# 🛍️ Nodepop

Proyecto práctico desarrollado con **Node.js**, **Express** y **MongoDB**.  
Permite iniciar sesión con un nombre de usuario, crear, listar y eliminar productos personales.

---

## 🚀 Cómo arrancar el proyecto

### 1️⃣ Instalar las dependencias
Desde la carpeta del proyecto (nodepop), ejecuta:

    npm install

---

### 2️⃣ Iniciar MongoDB
En una nueva terminal:

    mongod

> Asegúrate de que MongoDB esté en ejecución antes de continuar.

---

### 3️⃣ Inicializar la base de datos
Esto borrará los productos existentes (si los hubiera) y cargará datos de ejemplo.

    node initDB.js

Si todo va bien, verás un mensaje como:

    ✅ Base de datos inicializada correctamente.

---

### 4️⃣ Iniciar la aplicación
Ejecuta:

    npm start

Luego abre el navegador y entra en:  
👉 [http://localhost:3000](http://localhost:3000)

---

## 🧰 Funcionalidades

- Login simple (sin contraseña, solo nombre de usuario)
- Creación de productos con nombre, precio y tags
- Visualización de productos propios
- Eliminación de productos del usuario logueado
- Sesión persistente con **express-session**

---

## 📦 Tecnologías utilizadas
- Node.js  
- Express  
- MongoDB + Mongoose  
- EJS (plantillas de vistas)  
- Express-session (gestión de sesiones)

---

## 👨‍💻 Autor
**Julio José Varas González**  
Práctica del módulo **Backend con Node.js — KeepCoding Web 19**
