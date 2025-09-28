# Patients Frontend (Angular + PrimeNG)

Aplicación frontend desarrollada en **Angular 16** con **PrimeNG** para consumir la API de pacientes creada en la primera parte de la prueba técnica.  

Incluye:
- CRUD completo (Crear, Leer, Editar, Eliminar).
- Listado paginado con filtros y búsqueda.
- Vista de detalle de paciente.
- Validaciones de formularios reactivas.
- Exportación a CSV.
- Manejo de errores global con interceptor.
- Feedback visual (loading, toasts, confirm dialogs).
- Pruebas unitarias (3 con Jasmine + Karma).

---

## Requisitos previos

Antes de iniciar, asegúrate de tener instalado lo siguiente:

- [Node.js](https://nodejs.org) v18+ (incluye npm).
- [Angular CLI](https://angular.dev/tools/cli) (instalar globalmente si no lo tienes):
		  bash
		  npm install -g @angular/cli

- Backend API corriendo en http://localhost:5276 (puerto puede variar según configuración local).

## Instalación

Clonar el repositorio y entrar a la carpeta del frontend:

		git clone https://github.com/tuusuario/patients-app.git
		cd patients-app
		npm install

## Ejecución en desarrollo

Para evitar problemas de CORS, se configuró un proxy (proxy.conf.json) que redirige las llamadas /api al backend.

- Ejecuta el servidor de desarrollo:

		ng serve --proxy-config proxy.conf.json


- **La app quedará disponible en**:
👉 http://localhost:4200

## Pruebas unitarias

Ejecutar las pruebas unitarias con:

		ng test


Incluye al menos 3 pruebas de ejemplo:

- **PatientService** → validación de llamadas HTTP al backend.

- **PatientsListComponen**t → carga inicial de datos y paginación.

- **PatientsFormComponent** → validaciones de campos obligatorios.

## Arquitectura de la aplicación

La aplicación está organizada en módulos por funcionalidad, siguiendo buenas prácticas de Angular:

		src/app/
		  core/
			models/        # Interfaces y tipos compartidos (ej. Patient)
			services/      # Servicios HttpClient (ej. PatientService)
			interceptors/  # Interceptor global para manejo de errores
		  features/
			patients/      # Módulo de pacientes (CRUD completo)
			  list/        # Listado con paginación y filtros
			  form/        # Formulario de creación/edición
			  detail/      # Vista detalle
			  patients.module.ts
			  patients-routing.module.ts
		  shared/          # Componentes y utilidades compartidas
		  app-routing.module.ts
		  app.module.ts

### Decisiones técnicas principales

- **Angular 16**
	- Usamos la modularización y Reactive Forms para un desarrollo escalable y validaciones más robustas.

- **PrimeNG**
Framework de componentes UI elegido por su soporte de:

	- Tablas con paginación (**p-table**).

	- Paginador **(p-paginator**).

	- Formularios, inputs y calendarios (**p-calendar**).

	- Toasts **(p-toast**) y diálogos de confirmación (**p-confirmDialog**).

- **HttpClient + Services**
	- Cada recurso (ej. **patients**) tiene un servicio dedicado (**PatientService**) que centraliza las llamadas al backend. Esto permite reutilización y separación de responsabilidades.

- **Interceptor global**
	- Captura errores HTTP (ej. **409 Conflict**, **500 Internal Server Error**) y muestra mensajes amigables con **MessageService**.
	- También puede incluir un token de autenticación si se habilita login.

- **Lazy loading**
	- El módulo **PatientsModule** se carga bajo la ruta **/patients** solo cuando se necesita, mejorando el rendimiento.

- **Server-side pagination**
	- El listado de pacientes usa **p-table** en modo **lazy**, enviando parámetros al backend (**page, pageSize, name, documentNumber**). Esto asegura escalabilidad cuando hay grandes volúmenes de datos.

- **Validaciones en formularios**
Implementadas con **ReactiveForms** para:

	- Campos obligatorios (**Validators.required**).

	- Validación de email (**Validators.email**).

	- Restricciones específicas como número de documento duplicado (manejado vía error 409 desde backend).

- **UX y feedback visual**

	- Spinners (loading) mientras se cargan datos.

	- Botón submit deshabilitado durante guardado.

	- Confirmación antes de eliminar un registro.

	- Toasts para feedback positivo y errores.

- **Exportación CSV**
Función en el listado para descargar pacientes visibles.
También se puede consumir el endpoint /api/patients/created-after y exportar resultados filtrados por fecha.

## Funcionalidades principales
### Listado de pacientes

- Tabla paginada y filtrable.

- Filtros:

	- **name** (búsqueda parcial).

	- **documentNumber** (búsqueda exacta).

- Acciones por fila:

	- **Ver detalle**

	- **Editar**

	- **Eliminar** (con confirmación de usuario).

- Botón adicional: **Exportar CSV.**

### Formulario de pacientes

- Crear o editar un paciente.

- Validaciones:

	- **DocumentType** → requerido.

	- **DocumentNumber** → requerido.

	- **FirstName** y **LastName** → requeridos.

	- **BirthDate** → requerida.

	- **Email** → validación de formato.

- Manejo de duplicados con mensajes de error si el backend responde 409 Conflict.

### Vista detalle

- Mostrar información completa del paciente.

- Sección de citas asociadas (solo lectura, pendiente de integración si el backend lo expone).

### Reportes adicionales (opcional)

- Exportación CSV → desde el listado, descarga de los pacientes cargados.

- Pacientes creados después de una fecha → consumir endpoint del backend:

		GET /api/patients/created-after?after=YYYY-MM-DD


y exportar resultados filtrados.
