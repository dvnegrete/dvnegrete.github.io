# CHANGES.md — Instrucciones de actualización para el sitio personal

> Este archivo fue generado para ser usado con **Claude Code**.
> Contiene los cambios de contenido a aplicar en el sitio dvnegrete.github.io.
> Claude Code debe explorar la carpeta `src/` para localizar los archivos correctos y aplicar cada cambio.

---

## Instrucciones generales para Claude Code

1. Explora la estructura de `src/` para identificar dónde vive el contenido de las secciones **"Sobre mí"** y **"Skills"** (pueden ser componentes `.vue`, `.tsx`, archivos de datos `.ts`, `.json`, o constantes).
2. Aplica los cambios descritos abajo **sin modificar estilos, lógica ni estructura de componentes** — solo contenido textual y listas de datos.
3. Si el contenido está hardcodeado en el template, edítalo ahí. Si está en un archivo de datos/constantes separado, edítalo en ese archivo.
4. Al final, actualiza también el `README.md` del repositorio con la descripción mejorada.

---

## 1. Sección "Sobre mí" — Actualizar descripción principal

### Texto actual (a reemplazar):
> "Soy Frontend & Full Stack Developer desde 2021. Vivo en México. Me apasiona desarrollar soluciones con las tecnologías más nuevas, por lo que estoy en constante aprendizaje. También sigo mejorando cada día que pasa la legibilidad de mi código en cada nuevo proyecto. Aunque mis principales habilidades se centran en Javascript y Typescript, también conozco lo básico de Java, Python y Go (Goland), y deseo seguir aprendiendo más de estos dos últimos."

### Texto nuevo (reemplazar con esto):
> "Soy Full Stack Developer con más de 4 años de experiencia en el ecosistema JavaScript/TypeScript, especializado en construir aplicaciones escalables con React, Vue.js, Angular, Node.js y NestJS. He trabajado en entornos Scrum desarrollando soluciones para el sector financiero, colaborando con Citibanamex Empresarial. Aplico Clean Architecture y principios SOLID para escribir código mantenible y bien estructurado. También tengo experiencia con Google Cloud Platform (Cloud Run, Cloud Functions, Cloud Build) e integración de IA generativa en aplicaciones. Además de mi stack principal en JS/TS, tengo nociones de Python, Java y Go, y sigo expandiendo mis conocimientos continuamente."

### Cambios clave realizados:
- Se eliminó "Frontend &" — el título correcto es solo "Full Stack Developer"
- Se especificó "más de 4 años de experiencia"
- Se añadió mención de Citibanamex Empresarial (experiencia laboral real)
- Se añadió Clean Architecture y principios SOLID
- Se añadió GCP con servicios específicos
- Se añadió mención de IA generativa
- Se eliminaron frases genéricas como "me apasiona" y "estoy en constante aprendizaje"

---

## 2. Sección "Skills" — Agregar tecnologías faltantes

Busca el archivo o componente donde se definen las categorías y tecnologías de Skills.
Puede ser un array/objeto en TypeScript, un JSON, o directamente en el template.

### 2a. En la categoría "Frameworks & Library" — AGREGAR:

```
NestJS
TanStack Query (React Query)
```

Si la categoría usa badges de shields.io, los URLs son:
- NestJS: `https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white`
- TanStack Query: `https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white`

### 2b. NUEVA categoría — "Testing":

Crear una nueva categoría llamada **"Testing"** con las siguientes tecnologías:

```
Jest
Playwright
```

Badges:
- Jest: `https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white`
- Playwright: `https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white`

> Nota: Jest ya puede estar en "Otras tecnologías" — si es así, moverlo a esta nueva categoría "Testing".

### 2c. NUEVA categoría — "Arquitectura & Buenas Prácticas":

Crear una nueva categoría llamada **"Arquitectura & Buenas Prácticas"** con el siguiente contenido en texto (sin badges, como lista o tags de texto):

```
Clean Architecture
Principios SOLID
Design Patterns
Dependency Injection
Scrum / Metodologías Ágiles
```

### 2d. En la categoría "Cloud" — REORGANIZAR:

La categoría Cloud actualmente mezcla servicios reales con plataformas de deploy básicas.
Hacer los siguientes ajustes:

**Mantener con énfasis (experiencia real/profesional):**
- Google Cloud Platform
- Azure Functions
- Bitbucket
- GitHub

**Mover o reducir énfasis (plataformas de uso básico/personal):**
- Railway
- Render
- Amazon AWS
- Microsoft Azure

Si la implementación lo permite, considera separar en dos sub-secciones:
- "Cloud Platforms" (GCP, AWS, Azure)
- "Deploy & DevOps" (Railway, Render, GitHub Actions, Bitbucket)

**AGREGAR en Cloud/DevOps:**
```
GitHub Actions
```
Badge: `https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white`

### 2e. En la categoría "BD's" — verificar Prisma:

Prisma actualmente aparece en Cloud — si existe esa entrada, **moverla** a la categoría de Bases de Datos, ya que es un ORM, no un servicio cloud.

---

## 3. Actualizar README.md del repositorio

### Reemplazar el bloque de descripción actual:

**Texto actual:**
```
Soy Frontend & Full Stack Developer desde 2021. Vivo en México. Me apasiona desarrollar soluciones con las tecnologías más nuevas...
```

**Texto nuevo:**
```markdown
## Hola, soy Damián V.N.

Full Stack Developer con más de 4 años de experiencia en el ecosistema **JavaScript/TypeScript**.

Especializado en:
- Frontend: React, Vue.js, Angular
- Backend: Node.js, NestJS, Express
- Cloud: Google Cloud Platform (Cloud Run, Cloud Functions, Cloud Build)
- Bases de datos: PostgreSQL, MySQL, MongoDB
- Prácticas: Clean Architecture, SOLID, CI/CD con GitHub Actions

He colaborado en proyectos del sector financiero (Citibanamex Empresarial) y educativo (CECATI 13),
aplicando metodologías Scrum y estándares de calidad de código con testing (Jest, Playwright).

También exploro integración de IA generativa (RAG, LLMs, embeddings) en aplicaciones web.
```

---

## 4. Verificaciones finales

Después de aplicar los cambios, verificar:

- [ ] El título "Frontend & Full Stack Developer" fue reemplazado por "Full Stack Developer"
- [ ] La descripción de "Sobre mí" ya no contiene "me apasiona" ni "en constante aprendizaje"
- [ ] NestJS aparece en Frameworks & Library
- [ ] TanStack Query aparece en Frameworks & Library
- [ ] Existe la categoría "Testing" con Jest y Playwright
- [ ] Existe la categoría "Arquitectura & Buenas Prácticas"
- [ ] GitHub Actions aparece en Cloud/DevOps
- [ ] Prisma está en BDs, no en Cloud
- [ ] El README.md fue actualizado

---

*Generado el 23/02/2026 con base en el análisis del perfil profesional de Damián V.N.*
