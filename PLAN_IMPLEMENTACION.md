# Plan de Implementación de Instalación Local (5 Días Hábiles)
## Sistema de Tracking

### Requerimientos y Accesos Necesarios

**1. Accesos de Empresa (Gestión de TI/Seguridad)**
- **Acceso a Repositorio de Código:** Permisos para clonar el repositorio de la aplicación.
- **Acceso a Base de Datos Corporativa:** Credenciales para sistemas de origen u otros sistemas integrados (si aplican).
- **Acceso VPN o Intranet:** Para acceder a recursos locales de la empresa desde el equipo de instalación, si este se encuentra en otra red.
- **Permisos de Administrador Local:** Privilegios de administrador en el servidor o PC donde se instalará el sistema para configuración de servicios y puertos (ej. 3000, 5000, BD).

**2. Software General (Prerrequisitos de Instalación)**
- **Sistema Operativo:** Windows 10/11 Pro o Windows Server.
- **Entorno de Ejecución:** Node.js (v18 o superior) y gestor de paquetes (npm o yarn).
- **Base de Datos:** PostgreSQL, MySQL o motor SQL correspondiente instalado localmente.
- **Versionamiento:** Git CLI.
- **Navegador Web:** Chrome, Edge o Firefox actualizados.
- **Excel:** Acceso a lectura/edición de plantillas (ej. `BaseDatos_RTM.xlsx`).

---

### Cronograma de Implementación (5 Días Hábiles) Acelerado

| Fase | Actividad | Descripcion | Responsable clientes | Responsable |
| :--- | :--- | :--- | :--- | :--- |
| **Dia 1: Preparacion y Backend** | Kick-off y Prerrequisitos | Kick-off rapido y validacion de prerrequisitos de hardware y accesos. | Gestion de TI / Seguridad | Implementador |
| **Dia 1: Preparacion y Backend** | Instalacion Base | Instalacion de Node.js y el motor de Base de Datos local. | Gestion de TI / Seguridad | Implementador |
| **Dia 1: Preparacion y Backend** | Configuracion Repositorio | Clonado del repositorio y ejecucion de instalacion de dependencias en backend y frontend (`npm install`). | Gestion de TI / Seguridad | Implementador |
| **Dia 1: Preparacion y Backend** | Creacion Base de Datos | Creacion de base de datos vacia y configuracion de usuarios locales. | Gestion de TI / Seguridad | Implementador |
| **Dia 1: Preparacion y Backend** | Variables de Entorno | Configuracion de variables de entorno (`.env`) apuntando a BD local. | Gestion de TI / Seguridad | Implementador |
| **Dia 1: Preparacion y Backend** | Migraciones y API | Ejecucion de migraciones/scripts de creacion de tablas y arranque del servidor Backend. Pruebas de conectividad API-DB. | Gestion de TI / Seguridad | Implementador |
| **Dia 2: Frontend e Integracion** | Configurar API Frontend | Ajuste de URLs de API en el frontend para apuntar al `localhost` o IP local. | Lider Proyecto / TI | Implementador |
| **Dia 2: Frontend e Integracion** | Compilacion Frontend | Compilacion (build) del frontend. | Lider Proyecto / TI | Implementador |
| **Dia 2: Frontend e Integracion** | Pruebas de Integracion | Pruebas iniciales de integracion: Verificar que el frontend consuma los endpoints del backend local. | TI local | Implementador |
| **Dia 2: Frontend e Integracion** | Prueba "Sync" | Carga de archivo base (`BaseDatos_RTM.xlsx`) y ejecucion de prueba de funcionalidad "Sync" para volcado de datos masivos. | Operaciones / TI | Implementador |
| **Dia 2: Frontend e Integracion** | Prueba "Wipe Database" | Prueba de funcionalidad "Wipe Database" garantizando un borrado limpio (`TRUNCATE TABLE`). | Operaciones / TI | Implementador |
| **Dia 3: Pruebas E2E** | Validaciones DB-UI | Validaciones de lectura/escritura en la base de datos local y su reflejo inmediato en la UI. | Usuarios Validadores | Implementador |
| **Dia 3: Pruebas E2E** | Navegacion de Modulos | Navegacion completa por modulos de tracking, filtros, actualizaciones de estado y edicion/eliminacion de registros. | Usuarios Validadores | Implementador |
| **Dia 3: Pruebas E2E** | Correccion incidencias | Identificacion y resolucion inmediata de incidencias tecnicas o bugs especificos del entorno local. | Usuarios Validadores | Implementador |
| **Dia 4: Pruebas UAT (Cliente)** | Asignacion de Accesos | Otorgar acceso al sistema a los usuarios clave (validadores) de la empresa dentro de la red local. | Gestion de TI / Seguridad | Implementador |
| **Dia 4: Pruebas UAT (Cliente)** | Ejecucion de Flujos | Ejecucion de flujos operativos reales por parte del cliente. | Usuarios Clave (Cliente) | Usuarios Clave (Cliente) |
| **Dia 4: Pruebas UAT (Cliente)** | Feedback y Correcciones | Recoleccion de feedback, ajustes de configuracion finales y correccion de bugs reportados. | Usuarios Clave (Cliente) | Implementador |
| **Dia 5: Go-Live y Cierre** | Entrega de Manuales | Entrega de manuales (usuario final y administrador del sistema). | Lider de Proyecto | Implementador |
| **Dia 5: Go-Live y Cierre** | Capacitacion | Capacitacion corta sobre como iniciar/detener los servicios localmente y como realizar respaldos de la DB. | Usuarios Clave y TI | Implementador |
| **Dia 5: Go-Live y Cierre** | Limpieza de UAT (Wipe) | Limpieza final de datos de prueba utilizados en UAT (Wipe total final). | Usuarios Validadores | Implementador |
| **Dia 5: Go-Live y Cierre** | Respaldo (Backup) Inicial | Respaldo (Backup) del esquema inicial vacio de la base de datos con estructura. | Gestion de TI / Seguridad | Implementador |
| **Dia 5: Go-Live y Cierre** | Acta de Cierre | Firma del acta de recepcion conforme y cierre del despliegue (Go-Live). | Lider de Proyecto | Implementador / Gerencia |
