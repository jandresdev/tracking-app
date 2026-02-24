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

**Día 1: Preparación, Entorno Base y Backend**
- Kick-off rápido y validación de prerrequisitos de hardware y accesos.
- Instalación de Node.js y el motor de Base de Datos local.
- Clonado del repositorio y ejecución de instalación de dependencias en backend y frontend (`npm install`).
- Creación de base de datos vacía y configuración de usuarios locales.
- Configuración de variables de entorno (`.env`) apuntando a BD local.
- Ejecución de migraciones/scripts de creación de tablas y arranque del servidor Backend. Pruebas de conectividad API-DB.

**Día 2: Despliegue Frontend e Integración Core**
- Ajuste de URLs de API en el frontend para apuntar al `localhost` o IP local.
- Compilación (build) del frontend.
- Pruebas iniciales de integración: Verificar que el frontend consuma los endpoints del backend local.
- Carga de archivo base (`BaseDatos_RTM.xlsx`) y ejecución de prueba de funcionalidad "Sync" para volcado de datos masivos.
- Prueba de funcionalidad "Wipe Database" garantizando un borrado limpio (`TRUNCATE TABLE`).

**Día 3: Pruebas End-to-End (E2E) y Estabilización**
- Validaciones de lectura/escritura en la base de datos local y su reflejo inmediato en la UI.
- Navegación completa por módulos de tracking, filtros, actualizaciones de estado y edición/eliminación de registros.
- Identificación y resolución inmediata de incidencias técnicas o bugs específicos del entorno local.

**Día 4: Pruebas de Aceptación de Usuario (UAT) y Ajustes**
- Otorgar acceso al sistema a los usuarios clave (validadores) de la empresa dentro de la red local.
- Ejecución de flujos operativos reales por parte del cliente.
- Recolección de feedback, ajustes de configuración finales y corrección de bugs reportados.

**Día 5: Capacitación, Documentación y Paso a Producción Local (Go-Live)**
- Entrega de manuales (usuario final y administrador del sistema).
- Capacitación corta sobre cómo iniciar/detener los servicios localmente y cómo realizar respaldos de la DB.
- Limpieza final de datos de prueba utilizados en UAT (Wipe total final).
- Respaldo (Backup) del esquema inicial vacío de la base de datos con estructura.
- Firma del acta de recepción conforme y cierre del despliegue (Go-Live).
