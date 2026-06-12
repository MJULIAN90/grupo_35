# 🌐 API vs REST vs RESTful

---

# 1️⃣ API

## 📌 Significado

```text
API = Application Programming Interface
```

---

# 🧠 ¿Qué es?

Una API es simplemente:

# 📞 una forma de comunicación entre sistemas

Permite que:

- frontend hable con backend
- apps hablen entre sí
- servicios intercambien datos

---

# 🌍 Ejemplo

```http
GET /users
```

El cliente pide usuarios y el servidor responde.

Eso YA es una API.

---

# 🚀 Importante

API NO dice cómo debe diseñarse.

Solo significa:

```text
“interfaz para comunicarse”
```

---

# 🌐 Tipos de APIs

| Tipo |
|---|
| REST |
| GraphQL |
| SOAP |
| gRPC |
| WebSocket |

Todas son APIs.

---

# 2️⃣ REST

## 📌 Significado

```text
REST = Representational State Transfer
```

---

# 🧠 ¿Qué es?

REST es:

# 📜 un estilo arquitectónico

o un conjunto de reglas/ideas para diseñar APIs.

---

# 🚀 REST propone:

✅ usar HTTP  
✅ usar recursos (`/users`)  
✅ usar métodos HTTP (`GET`, `POST`, etc.)  
✅ comunicación stateless  
✅ URLs coherentes  
✅ cacheable  

---

# 🌍 Ejemplo REST

```http
GET /users
POST /users
GET /users/1
```

---

# 🎯 Importante

REST NO es:

❌ una librería  
❌ un framework  
❌ un protocolo  

Es solo una arquitectura o estilo.

---

# 3️⃣ RESTful

## 📌 Significado

```text
RESTful = “que sigue REST”
```

---

# 🧠 ¿Qué es?

Una API RESTful es:

# ✅ una API que implementa correctamente los principios REST

---

# 🌍 Ejemplo RESTful

```http
GET /users
POST /users
GET /users/1
PUT /users/1
DELETE /users/1
```

---

# ❌ Poco RESTful

```http
POST /getUsers
POST /deleteUser
```

Porque no usa bien recursos ni métodos HTTP.

---

# 🚀 IMPORTANTE

Una API puede ser RESTful aunque NO tenga CRUD completo.

Por ejemplo:

```http
GET /products
GET /products/1
```

sigue siendo RESTful si respeta REST.

---

# 🎯 Resumen FINAL

| Concepto | Qué es |
|---|---|
| API | forma de comunicación entre sistemas |
| REST | reglas/arquitectura para diseñar APIs |
| RESTful | API que sigue REST correctamente |

---

# 🧠 Analogía fácil

| Concepto | Analogía |
|---|---|
| API | la puerta para pedir comida 🍔 |
| REST | las reglas del restaurante 📜 |
| RESTful | restaurante que sigue esas reglas ✅ |

---

# 🎯 Frase importante

> Toda API RESTful es una API, pero no toda API es RESTful.