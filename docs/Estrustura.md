# Documentación de la estructura del proyecto frontend

## 1. Descripción general

Este proyecto frontend está desarrollado con **React**, **TypeScript**, **Vite**, **Material UI**, **React Router DOM** y **Axios**.
La estructura del proyecto está organizada de forma modular para separar responsabilidades, mejorar el mantenimiento del código y permitir la reutilización de componentes en diferentes vistas del sistema.

La idea principal de esta organización es que cada carpeta tenga una función clara dentro del proyecto. De esta manera, las páginas, componentes, servicios, hooks, estilos, rutas y utilidades se mantienen separados y son más fáciles de modificar o ampliar.

---

## 2. Estructura principal del proyecto

```txt
public/
│
├── assets/
│|
src/
│
├── api/
├── components/
├── context/
├── data/
├── hooks/
├── icons/
├── interfaces/
├── pages/
├── routes/
├── services/
├── styles/
├── template/
├── theme/
├── utils/
├── validations/
│
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

---

## 3. Descripción de cada carpeta

### `public/`

La carpeta `public/` contiene archivos estáticos que se sirven directamente desde la raíz del proyecto cuando la aplicación se ejecuta o se compila.

En proyectos desarrollados con Vite, los archivos ubicados dentro de `public/` pueden utilizarse directamente mediante rutas absolutas, sin necesidad de importarlos en los componentes.

**Responsabilidad principal:**

```txt
Guardar archivos públicos que deben estar disponibles directamente para la aplicación.
```

---

### `public/assets/`

La carpeta contiene los recursos gráficos públicos del sistema.

En este proyecto, se utiliza para guardar los logos e íconos principales de la aplicación.

```txt
public/
└── assets/
    ├── logo.png
    ├── logo-blanco.png
    ├── logo-icono.png
    ├── logo-blanco-icono.png
    └── logo-icono-web.png
```

**Responsabilidad principal:**

```txt
Guardar los logos e íconos públicos del sistema.
```

En Vite, los archivos que están dentro de `public/assets/` no se importan con `import`.
Estos archivos se utilizan directamente mediante rutas públicas.

**Se usa en el código como:**

```txt
/assets/logo.png
```

---

### `src/api/`

Esta carpeta contiene la configuración base para la comunicación con el backend.

Aquí se ubican archivos como la instancia de Axios, donde se define la URL base de la API y los interceptores para enviar automáticamente el token de autenticación cuando el usuario ha iniciado sesión.

También contiene un interceptor de respuesta que cierra la sesión cuando el backend responde `401` con `code: "USER_INACTIVE"` (el usuario fue desactivado) o `code: "TOKEN_EXPIRED"` (el token venció). Los códigos y sus mensajes de respaldo están en `SESSION_END_MESSAGES`. El interceptor borra el token, guarda el mensaje en `sessionStorage` con la clave `SESSION_MESSAGE_KEY` y recarga la aplicación en el login.

**Ejemplo de uso:**

```txt
api/
└── axios.ts
```

**Responsabilidad principal:**

```txt
Configurar la conexión HTTP con el backend.
```

---

### `src/components/`

Esta carpeta contiene los componentes visuales del proyecto. Su objetivo principal es organizar la interfaz en piezas reutilizables, evitando repetir código y facilitando el mantenimiento del sistema.

Los componentes se organizan según su nivel de reutilización y el módulo al que pertenecen.

```txt
components/
│
├── common/
│   ├── ActionButton.tsx
│   ├── BulkUploadDialog.tsx
│   ├── ConfirmActionDialog.tsx
│   ├── CustomAccordion.tsx
│   ├── CustomChip.tsx
│   ├── CustomDialog.tsx
│   ├── CustomSnackbar.tsx
│   ├── DataTable.tsx
│   ├── EmptyState.tsx
│   ├── FilePreviewCard.tsx
│   ├── FormGrid.tsx
│   ├── FormSection.tsx
│   ├── InfoItem.tsx
│   ├── InfoTooltip.tsx
│   ├── IconActionButton.tsx
│   ├── InfiniteScrollFooter.tsx
│   ├── inputs/
│   │   ├── ClearableSelect.tsx
│   │   ├── DateInput.tsx
│   │   ├── FileInput.tsx
│   │   ├── MoneyInput.tsx
│   │   ├── NumberInput.tsx
│   │   ├── PasswordInput.tsx
│   │   ├── SearchableSelect.tsx
│   │   ├── TextAreaInput.tsx
│   │   └── TextInput.tsx
│   ├── ListToolbar.tsx
│   ├── LoadingBox.tsx
│   ├── NotificationBell.tsx
│   ├── PageContainer.tsx
│   ├── PageHeader.tsx
│   ├── ProcessStepper.tsx
│   ├── RadioOptionGroup.tsx
│   ├── RowActionsMenu.tsx
│   ├── SectionCard.tsx
│   ├── StatsSummary.tsx
│   └── ViewToggleButtons.tsx
│
├── humanTalent/
│   ├── candidateSubmission/
│   │   ├── PersonnelCandidateSubmissionBatchesDialog.tsx
│   │   ├── PersonnelCandidateSubmissionHistorySection.tsx
│   │   ├── PersonnelRequisitionCandidateCard.tsx
│   │   ├── PersonnelRequisitionCandidateDialog.tsx
│   │   └── PersonnelRequisitionCandidatesSection.tsx
│   │
│   ├── candidateValidation/
│   │   ├── CandidateApplicationConceptStep.tsx
│   │   ├── CandidateCompetencyEvaluationStep.tsx
│   │   ├── CandidateCompetencyValidationTable.tsx
│   │   ├── CandidatePositionValidationStep.tsx
│   │   ├── CandidateRequirementValidationTable.tsx
│   │   ├── CandidateTechnicalEvaluationStep.tsx
│   │   ├── CandidateValidationStep.tsx
│   │   └── PersonnelCandidateValidationSection.tsx
│   │
│   ├── requisitionFormat/
│   │   ├── FormatLine.tsx
│   │   ├── FormatOptionBox.tsx
│   │   ├── FormatSectionTitle.tsx
│   │   ├── FormatSignatureBox.tsx
│   │   └── PersonnelRequisitionWatermark.tsx
│   │
│   └── requisitions/
│       ├── PersonnelApprovalCard.tsx
│       ├── PersonnelHiringConfirmationDialog.tsx
│       ├── PersonnelRequisitionListItem.tsx
│       └── PersonnelRequisitionStatusBadge.tsx
│
├── layouts/
│   ├── DashboardLayout.tsx
│   ├── Header.tsx
│   ├── InactivityWarningDialog.tsx
│   └── SidebarMenu.tsx
│
├── positionManagement/
│   │
│   ├── competencies/
│   │   ├── PositionCompetenciesSection.tsx
│   │   └── PositionCompetencyDialog.tsx
│   │
│   ├── requirements/
│   │   ├── PositionRequirementDialog.tsx
│   │   └── PositionRequirementsSection.tsx
│   │
│   ├── revision/
│   │   ├── PositionProfileRevisionCard.tsx
│   │   ├── PositionProfileRevisionDialog.tsx
│   │   └── PositionProfileRevisionsSection.tsx
│   │
│   └── shared/
│       ├── PositionRevisionEntryCard.tsx
│       ├── PositionRevisionEntryDialog.tsx
│       └── PositionRevisionEntrySection.tsx
|
├── pqrs/
│   ├── PqrAttachmentPreviewDialog.tsx
│   ├── PqrChatView.tsx
│   ├── PqrRatingSummary.tsx
│   └── PqrTicketCard.tsx
│
└── users/
    ├── ChangeUserPasswordDialog.tsx
    ├── ChangeUserRoleDialog.tsx
    ├── SettingsMenu.tsx
    ├── UserPositionAssignmentDialog.tsx
    ├── UserRoleChip.tsx
    └── UserSignatureUploader.tsx
```

---

#### `src/components/common/`

En esta carpeta se ubican los componentes comunes o reutilizables del sistema.
Estos componentes no pertenecen exclusivamente a un módulo, por lo tanto, pueden usarse en diferentes vistas como usuarios, PQR, reportes, roles u otros módulos futuros.

| Componente                | Descripción                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Reutilización dentro del proyecto                                                                                                                                                                      |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `BulkUploadDialog.tsx`    | Componente reutilizable para mostrar un modal de carga masiva de archivos. Permite seleccionar o cargar archivos, mostrar información del proceso y ejecutar acciones relacionadas con importaciones.                                                                                                                                                                                                                                                                                                                                                                      | Puede utilizarse en usuarios, PQR, reportes u otros módulos que requieran carga masiva de datos.                                                                                                       |
| `ActionButton.tsx`        | Componente reutilizable para representar las acciones principales del sistema mediante botones con estilos, íconos y comportamientos consistentes. Obtiene los íconos predeterminados desde el catálogo central `appIcons.ts`, manteniendo una representación uniforme para acciones como guardar, editar, aprobar, rechazar, cancelar, eliminar, visualizar, abrir, crear, cerrar o reabrir. También controla estados de carga, texto de ayuda y adaptación para dispositivos móviles. | Puede utilizarse en formularios, listados, páginas de detalle, diálogos, cargas de archivos y procesos de cualquier módulo. |
| `ConfirmActionDialog.tsx` | Componente reutilizable que muestra un diálogo de confirmación antes de ejecutar una acción importante. Permite recibir mensajes de texto o contenido React, información adicional mediante alertas configurables, tipos de acción como eliminar, cerrar o reabrir, texto personalizado durante la carga y botones consistentes mediante `ActionButton`.                                                     | Puede utilizarse para aprobar, rechazar, cancelar, eliminar, guardar, cerrar, reabrir o confirmar acciones dentro de Talento Humano, PQR, usuarios y otros módulos.                           |
| `CustomDialog.tsx`        | Componente reutilizable que centraliza la estructura base de los diálogos del sistema. Permite configurar tamaño, título, subtítulo, botón opcional de cierre, contenido, acciones y estilos específicos del contenido o del área de acciones. | Puede utilizarse en formularios, confirmaciones, detalles y procesos modales de cualquier módulo que requieran una estructura consistente. |
| `CustomAccordion.tsx`    | Componente reutilizable basado en `Accordion` de Material UI. Permite mostrar contenido expandible mediante un título, un indicador visual opcional y contenido personalizado recibido mediante `children`. Cada instancia administra de manera independiente su estado de expansión, por lo que varios elementos pueden permanecer abiertos al mismo tiempo. | Puede utilizarse en historiales, detalles agrupados, configuraciones, reportes u otros módulos que necesiten organizar información desplegable sin ocupar espacio permanente en la interfaz. |
| `CustomChip.tsx`          | Componente reutilizable basado en `Chip` de Material UI. Permite mostrar etiquetas, estados o categorías utilizando colores estándar del tema o colores personalizados mediante propiedades como `customColor`, `backgroundColor`, `textColor` y `borderColor`. Conserva además propiedades como tamaño, variante, ícono, eliminación y estilos adicionales.                                                                                                                                                                                                               | Puede utilizarse para mostrar estados de requisiciones, PQR, préstamos, usuarios, roles, prioridades, categorías o cualquier valor que necesite una identificación visual compacta.                    |
| `CustomSnackbar.tsx`      | Componente reutilizable para mostrar mensajes temporales al usuario, como acciones exitosas, errores, advertencias o información.                                                                                                                                                                                                                                                                                                                                                                                                                                          | Puede utilizarse en cualquier vista que necesite notificar resultados de acciones realizadas.                                                                                                          |
| `DataTable.tsx`           | Componente reutilizable para mostrar información en formato de tabla. Puede recibir columnas, filas y acciones configuradas desde la vista donde se use. Por defecto reparte las filas en páginas por su cuenta; si recibe `totalCount`, la paginación la hace el backend: las filas recibidas ya son la página actual y `totalCount` indica el total para calcular las páginas.                                                                                                                                                                                                                                                                                                                                                                                                                   | Puede utilizarse para listar usuarios, PQR, roles, reportes u otros registros del sistema.                                                                                                             |
| `EmptyState.tsx`          | Componente reutilizable para mostrar un mensaje cuando no existen datos disponibles en una vista.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Puede utilizarse cuando no hay usuarios, PQR, resultados de búsqueda o registros para mostrar.                                                                                                         |
| `FilePreviewCard.tsx` | Componente reutilizable encargado de mostrar visualmente un archivo adjunto previamente cargado. Presenta la información básica del archivo y proporciona la acción correspondiente para visualizarlo, manteniendo separada la presentación del documento de la lógica específica del módulo que lo utiliza. | Puede reutilizarse en diferentes módulos que requieran visualizar archivos adjuntos o evidencias documentales. |
| `FormGrid.tsx`            | Componente reutilizable que organiza campos de formularios mediante CSS Grid. Permite definir columnas responsivas según el tamaño de pantalla.                                                                                                                                                                                                                                                                                                                                                                                                                            | Puede utilizarse en formularios de PQR, Talento Humano, usuarios, reportes u otros módulos que requieran distribuir campos de manera ordenada.                                                         |
| `FormSection.tsx`         | Componente reutilizable que agrupa campos dentro de una sección visual con título y contenedor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Puede utilizarse para dividir formularios en secciones como información principal, motivo, contratación, datos adicionales o resultados.                                                               |
| `InfoItem.tsx`            | Componente reutilizable para mostrar un dato compuesto por una etiqueta y un valor. Solo se renderiza cuando el valor contiene información y admite texto, componentes, íconos, enlaces o cualquier otro elemento de React.                                                                                                                                                                                                                                                                                                                                                | Puede utilizarse en páginas de detalle de requisiciones, usuarios, préstamos, PQR, reportes y otros módulos que necesiten presentar información en formato etiqueta-valor.                             |
| `InfoTooltip.tsx`         | Componente reutilizable para mostrar información adicional dentro de un panel flotante. Utiliza un botón con ícono informativo y permite configurar título, contenido, posición, alineación, tamaño y etiqueta accesible. Se abre mediante clic o teclado y se cierra al hacer clic afuera, presionar Escape o volver a seleccionar el botón.                                                                                                                                                                                                                              | Puede utilizarse para mostrar motivos de rechazo, explicaciones de campos, ayudas contextuales, aclaraciones, instrucciones o información complementaria sin ocupar espacio permanente en la interfaz. |
| `IconActionButton.tsx`    | Componente reutilizable para representar acciones secundarias o compactas mediante un botón de ícono. Recibe el nombre semántico del ícono, lo obtiene desde `appIcons.ts` y permite mostrar tooltip, estado de carga, estado activo y deshabilitado. | Puede utilizarse para acciones compactas como consultar historiales, visualizar información, actualizar o ejecutar acciones secundarias sin recargar visualmente la interfaz. |
| `InfiniteScrollFooter.tsx` | Pie de las listas con scroll infinito. Contiene el elemento invisible que observa `useInfiniteScroll` para saber cuándo el usuario llegó al final, muestra `LoadingBox` mientras llega el siguiente bloque y el texto "Mostrando X de Y" o "Se muestran los X registros" cuando ya no quedan más. | Se utiliza en `AdminPqrs.tsx`, `AgentPqrs.tsx`, `MyPqrs.tsx` y `PersonnelRequisitions.tsx`, y puede reutilizarse en cualquier listado que se cargue por bloques. |
| `LoadingBox.tsx`          | Componente reutilizable para mostrar un indicador de carga centrado. Permite configurar la altura mínima del contenedor y el tamaño del indicador según el espacio disponible.                                                                                                                                                                                                                                                                                                                                                                                             | Puede utilizarse en tablas, formularios, secciones, vistas de detalle o cualquier módulo que cargue datos.                                                                                             |
| `ListToolbar.tsx`         | Componente reutilizable para encabezados de listados y tablas. Centraliza la apertura y cierre del buscador, el menú de filtros, la actualización y las acciones adicionales. | Se utiliza en `AdminUsers.tsx`, `AdminPqrs.tsx`, `AgentPqrs.tsx`, `MyPqrs.tsx` y `PersonnelCandidateValidations.tsx`, y puede reutilizarse en futuros listados. |
| `NotificationBell.tsx`    | Componente reutilizable que muestra la campana de notificaciones, el contador de notificaciones no leídas y el listado de notificaciones del usuario autenticado. El listado se carga por bloques con scroll infinito dentro del menú.                                                                                                                                                                                                                                                                                                                                                                                                          | Se utiliza dentro de `Header.tsx` para mostrar novedades de módulos como PQR y Talento Humano.                                                                                                         |
| `PageContainer.tsx`       | Componente reutilizable que sirve como contenedor general para organizar el contenido de una página. Ayuda a mantener márgenes, espaciados y estructura visual consistente.                                                                                                                                                                                                                                                                                                                                                                                                | Puede utilizarse en páginas como usuarios, PQR, dashboard, reportes y demás vistas internas.                                                                                                           |
| `PageHeader.tsx`          | Componente reutilizable para mostrar el encabezado particular de una página. Recibe título, subtítulo, acciones principales y contenido adicional mediante `titleAdornment`, lo que permite colocar junto al título elementos como estados, chips, indicadores o ayudas informativas.                                                                                                                                                                                                                                                                                      | Puede utilizarse en listados, formularios y páginas de detalle, como el detalle de una requisición donde se muestra el estado general junto al título.                                                 |
| `ProcessStepper.tsx`      | Componente reutilizable para representar procesos por etapas mediante `Stepper`. Permite definir pasos completados, deshabilitados, etapa activa y navegación controlada entre pasos.                                                                                                                                                                                                                                                                                                                                                         | Puede utilizarse en flujos secuenciales como validaciones, aprobaciones, configuraciones guiadas u otros procesos por etapas.                                                                           |
| `RadioOptionGroup.tsx`    | Componente reutilizable para seleccionar una única opción mediante botones de radio. Permite configurar opciones, valor, estado deshabilitado, mensaje de error, orientación y un `label` opcional.                                                                                                                                                                                                                                                                            | Puede utilizarse en formularios y etapas que necesiten elecciones exclusivas como Sí/No, tipo de cargo, concepto de aplicación u otras opciones cerradas.                                               |
| `RowActionsMenu.tsx`      | Componente reutilizable que agrupa las acciones de una fila de tabla en un botón de "más opciones". Recibe una lista de opciones con texto, ícono y acción, y permite marcar cada opción como deshabilitada, con un tooltip informativo y con color `error` para acciones delicadas. Las opciones deshabilitadas se ven en gris y no responden al clic, pero sí muestran su tooltip. | Se utiliza en la columna de acciones de `AdminUsers.tsx` y puede reutilizarse en otros listados que tengan varias acciones por fila. |
| `SectionCard.tsx`         | Componente reutilizable para agrupar contenido dentro de una tarjeta visual. Admite título, subtítulo, acciones opcionales y contenido adicional mediante `titleAdornment`, permitiendo ubicar junto al título estados, chips o ayudas informativas sin mezclarlos con las acciones del encabezado. Cuando no se requiere encabezado puede utilizarse únicamente como contenedor visual del contenido. | Puede utilizarse en detalles de requisición, formularios, configuraciones, perfiles y reportes.|
| `StatsSummary.tsx`        | Componente reutilizable para mostrar tarjetas de resumen con un ícono, una etiqueta y un valor numérico o textual. Permite presentar indicadores importantes de una vista de forma clara y compacta.                                                                                                                                                                                                                                                                                                                                                                       | Puede utilizarse en módulos como PQR, usuarios, dashboard o reportes para mostrar conteos como total de registros, pendientes, cerrados, asignados o por calificar.                                    |
| `ViewToggleButtons.tsx`   | Componente reutilizable para mostrar botones de cambio de vista. Recibe opciones con etiqueta, valor, ícono y contador opcional, permitiendo alternar entre diferentes estados o secciones de una página.                                                                                                                                                                                                                                                                                                                                                                  | Puede utilizarse en vistas que necesiten cambiar entre categorías, por ejemplo PQR disponibles y PQR asignadas, registros activos e inactivos, o diferentes tipos de listado.                          |

##### `src/components/common/inputs/`

Esta subcarpeta agrupa los campos de entrada reutilizables del sistema y mantiene un comportamiento visual consistente en los formularios.

```txt
components/common/inputs/
├── ClearableSelect.tsx
├── DateInput.tsx
├── FileInput.tsx
├── MoneyInput.tsx
├── NumberInput.tsx
├── PasswordInput.tsx
├── SearchableSelect.tsx
├── TextAreaInput.tsx
└── TextInput.tsx
```

| Componente | Uso principal |
| ---------- | ------------- |
| `ClearableSelect.tsx` | Selector reutilizable que permite escoger una opción y, cuando `clearable` está habilitado, limpiar el valor seleccionado. También puede utilizarse como un selector normal manteniendo `clearable` desactivado. Se utiliza en filtros, formularios y selección de estados, roles y tipos de PQR. Para listas largas que requieren buscador se utiliza `SearchableSelect.tsx`. |
| `DateInput.tsx` | Captura fechas mediante un campo reutilizable `type="date"`. Permite definir fecha mínima y máxima, modo de solo lectura, errores y texto de ayuda, manteniendo una apariencia consistente en formularios y filtros. |
| `FileInput.tsx` | Selección y visualización de archivos, incluyendo nombre, tamaño, eliminación, error y texto de ayuda. |
| `MoneyInput.tsx` | Captura valores monetarios y presenta el valor con formato numérico. |
| `NumberInput.tsx` | Captura valores numéricos enteros evitando caracteres no permitidos. |
| `PasswordInput.tsx` | Captura contraseñas y permite mostrar u ocultar su contenido. |
| `SearchableSelect.tsx` | Selector con buscador para listas largas de opciones, construido sobre `Autocomplete` de Material UI. Recibe y devuelve el valor como texto y permite agrupar las opciones (`group`), deshabilitar opciones (`disabled`), mostrar estado de carga, error y texto de ayuda. Se utiliza en `UserPositionAssignmentDialog.tsx` para buscar entre los cargos activos agrupados por área. |
| `TextAreaInput.tsx` | Captura observaciones, motivos, comentarios y otros textos extensos. |
| `TextInput.tsx` | Captura textos de una sola línea y permite mostrar información no editable mediante `readOnly`. |

El objetivo de `components/common/` es centralizar todos los elementos visuales que pueden servir en varias partes del sistema. Por ejemplo, `DataTable.tsx` no debe ser una tabla exclusiva para usuarios, sino una tabla general que pueda adaptarse a usuarios, PQR, roles o cualquier otro listado.

Para los listados, `ListToolbar.tsx` es el componente estándar para búsqueda, filtros y actualización. Los filtros categóricos deben utilizar `ClearableSelect.tsx` en lugar de `Select` y `MenuItem` directos cuando no exista una necesidad específica que lo impida. Cuando la lista de opciones es larga y el usuario necesita buscar, se debe utilizar `SearchableSelect.tsx` en lugar de `Autocomplete` directo. Los campos de fecha reutilizables deben utilizar `DateInput.tsx`.

Regla funcional de búsqueda y filtros:

```txt
Si un dato tiene un filtro específico, no debe incluirse también en la búsqueda textual.
```

Esto evita duplicar criterios y mantiene una separación clara entre búsqueda libre y filtrado estructurado.

---

#### `src/components/layouts/`

En esta carpeta se ubican los componentes encargados de definir la estructura visual general y la navegación principal de las páginas internas del sistema.

```txt
components/layouts/
├── DashboardLayout.tsx
├── Header.tsx
├── InactivityWarningDialog.tsx
└── SidebarMenu.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `DashboardLayout.tsx` | Define la estructura principal de las páginas internas del sistema y organiza el encabezado, el menú lateral y el área donde se renderiza el contenido de cada vista. También usa `useInactivityLogout.ts` y muestra `InactivityWarningDialog.tsx` para cerrar la sesión por inactividad. | Se utiliza para envolver las páginas protegidas del sistema. |
| `Header.tsx` | Representa el encabezado superior de las vistas protegidas. Controla la apertura del menú lateral y muestra elementos globales como la información del usuario autenticado, las notificaciones y el menú de configuración. | Se utiliza dentro de `DashboardLayout.tsx` para mantener un encabezado consistente en las páginas internas. |
| `InactivityWarningDialog.tsx` | Aviso que aparece en el último minuto antes de cerrar la sesión por inactividad. Muestra la cuenta regresiva y los botones "Seguir conectado" y "Cerrar sesión". No se cierra al hacer clic fuera del aviso. | Se utiliza dentro de `DashboardLayout.tsx`. |
| `SidebarMenu.tsx` | Representa el menú lateral de navegación y muestra las opciones disponibles de acuerdo con los módulos y permisos del usuario. | Se utiliza dentro del layout principal para navegar entre las diferentes secciones del sistema. |

Estos componentes se mantienen en `components/layouts/` porque forman parte de la estructura y navegación global de las vistas protegidas, y no corresponden a componentes comunes independientes.

---

#### `src/components/positionManagement/`

En esta carpeta se ubican los componentes visuales específicos del módulo de gestión de perfiles de cargo, revisiones, requisitos y competencias.

Estos componentes permiten administrar la información asociada a los perfiles de cargo manteniendo separada la lógica visual de cada proceso.

##### `src/components/positionManagement/competencies/`

Esta subcarpeta contiene los componentes específicos para la gestión de competencias asociadas a una revisión del perfil de cargo.

```txt
components/positionManagement/competencies/

├── PositionCompetenciesSection.tsx
└── PositionCompetencyDialog.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `PositionCompetenciesSection.tsx` | Componente encargado de mostrar y administrar las competencias asociadas a una revisión del perfil de cargo. Permite consultar, crear, actualizar y eliminar competencias según la configuración del perfil. | Se utiliza dentro de la vista de competencias de una revisión específica. |
| `PositionCompetencyDialog.tsx` | Diálogo utilizado para registrar o actualizar competencias asociadas al perfil de cargo. Mantiene la misma estructura visual y comportamiento de los formularios de requisitos. | Se utiliza desde `PositionCompetenciesSection.tsx` para gestionar las competencias del perfil. |


##### `src/components/positionManagement/requirements/`

Esta subcarpeta contiene los componentes específicos para la gestión de requisitos asociados a una revisión del perfil de cargo.

```txt
components/positionManagement/requirements/

├── PositionRequirementDialog.tsx
└── PositionRequirementsSection.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `PositionRequirementDialog.tsx` | Diálogo utilizado para registrar o actualizar requisitos asociados al perfil de cargo. Permite diligenciar la información requerida y ejecutar las validaciones correspondientes antes de enviar los datos. | Se utiliza desde `PositionRequirementsSection.tsx` para gestionar los registros de requisitos. |
| `PositionRequirementsSection.tsx` | Componente encargado de mostrar y administrar los requisitos asociados a una revisión del perfil de cargo. Permite consultar, crear, actualizar y eliminar requisitos según la configuración del perfil. | Se utiliza dentro de la vista de requisitos de una revisión específica. |

##### `src/components/positionManagement/revision/`

Esta subcarpeta contiene los componentes relacionados con la administración de revisiones del perfil de cargo.

```txt
components/positionManagement/revision/

├── PositionProfileRevisionCard.tsx
├── PositionProfileRevisionDialog.tsx
└── PositionProfileRevisionsSection.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `PositionProfileRevisionCard.tsx` | Componente encargado de mostrar una revisión del perfil de cargo en formato de tarjeta. Presenta información general de la revisión, estado, fecha, observación y acciones disponibles según el estado del registro. | Se utiliza dentro del listado de revisiones para representar cada revisión asociada a un perfil de cargo. |
| `PositionProfileRevisionDialog.tsx` | Diálogo utilizado para crear o actualizar una revisión del perfil de cargo. Permite registrar la observación del cambio y controlar los estados de carga, validación y envío del formulario. | Se utiliza desde la gestión de revisiones para crear nuevas revisiones o modificar información existente. |
| `PositionProfileRevisionsSection.tsx` | Componente encargado de consultar y mostrar las revisiones asociadas a un perfil de cargo. Coordina la carga de información, acciones disponibles y presentación de estados vacíos o cargando. | Se integra en las vistas de administración del perfil de cargo para gestionar el historial de revisiones. |

##### `src/components/positionManagement/shared/`

Esta subcarpeta contiene componentes compartidos entre los procesos relacionados con revisiones del perfil de cargo.

```txt
components/positionManagement/shared/

├── PositionRevisionEntryCard.tsx
├── PositionRevisionEntryDialog.tsx
└── PositionRevisionEntrySection.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `PositionRevisionEntryCard.tsx` | Componente compartido encargado de representar visualmente registros asociados a una revisión, permitiendo reutilizar la estructura de tarjetas entre requisitos y competencias. | Se utiliza como base visual para componentes que presentan información relacionada con una revisión. |
| `PositionRevisionEntryDialog.tsx` | Diálogo compartido utilizado para formularios de registros asociados a una revisión. Centraliza la estructura del modal, acciones de crear/actualizar, estados de carga y comportamiento del formulario. | Es utilizado por los diálogos específicos de requisitos y competencias para mantener una estructura uniforme. |
| `PositionRevisionEntrySection.tsx` | Componente compartido encargado de manejar la estructura común de secciones relacionadas con registros de una revisión. | Permite reutilizar comportamiento y estructura entre diferentes tipos de información asociados al perfil de cargo. |

Estos componentes se mantienen dentro de `components/positionManagement/` porque su responsabilidad está directamente relacionada con la gestión de perfiles de cargo y sus revisiones, y no corresponden a componentes generales reutilizables del sistema.

---

#### `src/components/humanTalent/`

En esta carpeta se ubican los componentes visuales específicos del módulo de Talento Humano.

Estos componentes dependen directamente de los procesos de requisiciones de personal, aprobaciones, confirmación de contratación, cargue de candidatos, validación de candidatos y generación del formato imprimible.

##### `src/components/humanTalent/candidateSubmission/`

Esta subcarpeta contiene los componentes relacionados con el proceso de cargue, presentación y trazabilidad de candidatos asociados a una requisición de personal.

```txt
components/humanTalent/candidateSubmission/

├── PersonnelCandidateSubmissionBatchesDialog.tsx
├── PersonnelCandidateSubmissionHistorySection.tsx
├── PersonnelRequisitionCandidateCard.tsx
├── PersonnelRequisitionCandidateDialog.tsx
└── PersonnelRequisitionCandidatesSection.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `PersonnelCandidateSubmissionBatchesDialog.tsx` | Diálogo encargado de mostrar los históricos generados durante los cierres del cargue de candidatos. Presenta cada cierre como un registro independiente con la fecha, usuario responsable y candidatos existentes en ese momento. | Se abre desde `PersonnelRequisitionCandidatesSection.tsx` mediante la opción de historial de cargues y permite consultar los registros históricos del proceso. |
| `PersonnelCandidateSubmissionHistorySection.tsx` | Sección visual encargada de mostrar la trazabilidad posterior al cargue inicial de candidatos. Presenta movimientos como reaperturas y cierres, incluyendo fecha, usuario responsable y motivo cuando existe. | Se utiliza desde `PersonnelRequisitionCandidatesSection.tsx` para mostrar la evolución del proceso de cargue. |
| `PersonnelRequisitionCandidateCard.tsx` | Componente encargado de representar la información de un candidato asociado a una requisición. Muestra datos personales, observaciones, hoja de vida, estados de selección y acciones disponibles según permisos y estado del proceso. | Se utiliza dentro de la sección de candidatos de una requisición. |
| `PersonnelRequisitionCandidateDialog.tsx` | Diálogo utilizado para crear o actualizar candidatos asociados a una requisición. Permite diligenciar información personal, observaciones y gestionar el archivo de hoja de vida. | Se utiliza desde `PersonnelRequisitionCandidatesSection.tsx` cuando el cargue de candidatos se encuentra habilitado. |
| `PersonnelRequisitionCandidatesSection.tsx` | Componente coordinador del proceso de candidatos de una requisición. Administra consulta de candidatos, permisos, cierre, reapertura, selección, confirmación de preselección y acceso al historial de cargues. | Se integra en `PersonnelRequisitionDetail.tsx` cuando el proceso de candidatos está activo. |

##### `src/components/humanTalent/candidateValidation/`

Esta subcarpeta contiene los componentes específicos del proceso **Validación de cargo y postulante**.

```txt
components/humanTalent/candidateValidation/
├── CandidateApplicationConceptStep.tsx
├── CandidateCompetencyEvaluationStep.tsx
├── CandidateCompetencyValidationTable.tsx
├── CandidatePositionValidationStep.tsx
├── CandidateRequirementValidationTable.tsx
├── CandidateTechnicalEvaluationStep.tsx
├── CandidateValidationStep.tsx
└── PersonnelCandidateValidationSection.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `CandidateApplicationConceptStep.tsx` | Representa la **Fase 1: Concepto de aplicación**. Permite seleccionar `Ingreso` o `Modificación de cargo`, muestra los errores de validación correspondientes y permite guardar para habilitar la siguiente fase. | Se renderiza desde `PersonnelCandidateValidationSection.tsx` cuando la primera etapa está activa. |
| `CandidatePositionValidationStep.tsx` | Representa la **Fase 2: Validación de cargo**. Muestra información de la revisión utilizada, permite clasificar el proceso como `Nuevo cargo` o `Cargo existente`, solicita el código de control de cambios cuando corresponde y, para cargo existente, presenta si el perfil de cargo utilizado continúa vigente. | Se renderiza después de completar la Fase 1. |
| `CandidateRequirementValidationTable.tsx` | Tabla reutilizable dentro del flujo de validación. Agrupa las descripciones por requerimiento y permite evaluar cada descripción de forma independiente. Si el candidato cumple, solicita la evidencia de cumplimiento en un campo editable. Si no cumple, muestra el cierre de brecha llenado automáticamente con la descripción del requisito, en modo solo lectura mediante `TextInput.tsx` con `readOnly`, por lo que no se puede escribir. | Se utiliza dentro de `CandidateValidationStep.tsx` para presentar de forma compacta Formación, Experiencia y Conocimientos específicos, incluyendo múltiples descripciones por requisito. |
| `CandidateValidationStep.tsx` | Representa la **Fase 3: Validación del postulante**. Agrupa las descripciones de la revisión exacta utilizada por la requisición, delega su evaluación a `CandidateRequirementValidationTable.tsx`, solicita el resultado final de aptitud y muestra la fecha y el usuario que realizó la validación cuando el proceso fue completado. | Se renderiza después de completar la Fase 2. |
| `CandidateTechnicalEvaluationStep.tsx` | Representa la **Fase 4: Evaluación Técnica**. Permite al Analista de Talento Humano registrar las calificaciones de entrevista y examen de forma independiente y adjuntar la evidencia del examen técnico en formato PDF. Cuando ambas calificaciones están registradas, la evaluación queda pendiente de aprobación. El usuario que creó la requisición puede revisar las calificaciones y confirmar si el postulante es apto o no para continuar. | Se renderiza después de completar la Fase 3 cuando el postulante fue considerado apto para continuar. |
| `CandidateCompetencyValidationTable.tsx` | Tabla utilizada dentro de la Evaluación de Competencias. Agrupa las competencias de la revisión del perfil de cargo por tipo de competencia y permite calificar cada una como `Detectada` o `Por desarrollar` mediante `RadioOptionGroup`. En modo lectura muestra los resultados guardados de forma bloqueada. | Se utiliza dentro de `CandidateCompetencyEvaluationStep.tsx`. |
| `CandidateCompetencyEvaluationStep.tsx` | Representa la **Fase 5: Evaluación de Competencias**. Permite registrar una o varias pruebas psicotécnicas con la prueba aplicada, los aspectos evaluados y la descripción de los resultados, agregar o quitar pruebas (manteniendo mínimo una), calificar las competencias del cargo, seleccionar el concepto general, definir si el postulante es apto y adjuntar en el apartado **Soportes de la evaluación** uno o varios PDF que respaldan las pruebas psicotécnicas y la evaluación de competencias. Toda la información se guarda en una sola acción. En modo lectura presenta las pruebas, los resultados de las competencias, el concepto general, los PDF de soporte guardados con `FilePreviewCard`, la fecha y el usuario que realizó la evaluación. | Se renderiza después de completar la Fase 4 cuando el postulante fue confirmado como apto. |
| `PersonnelCandidateValidationSection.tsx` | Componente coordinador del proceso de validación de cargo y postulante. Consulta la información del candidato, muestra el `ProcessStepper`, presenta la información general del cargo y del postulante, controla la etapa activa y delega las Fases 1, 2, 3, 4 y 5 a sus componentes correspondientes. También controla la navegación entre etapas y presenta estados de carga, errores y mensajes del proceso. | Se utiliza en la página `PersonnelCandidateValidationDetail.tsx`. |

##### `src/components/humanTalent/requisitionFormat/`

Esta subcarpeta contiene los componentes específicos utilizados para construir el formato imprimible de una requisición.

Se mantienen separados de los componentes normales del detalle porque utilizan dimensiones, tipografías y estilos optimizados para impresión.

```txt
components/humanTalent/requisitionFormat/
├── FormatLine.tsx
├── FormatOptionBox.tsx
├── FormatSectionTitle.tsx
├── FormatSignatureBox.tsx
└── PersonnelRequisitionWatermark.tsx
```

| Componente                          | Descripción                                                                                                                                                                                                                                             | Uso dentro del proyecto                                                                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `FormatLine.tsx`                    | Componente reutilizable dentro del formato para mostrar una etiqueta y su valor sobre una línea inferior. Permite configurar el ancho reservado para la etiqueta.                                                                                       | Se utiliza para mostrar datos como fecha, área, cargo, ciudad, solicitante y salarios dentro del documento imprimible.                           |
| `FormatOptionBox.tsx`               | Componente que representa una casilla visual dentro del formato. Muestra una `X` cuando una opción se encuentra seleccionada.                                                                                                                           | Se utiliza para representar motivos de requisición, tipos de contratación, tipos de contrato y opciones de practicante.                          |
| `FormatSectionTitle.tsx`            | Componente encargado de mostrar los encabezados de cada sección del formato mediante bordes, fondo gris y texto en mayúsculas.                                                                                                                          | Se utiliza para separar visualmente información general, motivo, requerimientos, aprobaciones, confirmación y vistos buenos.                     |
| `FormatSignatureBox.tsx`            | Componente encargado de mostrar el espacio de firma dentro del formato imprimible. Presenta la imagen de la firma, el cargo aprobador y la fecha de decisión; cuando no existe una firma, muestra el estado pendiente.                                  | Se utiliza en las aprobaciones de requisición y en los vistos buenos de Talento Humano.                                                          |
| `PersonnelRequisitionWatermark.tsx` | Componente encargado de mostrar el estado general de la requisición como marca de agua dentro del formato. Utiliza un color según el estado y, cuando la requisición fue rechazada o cancelada, incluye también el comentario asociado con la decisión. | Se utiliza dentro de `PersonnelRequisitionFormat.tsx` para identificar visualmente el estado del documento tanto en pantalla como al imprimirlo. |

##### src/components/humanTalent/requisitions/

Esta subcarpeta contiene los componentes relacionados con la visualización y gestión general de las requisiciones de personal.

```txt
components/humanTalent/requisitions/

├── PersonnelApprovalCard.tsx
├── PersonnelHiringConfirmationDialog.tsx
├── PersonnelRequisitionListItem.tsx
└── PersonnelRequisitionStatusBadge.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `PersonnelApprovalCard.tsx` | Componente encargado de mostrar una aprobación de requisición o confirmación de contratación. Presenta firma registrada, cargo aprobador, fecha de decisión y estado pendiente cuando no existe una firma registrada. | Se utiliza en el detalle de requisición para mostrar aprobaciones del flujo y vistos buenos de Talento Humano. |
| `PersonnelHiringConfirmationDialog.tsx` | Diálogo encargado de mostrar el formulario de confirmación final de contratación. Permite registrar la información definitiva del proceso de contratación. Cuando algún dato es distinto al solicitado en la requisición, muestra un aviso y el campo para adjuntar el PDF que soporta los cambios. | Se utiliza cuando Talento Humano debe completar la información final de una requisición aprobada. |
| `PersonnelRequisitionListItem.tsx` | Componente encargado de representar una requisición en formato de tarjeta o elemento de lista. Muestra información principal y acciones disponibles según permisos y estado del proceso. | Se utiliza en el listado general de requisiciones. |
| `PersonnelRequisitionStatusBadge.tsx` | Componente encargado de mostrar el estado general de una requisición mediante etiquetas visuales. Puede mostrar información adicional cuando existen comentarios asociados al estado. | Se utiliza para identificar rápidamente el estado actual de una requisición. |

Estos componentes se ubican en `components/humanTalent/` porque su estructura y comportamiento dependen directamente del flujo de requisiciones de personal y no corresponden a elementos generales del sistema.

---

#### `src/components/pqrs/`

En esta carpeta se ubican los componentes específicos del módulo de PQR.
Estos componentes están relacionados directamente con la lógica visual de las solicitudes, el chat y la calificación del servicio.

| Componente             | Descripción                                                                                                                                                                                                                                                                                                                                                                            | Uso dentro del proyecto                                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PqrChatView.tsx`      | Componente encargado de mostrar la vista visual del chat de una PQR. Presenta la información de la solicitud, los mensajes enviados y recibidos, el campo de escritura, el botón para enviar mensajes, el botón para adjuntar archivos y la visualización de imágenes o documentos enviados en la conversación. Las imágenes adjuntas pueden abrirse en una vista ampliada y descargarse directamente desde el chat. | Se utiliza en el módulo de PQR para permitir la comunicación entre usuario, agente o administrador mediante mensajes de texto y archivos adjuntos. |
| `PqrAttachmentPreviewDialog.tsx` | Componente encargado de mostrar una imagen adjunta del chat en una vista ampliada mediante `CustomDialog`. Mantiene el nombre original del archivo y ofrece la acción de descarga utilizando los componentes reutilizables del sistema. | Se utiliza desde `PqrChatView.tsx` cuando el usuario selecciona una imagen adjunta para visualizarla en mayor tamaño. |
| `PqrRatingSummary.tsx` | Componente encargado de mostrar el resumen de la calificación realizada por el usuario sobre una PQR. Puede incluir la puntuación, comentario y fecha de calificación.                                                                                                                                                                                                                 | Se utiliza en vistas donde se necesita mostrar la valoración dada a una PQR respondida o cerrada.                                                   |
| `PqrTicketCard.tsx`    | Componente encargado de mostrar una PQR en formato de tarjeta compacta. Presenta el identificador de la PQR, tipo de caso, estado, prioridad, fecha, usuario, agente asignado cuando aplica, descripción, calificación, acciones relacionadas con estado, prioridad y chat. También puede mostrar un contador visual de mensajes sin revisar cuando la PQR tiene novedades en el chat. | Se utiliza en vistas como `AgentPqrs` y `AdminPqrs` para reutilizar el diseño visual de las tarjetas de PQR y evitar repetir código en cada página. |

Estos componentes se ubican en `components/pqrs/` porque dependen directamente del módulo de PQR y no son elementos generales del sistema.

---

#### `src/components/users/`

En esta carpeta se ubican los componentes específicos del módulo de usuarios.
Estos componentes dependen directamente de la información, acciones o configuraciones relacionadas con los usuarios del sistema.

```txt
components/users/
├── ChangeUserEmailDialog.tsx
├── ChangeUserPasswordDialog.tsx
├── ChangeUserRoleDialog.tsx
├── SettingsMenu.tsx
├── UserPositionAssignmentDialog.tsx
├── UserRoleChip.tsx
└── UserSignatureUploader.tsx
```

| Componente | Descripción | Uso dentro del proyecto |
| ---------- | ----------- | ----------------------- |
| `ChangeUserEmailDialog.tsx` | Diálogo utilizado por el administrador para cambiar el correo de un usuario. Muestra el usuario seleccionado con su correo actual, solicita el nuevo correo y presenta los errores de validación. El texto de ayuda cambia según el usuario esté activo o desactivado. | Se utiliza desde `AdminUsers.tsx` junto con `useUserAccountActions.ts`. |
| `ChangeUserPasswordDialog.tsx` | Diálogo utilizado por el administrador para restablecer la contraseña de un usuario. Muestra el usuario seleccionado, solicita la nueva contraseña y su confirmación, y presenta los errores de validación correspondientes. | Se utiliza desde `AdminUsers.tsx` para ejecutar el restablecimiento administrativo de contraseña sin mezclar la lógica del formulario dentro de la página. |
| `ChangeUserRoleDialog.tsx` | Diálogo utilizado para cambiar el rol de un usuario seleccionado. | Se utiliza en la administración de usuarios. |
| `SettingsMenu.tsx` | Componente encargado de mostrar las opciones personales y de configuración del usuario autenticado mediante un menú desplegable. Centraliza accesos como la firma del usuario y el cambio de contraseña. | Se utiliza desde `Header.tsx` para acceder a configuraciones personales del usuario. |
| `UserPositionAssignmentDialog.tsx` | Diálogo utilizado por el administrador para asignar, cambiar o retirar el cargo de un usuario. Muestra el usuario seleccionado, su cargo actual con la fecha de inicio, un selector con buscador (`SearchableSelect.tsx`) de cargos activos agrupados por área y la tabla de cargos anteriores. Antes de retirar el cargo solicita confirmación mediante `ConfirmActionDialog`. | Se utiliza desde `AdminUsers.tsx` junto con `useUserPositionAssignment.ts`. |
| `UserRoleChip.tsx` | Componente visual que muestra el rol de un usuario mediante una etiqueta o chip con color, texto e ícono. | Se utiliza en tablas, listados o detalles donde se necesite mostrar el rol de un usuario. |
| `UserSignatureUploader.tsx` | Componente encargado de mostrar o registrar la firma del usuario autenticado. Si ya existe una firma registrada, la muestra con el título "Firma registrada" usando `buildFileUrl()` y deshabilita los botones "Seleccionar firma" y "Guardar firma", mostrando el tooltip "La firma ya fue registrada y no se puede cambiar.". Si no existe, permite seleccionar una imagen, ver la vista previa y enviarla al backend. Reutiliza `ActionButton.tsx` (`actionType="upload"` y `actionType="save"`), `LoadingBox.tsx` mientras consulta la firma y un mismo recuadro para la firma registrada y la vista previa. | Se utiliza en la página `UserSignature.tsx` para configurar la firma que será usada en procesos de aprobación y formatos del sistema. |

Estos componentes no se ubican en `components/common/` porque su responsabilidad está directamente relacionada con usuarios y sus configuraciones.
---

#### Regla de organización de componentes

```txt
Si el componente puede usarse en varias vistas, debe ir en components/common.
Si el componente solo pertenece a un módulo específico, debe ir en components/nombreModulo.
Si el componente define la estructura visual general de una página, debe ir en components/layouts.
Los íconos reutilizables deben obtenerse desde el catálogo central ubicado en `icons/appIcons.ts`.
```

Esta organización permite que el proyecto sea más limpio, escalable y fácil de mantener, ya que cada componente tiene una responsabilidad clara y una ubicación lógica dentro de la estructura del frontend.

---

### `src/context/`

Esta carpeta contiene los contextos globales de React.

Se utiliza para manejar información que debe estar disponible en varias partes de la aplicación, como la autenticación del usuario, el token, la sesión activa y el cierre de sesión.

**Ejemplo:**

```txt
context/
└── AuthContext.tsx
```

| Archivo           | Descripción                                                                                                                                                                        | Uso dentro del proyecto                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AuthContext.tsx` | Contexto encargado de manejar el usuario autenticado, el token, el inicio de sesión, el cierre de sesión y la conexión global con Socket.IO cuando el usuario ya está autenticado. | Se utiliza para permitir que componentes, hooks y páginas accedan al usuario actual, validen si existe sesión activa y desconecten el socket al cerrar sesión. |

---

#### Responsabilidad principal

```txt
Manejar el estado global de autenticación.
Guardar y eliminar el token del localStorage.
Consultar el perfil del usuario autenticado.
Conectar Socket.IO cuando existe token y usuario.
Desconectar Socket.IO cuando el usuario cierra sesión.
```

---

#### Funcionamiento general de `AuthContext.tsx`

El contexto de autenticación administra la sesión del usuario dentro del frontend.

Cuando el usuario inicia sesión, el token se guarda en el `localStorage` y también en el estado global del contexto. Luego, el sistema consulta el perfil del usuario autenticado mediante el endpoint correspondiente.

Si el perfil se obtiene correctamente, se guarda la información del usuario en el estado global. Cuando ya existe un token válido y un usuario cargado, el sistema conecta Socket.IO para habilitar funcionalidades en tiempo real, como el chat de PQR y las notificaciones internas.

Cuando el usuario cierra sesión, `logout(reason)` desconecta Socket.IO, elimina el token del `localStorage`, limpia la información del usuario y registra el cierre en la auditoría mediante `logoutUser()`. El motivo puede ser `MANUAL` (valor por defecto) o `INACTIVITY`. El token se borra antes de llamar al backend, para que el cierre se vea de inmediato y otra pestaña no registre el mismo cierre dos veces.

El contexto también escucha el evento `storage`: si otra pestaña borra el token, esta pestaña también cierra la sesión.

---

### `src/data/`

Esta carpeta contiene datos estáticos o listas reutilizables dentro del frontend.

Los archivos ubicados en `data/` no manejan lógica compleja ni realizan peticiones al backend. Su función principal es centralizar información fija que se usa en diferentes partes del sistema, evitando escribir los mismos datos repetidamente dentro de los componentes.

Ejemplos:

```txt
data/
├── appBrand.ts
├── auditOptions.ts
├── humanTalentOptions.ts
├── menuItems.ts
├── pqrOptions.ts
├── sessionConfig.ts
└── userRoles.ts
```

**Aquí pueden ir datos como:**

```txt
Información de la marca
Roles disponibles
Opciones de menú
Estados de una PQR
Tipos de solicitudes
Textos o configuraciones fijas del sistema
```

**Responsabilidad principal:**

```txt
Centralizar datos fijos para evitar escribirlos repetidamente en los componentes.
```

---

#### `appBrand.ts`

El archivo `appBrand.ts` contiene la información visual fija de la marca del sistema.

Su objetivo principal es centralizar los datos relacionados con el nombre de la aplicación, el logo principal, el ícono del logo y los textos alternativos de las imágenes.

| Propiedad       | Descripción                                             | Uso dentro del proyecto                                                                                              |
| --------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `name`          | Contiene el nombre oficial de la aplicación o empresa.  | Se puede utilizar en títulos, encabezados, menús o pantallas principales.                                            |
| `logo`          | Contiene la ruta del logo principal de INCOBRA a color. | Se utiliza para mostrar el logo completo en pantallas claras como login, header o sidebar.                           |
| `logoWhite`     | Contiene la ruta del logo principal en color blanco.    | Se utiliza cuando el logo debe mostrarse sobre fondos oscuros o fondos institucionales.                              |
| `logoIcon`      | Contiene la ruta del ícono del logo a color.            | Se utiliza cuando se necesita una versión más pequeña del logo, por ejemplo en menús contraídos o vistas responsive. |
| `logoIconWhite` | Contiene la ruta del ícono del logo en color blanco.    | Se utiliza en fondos oscuros, barras laterales o encabezados institucionales.                                        |
| `logoAlt`       | Contiene el texto alternativo de la imagen.             | Mejora la accesibilidad y sirve como descripción si la imagen no carga.                                              |

---

#### `auditOptions.ts`

Este archivo contiene las listas fijas de la auditoría: el nombre legible de cada módulo (`AUDIT_MODULE_LABELS`), el orden de las pestañas (`AUDIT_MODULE_ORDER`) y las acciones de cada módulo con su nombre legible (`AUDIT_ACTIONS_BY_MODULE`). Si el backend agrega una acción nueva, se debe agregar aquí.

**Responsabilidad principal:**

```txt
Centralizar los módulos y acciones de la auditoría con sus nombres legibles.
```

---

#### `sessionConfig.ts`

Este archivo contiene la configuración del cierre de sesión por inactividad:

| Constante | Valor | Descripción |
| --------- | ----- | ----------- |
| `INACTIVITY_LIMIT_MS` | 15 minutos | Tiempo sin actividad antes de cerrar la sesión. |
| `INACTIVITY_WARNING_MS` | 60 segundos | Tiempo antes del cierre en que aparece el aviso. |
| `ACTIVITY_SAVE_INTERVAL_MS` | 5 segundos | Cada cuánto se guarda la actividad, para no escribir en cada movimiento del mouse. |
| `LAST_ACTIVITY_KEY` | `lastActivityAt` | Clave del `localStorage` donde se guarda la hora de la última actividad, compartida entre pestañas. |

**Responsabilidad principal:**

```txt
Centralizar los tiempos del cierre de sesión por inactividad para cambiarlos en un solo lugar.
```

---

#### `humanTalentOptions.ts`

El archivo `humanTalentOptions.ts` contiene las opciones estáticas utilizadas en el módulo de Talento Humano.

| Constante                   | Descripción                                                                     | Uso dentro del proyecto                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `requisitionReasonOptions`  | Contiene los motivos permitidos para crear una requisición de personal.         | Se utiliza en el formulario de creación de requisición para seleccionar el motivo de la solicitud.            |
| `contractTypeOptions`       | Contiene los tipos principales de contratación disponibles.                     | Se utiliza para seleccionar si la contratación será directa, temporal o practicante.                          |
| `directContractTypeOptions` | Contiene las opciones permitidas cuando el tipo de contratación es directa.     | Se utiliza para seleccionar si el contrato directo será indefinido o fijo.                                    |
| `internContractTypeOptions` | Contiene las opciones permitidas cuando el tipo de contratación es practicante. | Se utiliza para seleccionar si el practicante será aprendiz, pasante o rotante.                               |
| `requisitionStatusOptions`  | Contiene los estados disponibles para una requisición de personal.              | Se utilizará en listados, filtros o vistas donde se necesite mostrar o consultar el estado de la requisición. |
| `candidateApplicationConceptOptions` | Contiene las opciones `Ingreso` y `Modificación de cargo` utilizadas en el concepto de aplicación. | Se utiliza en la Fase 1 de la validación de cargo y postulante. |
| `candidatePositionTypeOptions` | Contiene las opciones `Nuevo cargo` y `Cargo existente`. | Se utiliza en la Fase 2 de la validación para clasificar el cargo del proceso. |
| `candidateCompetencyResultOptions` | Contiene las opciones `Detectada` y `Por desarrollar` utilizadas para calificar cada competencia. | Se utiliza en la Fase 5 dentro de `CandidateCompetencyValidationTable.tsx`. |
| `candidateGeneralConceptOptions` | Contiene las frases fijas disponibles para el concepto general de la Evaluación de Competencias. El valor se guarda como texto, por lo que la lista puede ampliarse sin cambiar la lógica del componente. | Se utiliza en la Fase 5 dentro de `CandidateCompetencyEvaluationStep.tsx`. |

---

#### `menuItems.ts`

Este archivo contiene las opciones principales del menú del sistema.

Puede incluir información como el nombre de la opción, la ruta a la que debe navegar, el ícono que se va a mostrar y los roles que tienen permiso para verla.

**Responsabilidad principal:**

```txt
Centralizar las opciones de navegación del sistema.
```

---

#### `pqrOptions.ts`

El archivo `pqrOptions.ts` contiene las opciones estáticas utilizadas en el módulo de PQR.

Su objetivo principal es centralizar las listas que se usan en formularios, filtros y controles de selección relacionados con las solicitudes PQR. De esta manera, los tipos de caso, estados y prioridades no se escriben repetidamente dentro de los componentes o páginas.

| Constante            | Descripción                                                               | Uso dentro del proyecto                                                                                        |
| -------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pqrCaseTypes`       | Contiene los tipos de caso disponibles al momento de crear una nueva PQR. | Se utiliza en formularios donde el usuario selecciona el tipo de solicitud que desea crear.                    |
| `pqrStatusOptions`   | Contiene los estados disponibles para una PQR.                            | Se utiliza en filtros, selectores o acciones administrativas para consultar o cambiar el estado de una PQR.    |
| `pqrPriorityOptions` | Contiene las prioridades disponibles para una PQR.                        | Se utiliza en filtros o selectores donde el administrador o agente define la prioridad de atención de una PQR. |

---

#### `userRoles.ts`

El archivo `userRoles.ts` contiene la lista de roles disponibles dentro del sistema.

Su objetivo principal es centralizar los roles que pueden asignarse a los usuarios, evitando escribirlos manualmente en diferentes componentes, formularios o filtros.

Este archivo importa el tipo `UserRole` desde la interfaz de usuario para asegurar que los roles definidos correspondan con los valores permitidos por el sistema.

| Constante   | Descripción                                         | Uso dentro del proyecto                                                                                    |
| ----------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `userRoles` | Contiene la lista de roles disponibles del sistema. | Se utiliza en formularios, filtros y componentes donde se necesita seleccionar o mostrar roles de usuario. |

---

### `src/hooks/`

Los hooks permiten separar la lógica de una página o componente, dejando los componentes visuales más limpios, organizados y fáciles de mantener.

En lugar de manejar toda la lógica directamente dentro de las páginas, los hooks se encargan de procesos como consultar datos, enviar formularios, manejar estados de carga, controlar errores, escuchar eventos en tiempo real y ejecutar acciones relacionadas con cada módulo.

---

#### Estructura

```txt
hooks/
│
├── audit/
│   └── useAuditLogs.ts
│
├── common/
│   ├── useDebouncedValue.ts
│   ├── useInfiniteScroll.ts
│   └── usePaginatedList.ts
│
├── auth/
│   ├── useChangePassword.ts
│   ├── useInactivityLogout.ts
│   ├── useLogin.ts
│   └── useRegister.ts
│
├── humanTalent/
│   ├── candidateValidation/
│   │   ├── useApplicationConceptValidation.ts
│   │   ├── useCandidateRequirementValidation.ts
│   │   ├── useCompetencyEvaluation.ts
│   │   ├── usePersonnelCandidateValidationDetail.ts
│   │   ├── usePersonnelCandidateValidations.ts
│   │   ├── usePositionValidation.ts
│   │   └── useTechnicalEvaluation.ts
│   │
│   └── requisitions/
│       ├── useCreatePersonnelRequisition.ts
│       ├── usePersonnelRequisitionCandidates.ts
│       ├── usePersonnelRequisitionDetail.ts
│       └── usePersonnelRequisitions.ts
│
├── positionManagement/
│   ├── usePositionProfileRevisionSelector.ts
│   └── usePositionProfileRevisions.ts
│
├── notifications/
│   └── useNotifications.ts
│
├── pqrs/
│   ├── useAdminPqrs.ts
│   ├── useAgentPqrs.ts
│   ├── useCreatePqr.ts
│   ├── useMyPqrs.ts
│   └── usePqrChat.ts
│
└── users/
    ├── useAdminUsers.ts
    ├── useChangeUserPassword.ts
    ├── useUserAccountActions.ts
    ├── useUserPositionAssignment.ts
    └── useUserSignature.ts
```

---

#### Responsabilidad principal

```txt
Separar la lógica de negocio, estado y eventos de los componentes visuales.
```

Los hooks permiten que las páginas y componentes se enfoquen principalmente en mostrar la interfaz, mientras que la lógica de consulta, validación, envío de datos y manejo de respuestas queda centralizada en archivos reutilizables.

---

#### Hooks comunes

```txt
hooks/common/
├── useDebouncedValue.ts
├── useInfiniteScroll.ts
└── usePaginatedList.ts
```

| Hook | Descripción | Uso dentro del proyecto |
| ---- | ----------- | ----------------------- |
| `useDebouncedValue.ts` | Espera a que el usuario termine de escribir antes de buscar. Si pasan 400 ms sin que se escriba otra letra, entrega el texto final. Así el buscador hace una sola consulta al backend en lugar de una por cada letra. | Se utiliza en los buscadores de `AdminPqrs.tsx`, `AgentPqrs.tsx`, `MyPqrs.tsx` y `PersonnelRequisitions.tsx`. |
| `useInfiniteScroll.ts` | Vigila el final de la lista. Cuando el usuario baja y el final aparece en pantalla, avisa para que se carguen más registros. No avisa si ya se están cargando registros o si ya no quedan más. Por defecto vigila el desplazamiento de la página; con `root` vigila un contenedor con su propia barra de desplazamiento, como la lista del menú de notificaciones. Usa `IntersectionObserver`, una herramienta del navegador que detecta cuándo un elemento aparece en pantalla. Devuelve la referencia que se coloca en `InfiniteScrollFooter`. | Se utiliza en `AdminPqrs.tsx`, `AgentPqrs.tsx`, `MyPqrs.tsx`, `PersonnelRequisitions.tsx` y `NotificationBell.tsx`. |
| `usePaginatedList.ts` | Es el encargado de una lista que se carga por bloques. Guarda los registros que ya se trajeron, el total, si quedan más y desde dónde pedir el siguiente bloque (cursor). Al abrir la pantalla trae el primer bloque; cuando `useInfiniteScroll` avisa, trae el siguiente y lo agrega al final sin repetir registros. Si cambian los filtros (`reloadKey`), empieza otra vez desde el primer bloque. Si llega tarde la respuesta de un filtro anterior, la ignora para no mezclar resultados. `reload()` vuelve a empezar la lista (botón actualizar) y `setItems()` cambia un registro sin volver a traer toda la lista. | No lo usan las páginas directamente, sino los hooks: `useAdminPqrs.ts`, `useAgentPqrs.ts`, `useMyPqrs.ts`, `usePersonnelRequisitions.ts` y `useNotifications.ts`. El agente usa dos: uno para "Disponibles" y otro para "Mis asignadas". |

---

#### Hooks del módulo de auditoría

```txt
hooks/audit/
└── useAuditLogs.ts
```

| Hook | Descripción | Uso dentro del proyecto |
| ---- | ----------- | ----------------------- |
| `useAuditLogs.ts` | Maneja la consulta de la auditoría. Controla la pestaña activa (todos los módulos o uno), los filtros de acción, usuario y fechas, la consulta al backend, los estados de carga y el error. Pide al backend solo la página que se está viendo: controla la página, las filas por página y la búsqueda (con `useDebouncedValue`). Vuelve a consultar cada vez que cambia la pestaña, un filtro, la búsqueda o la página, e ignora las respuestas viejas. Al cambiar la pestaña, un filtro o la búsqueda, vuelve a la página 1. Al cambiar de pestaña limpia el filtro de acción, porque cada módulo tiene acciones distintas. También carga una sola vez la lista de usuarios (`getUserOptions()`) para el filtro "Usuario". | Se utiliza en `AuditLogs.tsx`. |

---

#### Hooks del módulo de autenticación

```txt
hooks/auth/
├── useChangePassword.ts
├── useInactivityLogout.ts
├── useLogin.ts
└── useRegister.ts
```

| Hook | Descripción | Uso dentro del proyecto |
| ---- | ----------- | ----------------------- |
| `useChangePassword.ts` | Maneja los campos, validaciones, carga y mensajes del cambio de contraseña del usuario autenticado. | Se utiliza en `ChangePassword.tsx`. |
| `useInactivityLogout.ts` | Cierra la sesión por inactividad. Escucha la actividad del usuario (mouse, teclado, desplazamiento) y guarda la hora en `localStorage`, compartida entre pestañas. Cada segundo calcula el tiempo restante: en el último minuto muestra el aviso y al llegar a cero guarda el mensaje en `sessionStorage` y llama a `logout("INACTIVITY")`. Mientras el aviso está abierto, solo el botón "Seguir conectado" cuenta como actividad. | Se utiliza en `DashboardLayout.tsx`. |
| `useLogin.ts` | Maneja la lógica del inicio de sesión, validaciones, errores, carga y autenticación del usuario. Si la sesión se cerró sin que el usuario lo pidiera (usuario desactivado, token vencido o inactividad), muestra el mensaje guardado en `sessionStorage` y luego lo borra. | Se utiliza en `Login.tsx`. |
| `useRegister.ts` | Maneja los campos, validaciones, mensajes y estado de carga del registro de usuarios. | Se utiliza en `Register.tsx`. |

---

#### Hooks del módulo de Talento Humano

Los hooks de Talento Humano se separan entre `candidateValidation/` y `requisitions/` para mantener aislada la lógica de cada proceso.


```txt
hooks/humanTalent/
├── candidateValidation/
│   ├── useApplicationConceptValidation.ts
│   ├── useCandidateRequirementValidation.ts
│   ├── useCompetencyEvaluation.ts
│   ├── usePersonnelCandidateValidationDetail.ts
│   ├── usePersonnelCandidateValidations.ts
│   ├── usePositionValidation.ts
│   └── useTechnicalEvaluation.ts
│
└── requisitions/
    ├── useCreatePersonnelRequisition.ts
    ├── usePersonnelRequisitionCandidates.ts
    ├── usePersonnelRequisitionDetail.ts
    └── usePersonnelRequisitions.ts
```

| Hook                                   | Descripción                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Uso dentro del proyecto                                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `useCreatePersonnelRequisition.ts`     | Maneja la lógica del formulario para crear una requisición de personal. Controla los estados del formulario, carga departamentos, perfiles de cargo y ciudades, consulta automáticamente la revisión vigente del cargo seleccionado, valida la información con Yup, limpia errores, muestra mensajes de respuesta y envía la requisición al backend junto con el identificador de la revisión utilizada. También controla campos condicionales relacionados con el motivo y el tipo de contratación.                                                                      | Se utiliza en la página `CreatePersonnelRequisition.tsx`.                                                                                                                |
| `usePersonnelCandidateValidations.ts`  | Maneja la consulta del listado de candidatos disponibles para el módulo de validación, los permisos generales de gestión, estados de carga, errores y mensajes del listado. Pide al backend solo la página que se está viendo: controla la página, las filas por página y la búsqueda, vuelve a la página 1 al cambiar la búsqueda e ignora las respuestas viejas. | Se utiliza en `PersonnelCandidateValidations.tsx`. |
| `useApplicationConceptValidation.ts` | Maneja la lógica exclusiva de la Fase 1: estado del concepto de aplicación, errores, validación Yup, guardado y sincronización con el detalle consultado. | Se utiliza internamente desde `usePersonnelCandidateValidationDetail.ts`. |
| `usePositionValidation.ts` | Maneja la lógica exclusiva de la Fase 2: tipo de cargo, código de control de cambios, errores, validación Yup, guardado y sincronización con el detalle consultado. | Se utiliza internamente desde `usePersonnelCandidateValidationDetail.ts`. |
| `useCandidateRequirementValidation.ts` | Maneja la lógica exclusiva de la Fase 3: evaluación de requisitos, cumplimiento, evidencia, cierre de brecha, resultado final de aptitud, errores, validación Yup y guardado. | Se utiliza internamente desde `usePersonnelCandidateValidationDetail.ts`. |`usePersonnelCandidateValidationDetail.ts`. |
| `useTechnicalEvaluation.ts` | Maneja la lógica exclusiva de la Fase 4: calificaciones de entrevista y examen, selección de la evidencia PDF del examen, errores, validación, guardado de notas y confirmación final de aptitud. | Se utiliza internamente desde `usePersonnelCandidateValidationDetail.ts`. |
| `useCompetencyEvaluation.ts` | Maneja la lógica exclusiva de la Fase 5: pruebas psicotécnicas dinámicas (agregar, quitar y editar), resultados de competencias, concepto general, resultado de aptitud, PDF de soporte (agregar y quitar), errores por campo, validación Yup, limpieza de espacios y guardado unificado de toda la fase en una sola petición. | Se utiliza internamente desde `usePersonnelCandidateValidationDetail.ts`. |
| `usePersonnelCandidateValidationDetail.ts` | Actúa como hook coordinador del detalle de validación. Consulta el candidato, administra permisos, carga general, errores y mensajes compartidos, y conecta los hooks independientes de las Fases 1, 2, 3, 4 y 5. Expone `loadCandidateDetail()` para volver a consultar el detalle y `loadingDetail` mientras consulta. | Se utiliza en la página `PersonnelCandidateValidationDetail.tsx`, que usa `loadCandidateDetail()` y `loadingDetail` para el botón de actualizar y envía el resultado completo a `PersonnelCandidateValidationSection.tsx` mediante la prop `validationDetail`. |
| `usePersonnelRequisitionCandidates.ts` | Maneja la lógica completa del cargue y la preselección de candidatos. Consulta los candidatos registrados, los tipos de identificación, el historial de movimientos y las fotografías históricas de cada cargue cerrado. Controla el formulario de registro y edición, la carga de hojas de vida, la eliminación de candidatos, el cierre y la reapertura del cargue. También administra la selección temporal de candidatos, permite agregar o retirar candidatos de la selección y confirma la preselección definitiva. Controla las reglas relacionadas con el plazo de presentación inicial, las justificaciones requeridas cuando corresponde y los motivos de reapertura. Después de las acciones que modifican el proceso, actualiza la información necesaria para mantener la vista sincronizada sin recargar la página. | Se utiliza en `PersonnelRequisitionCandidatesSection.tsx`. |
| `usePersonnelRequisitionDetail.ts`     | Maneja la consulta del detalle completo de una requisición de personal mediante su identificador. Controla el estado de carga, almacena la requisición obtenida, procesa errores de la petición y permite volver a cargar la información cuando sea necesario.                                                                                                                                                                                                                                                                                                            | Se utiliza en `PersonnelRequisitionDetail.tsx` y `PersonnelRequisitionFormat.tsx` para consultar la misma información desde la vista de detalle y el formato imprimible. |
| `usePersonnelRequisitions.ts`          | Maneja la lógica principal del listado y flujo de requisiciones de personal. Recibe los filtros de la página y carga las requisiciones por bloques con `usePaginatedList`, controla estados de carga, selecciona la requisición sobre la que se realizará una acción y coordina las decisiones de aprobación o rechazo. También maneja la creación de la confirmación de contratación, las decisiones de Talento Humano, la apertura y cierre de diálogos y los mensajes mostrados mediante snackbar.                                                                                                                           | Se utiliza en la página `PersonnelRequisitions.tsx` para listar y gestionar las requisiciones según los permisos y el paso actual del usuario dentro del flujo.          |

---

Este hook centraliza el comportamiento de la página principal del módulo de requisiciones.

**Puede controlar información como:**

```txt
Listado de requisiciones.
Carga inicial de información.
Requisición seleccionada.
Estados de aprobación o rechazo.
Confirmación final de contratación.
Apertura de diálogos.
Mensajes de éxito, error, información o advertencia.
Actualización del listado después de una decisión.
```

La página `PersonnelRequisitions.tsx` no debe ejecutar directamente las peticiones del servicio. Debe utilizar las funciones expuestas por este hook para aprobar, rechazar, confirmar o actualizar una requisición.

---


#### Hooks del módulo de Gestión de Cargos

```txt
hooks/positionManagement/
├── usePositionProfileRevisionSelector.ts
└── usePositionProfileRevisions.ts
```

| Hook                                    | Descripción                                                                                                                                                                                                                                                                                  | Uso dentro del proyecto                                                                           |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `usePositionProfileRevisionSelector.ts` | Maneja la selección del departamento y del perfil de cargo. Carga los departamentos disponibles, consulta los perfiles asociados con el departamento seleccionado y permite recuperar la selección almacenada en los parámetros de la URL.                                                   | Se utiliza en `PositionProfileRevisions.tsx`.                                                     |
| `usePositionProfileRevisions.ts` | Maneja la lógica principal de las revisiones de perfiles de cargo. Consulta el listado y detalle de revisiones, administra formularios, validaciones, diálogos, estados de carga y mensajes, y ejecuta las operaciones de crear, actualizar y publicar revisiones. | Se utiliza en `PositionProfileRevisionsSection.tsx` y las páginas relacionadas con la gestión de revisiones del perfil de cargo. |

La lógica de revisiones debe permanecer en `hooks/positionManagement/` y no en `hooks/humanTalent/`.

---

#### Hooks del módulo de notificaciones

```txt
hooks/notifications/
└── useNotifications.ts
```

| Hook                  | Descripción                                                                                                                                                                                                                         | Uso dentro del proyecto               |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `useNotifications.ts` | Maneja la lógica de las notificaciones del usuario autenticado. Carga las notificaciones por bloques con `usePaginatedList` según la pestaña activa (todas o no leídas), obtiene el contador de no leídas, permite marcar una o todas como leídas y escucha nuevas notificaciones mediante Socket.IO. | Se utiliza en `NotificationBell.tsx`. |

Este hook permite mantener sincronizado el contador de notificaciones sin recargar completamente la aplicación.

---

#### Hooks del módulo de PQR

```txt
hooks/pqrs/
├── useAdminPqrs.ts
├── useAgentPqrs.ts
├── useCreatePqr.ts
├── useMyPqrs.ts
└── usePqrChat.ts
```

| Hook              | Descripción                                                                                                                                                                                           | Uso dentro del proyecto                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `useAdminPqrs.ts` | Maneja la lógica relacionada con la administración de PQR. Recibe los filtros de la página y carga las PQR por bloques con `usePaginatedList`. Controla el cambio de estados, modificación de prioridad, asignación de agentes y demás acciones administrativas. | Se utiliza en el módulo administrativo de PQR.            |
| `useAgentPqrs.ts` | Maneja las PQR disponibles y asignadas a los agentes. Recibe los filtros de la página y carga cada lista por bloques con `usePaginatedList`; expone los datos de la lista de la vista activa. Consulta los totales de las tarjetas con `getAgentPqrsSummary()`. Permite tomar casos, gestionar la atención y actualizar en tiempo real el contador de mensajes sin revisar. | Se utiliza en las páginas correspondientes al rol agente. |
| `useCreatePqr.ts` | Maneja la lógica del formulario para crear una PQR. Controla los campos, archivo adjunto, validaciones, estado de carga, mensajes de éxito o error y envío de la solicitud al backend.                | Se utiliza en la página `CreatePqr.tsx`.                  |
| `useMyPqrs.ts`    | Maneja las PQR creadas por el usuario autenticado. Recibe los filtros de la página, carga las PQR por bloques con `usePaginatedList` y consulta los totales de las tarjetas con `getMyPqrsSummary()`. Controla chat, calificación del servicio y contador de mensajes sin revisar. | Se utiliza en la página `MyPqrs.tsx`.                     |
| `usePqrChat.ts`   | Maneja la lógica del chat de una PQR. Consulta mensajes, envía textos y archivos adjuntos, escucha nuevos mensajes mediante Socket.IO y marca la conversación como leída cuando el usuario la abre.   | Se utiliza en `PqrChatView.tsx`.                          |

---

#### Hooks del módulo de usuarios

```txt
hooks/users/
├── useAdminUsers.ts
├── useChangeUserPassword.ts
├── useUserAccountActions.ts
├── useUserPositionAssignment.ts
└── useUserSignature.ts
```

| Hook | Descripción | Uso dentro del proyecto |
| ---- | ----------- | ----------------------- |
| `useAdminUsers.ts` | Maneja la administración general de usuarios. Pide al backend solo la página que se está viendo en la tabla: controla la página, las filas por página, la búsqueda y los filtros de rol y estado, y vuelve a la página 1 cuando cambian la búsqueda o los filtros. También controla el cambio de roles, la carga masiva y los mensajes asociados con esas operaciones. | Se utiliza en `AdminUsers.tsx`. |
| `useChangeUserPassword.ts` | Maneja el restablecimiento administrativo de contraseña. Controla el usuario seleccionado, apertura y cierre del diálogo, nueva contraseña, confirmación, errores Yup, estado de carga, mensajes y envío de la solicitud al servicio de usuarios. | Se utiliza en `AdminUsers.tsx` junto con `ChangeUserPasswordDialog.tsx`. |
| `useUserAccountActions.ts` | Maneja la activación, la desactivación y el cambio de correo de un usuario. Controla el usuario seleccionado, la acción que se va a confirmar (activar o desactivar), el diálogo de cambio de correo, el nuevo correo, los errores Yup, los estados de carga y los mensajes. Después de cada cambio recarga el listado de usuarios mediante `onAccountChange`. | Se utiliza en `AdminUsers.tsx` junto con `ChangeUserEmailDialog.tsx` y `ConfirmActionDialog.tsx`. |
| `useUserPositionAssignment.ts` | Maneja la asignación de cargos de un usuario. Controla la apertura y cierre del diálogo, la consulta de los cargos disponibles (una sola vez), la consulta del cargo actual y el historial, el cargo seleccionado, la validación antes de guardar, la asignación o cambio de cargo, la confirmación y el retiro del cargo, y los mensajes asociados. Después de cada cambio recarga el listado de usuarios mediante `onAssignmentChange`. | Se utiliza en `AdminUsers.tsx` junto con `UserPositionAssignmentDialog.tsx`. |
| `useUserSignature.ts` | Maneja la lógica de la firma del usuario autenticado. Al montarse consulta la firma registrada mediante `getUserSignature` y la expone en `savedSignatureUrl` (ruta del backend o `null`), con `loadingSignature` mientras consulta. También controla la selección del archivo, la vista previa, el estado de carga, el registro mediante `multipart/form-data` y los mensajes de éxito o error. Después de registrar la firma por primera vez, actualiza `savedSignatureUrl` con la respuesta del backend para mostrarla sin recargar la página. La firma no se puede actualizar una vez registrada. | Se utiliza en `UserSignatureUploader.tsx` para mostrar la firma registrada o permitir que el usuario la registre por primera vez. |

---

### `src/icons/`

Esta carpeta centraliza los íconos utilizados para representar acciones comunes del sistema.

Su objetivo es evitar que los componentes dependan directamente de un ícono específico de Material UI. De esta forma, si en el futuro se desea cambiar la representación visual de una acción, el cambio puede realizarse desde un único archivo.

#### Estructura

```txt
icons/
└── appIcons.ts
```

#### `appIcons.ts`

El archivo `appIcons.ts` contiene el catálogo central de íconos asociados con acciones comunes del sistema.

```txt
save
edit
cancel
approve
reject
delete
view
hide
open
create
send
clear
back
print
file
upload
download
lock
unlock
history
search
filter
refresh
settings
signature
changePassword
folderOpen
assignment
pending
completed
calendar
review
chat
rating
play
position
email
deactivateUser
activateUser
moreOptions
```

También define el tipo `AppIconName`, utilizado para limitar los nombres de íconos permitidos en los componentes que consumen este catálogo.

Convención actual: `save` se utiliza para acciones principales de guardar o enviar formularios, mientras que `create` se reserva para acciones de agregar nuevos elementos.

| Archivo | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `appIcons.ts` | Centraliza la relación entre cada acción semántica del sistema y el ícono que la representa. | Se utiliza principalmente desde componentes reutilizables como `ActionButton.tsx` e `IconActionButton.tsx`. |

**Responsabilidad principal:**

```txt
Centralizar los íconos reutilizables del sistema.
Permitir cambiar un ícono desde un único lugar.
Evitar imports directos repetidos desde `@mui/icons-material` en páginas y componentes cuando el ícono ya existe en el catálogo.
Utilizar nombres generales que permitan reutilizar el mismo ícono en distintos módulos.
Mantener una representación visual consistente de las acciones y estados.
```

---

### `src/interfaces/`

Esta carpeta contiene las interfaces y tipos de TypeScript que definen la estructura de los datos utilizados en el proyecto.

Aquí se declaran los tipos que representan entidades como usuarios, roles, autenticación, PQR, mensajes, archivos adjuntos, notificaciones, respuestas del backend, carga masiva y datos enviados desde formularios.

Las interfaces permiten que el frontend tenga un tipado más seguro, claro y fácil de mantener, evitando repetir estructuras de datos en diferentes archivos.

---

#### Estructura

```txt
interfaces/
│
├── audit/
│   └── auditLog.interface.ts
│
├── auth/
│   └── auth.interface.ts
│
├── common/
│   ├── city.interface.ts
│   ├── identificationType.interface.ts
│   └── message.interface.ts
│
├── humanTalent/
│   ├── candidateValidation/
│   │   └── personnelCandidateValidation.interface.ts
│   │
│   └── requisitions/
│       └── personnelRequisition.interface.ts
│
├── positionManagement/
│   ├── positionProfile.interface.ts
│   └── positionProfileRevision.interface.ts
│
├── notifications/
│   └── notification.interface.ts
│
├── pqrs/
│   └── pqr.interface.ts
│
└── users/
    ├── user.interface.ts
    ├── userPositionAssignment.interface.ts
    ├── bulkUpload.interface.ts
    └── excel.interface.ts
```

---

#### Interfaces del módulo de auditoría

```txt
interfaces/audit/
└── auditLog.interface.ts
```

| Archivo | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `auditLog.interface.ts` | Define los tipos de la auditoría: los módulos (`AuditModule`), el registro tal como lo devuelve el backend (`AuditLog`), los filtros que se envían (`AuditLogFilters`) y la respuesta de la consulta (`AuditLogsResponse`), que incluye los registros, el total y el límite. | Se utiliza en `auditLogService.ts`, `useAuditLogs.ts`, `auditLogUtils.ts` y `AuditLogs.tsx`. |

---

#### Interfaces del módulo de autenticación

```txt
interfaces/auth/
└── auth.interface.ts
```

| Archivo             | Descripción                                                                                                                          | Uso dentro del proyecto                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `auth.interface.ts` | Define los tipos relacionados con autenticación, inicio de sesión, registro, cambio de contraseña, cierre de sesión, respuestas del backend y datos del usuario autenticado. | Se utiliza en servicios, hooks, contexto y páginas relacionadas con autenticación y sesión. |

---

#### Interfaces comunes

```txt
interfaces/common/
├── city.interface.ts
├── identificationType.interface.ts
└── message.interface.ts
```

| Archivo                           | Descripción                                                                                                    | Uso dentro del proyecto                                                                                           |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `city.interface.ts`               | Define los tipos relacionados con las ciudades activas del sistema y la respuesta del backend al consultarlas. | Se utiliza en servicios y formularios que necesitan cargar ciudades, como Talento Humano u otros módulos futuros. |
| `identificationType.interface.ts` | Define `IdentificationType` y la respuesta utilizada para consultar los tipos de identificación activos.       | Se utiliza en formularios y módulos que requieran seleccionar o mostrar un tipo de identificación.                |
| `message.interface.ts`            | Define el tipo común `MessageType`, usado para mensajes visuales como alertas o snackbar.                      | Se utiliza en diferentes módulos para evitar repetir tipos como `success`, `error`, `info` y `warning`.           |

---

#### Interfaces del módulo de Talento Humano

Las interfaces se organizan por proceso: `candidateValidation/` para la validación de postulantes y `requisitions/` para requisiciones, contratación y cargue de candidatos.


```txt
interfaces/humanTalent/
├── candidateValidation/
│   └── personnelCandidateValidation.interface.ts
│
└── requisitions/
    └── personnelRequisition.interface.ts
```

| Archivo                             | Descripción                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Uso dentro del proyecto                                                                                                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `personnelCandidateValidation.interface.ts` | Define la estructura de la información utilizada en el proceso de **Validación de cargo y postulante**. Incluye los datos del candidato, la requisición, el perfil de cargo, los requisitos y competencias evaluados y la información correspondiente a las Fases 1, 2, 3, 4 y 5. También define los estados calculados del listado, los datos que el frontend recibe del backend y los que debe enviar al guardar cada fase, incluyendo las calificaciones de la Evaluación Técnica, las pruebas psicotécnicas, los resultados de competencias, el concepto general y los PDF de soporte de la Evaluación de Competencias. | Se utiliza en los servicios, hooks y componentes relacionados con la validación de candidatos. |
| `personnelRequisition.interface.ts` | Define los tipos e interfaces utilizados en el flujo de requisiciones de personal. Incluye la estructura de las requisiciones, aprobaciones, confirmación de contratación, candidatos, estados del cargue, preselección, historial y demás datos necesarios para mantener un tipado consistente | Se utiliza en servicios, hooks, componentes y páginas relacionadas con la creación, consulta, aprobación, confirmación, cargue, preselección y trazabilidad de candidatos. |

---


#### Interfaces del módulo de Gestión de Cargos

```txt
interfaces/positionManagement/
├── positionProfile.interface.ts
└── positionProfileRevision.interface.ts
```

| Archivo | Descripción | Uso dentro del proyecto |
| -------------------------------------- | ----------- | ----------------------- |
| `positionProfile.interface.ts` | Define los tipos relacionados con los perfiles de cargo y las respuestas utilizadas para consultar los perfiles activos asociados con un departamento. | Se utiliza en servicios, hooks y componentes del módulo de Gestión de Cargos, además de procesos que requieren consultar información de perfiles de cargo. |
| `positionProfileRevision.interface.ts` | Define los tipos relacionados con revisiones de perfiles de cargo, incluyendo estados de revisión, información general, detalle de revisiones, requisitos, competencias, formularios, errores de validación y respuestas provenientes del backend. También incluye las estructuras utilizadas para consultar la revisión vigente de un perfil seleccionado. | Se utiliza en servicios, hooks, componentes y páginas de `positionManagement`, incluyendo la gestión de revisiones, requisitos y competencias, además del formulario de creación de requisiciones cuando requiere consultar la revisión vigente. |

---

#### Interfaces del módulo de notificaciones

```txt
interfaces/notifications/
└── notification.interface.ts
```

| Archivo                     | Descripción                                                                             | Uso dentro del proyecto                                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `notification.interface.ts` | Define los tipos e interfaces relacionados con las notificaciones internas del sistema. | Se utiliza en `notificationService.ts`, `useNotifications.ts`, `NotificationBell.tsx` y eventos de Socket.IO. |

---

#### Interfaces del módulo de PQR

```txt
interfaces/pqrs/
└── pqr.interface.ts
```

| Archivo            | Descripción                                                                                                                                                        | Uso dentro del proyecto                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pqr.interface.ts` | Define los tipos relacionados con PQR, mensajes del chat, archivos adjuntos, estados, prioridades, tipos de caso, calificación, contador de mensajes sin revisar, filtros de los listados, carga por bloques y resúmenes. | Se utiliza en servicios, hooks, componentes y páginas del módulo PQR para tipar solicitudes, mensajes, adjuntos, respuestas del backend y eventos relacionados. |

---

#### Interfaces del módulo de usuarios

```txt
interfaces/users/
├── user.interface.ts
├── userPositionAssignment.interface.ts
├── bulkUpload.interface.ts
└── excel.interface.ts
```

| Archivo                   | Descripción                                                                                                                          | Uso dentro del proyecto                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `user.interface.ts`       | Define los tipos e interfaces relacionados con los usuarios, su rol, cargo, estado y las operaciones asociadas con su administración. | Se utiliza en administración de usuarios, servicios, hooks, componentes relacionados con roles, restablecimiento de contraseña y contexto de autenticación. |
| `userPositionAssignment.interface.ts` | Define los tipos de la asignación de cargos: cargo disponible para asignar, asignación activa o histórica, cargo actual del listado y respuestas del backend al consultar, asignar o retirar un cargo. | Se utiliza en `userPositionAssignmentService.ts`, `useUserPositionAssignment.ts`, `UserPositionAssignmentDialog.tsx` y `user.interface.ts`. |
| `bulkUpload.interface.ts` | Define los tipos relacionados con carga masiva de usuarios, archivos seleccionados, resultados del proceso y errores de importación. | Se utiliza en componentes, hooks y servicios relacionados con la carga masiva de usuarios.                                  |
| `excel.interface.ts`      | Define los tipos relacionados con la estructura y manejo de archivos Excel dentro del frontend.                                      | Se utiliza en funciones o plantillas encargadas de generar, leer o preparar archivos de Excel.                              |

---

### `src/pages/`

Esta carpeta contiene las páginas principales de la aplicación.

Cada archivo representa una vista completa asociada con una ruta del sistema. Las páginas se encargan de organizar componentes, utilizar hooks y presentar la información al usuario.

Las páginas no deben realizar directamente peticiones HTTP ni concentrar lógica extensa. La comunicación con el backend debe mantenerse en los servicios y la lógica de estado, validación y acciones debe separarse mediante hooks.

---

#### Estructura

```txt
pages/
│
├── Dashboard.tsx
│
├── audit/
│   └── AuditLogs.tsx
│
├── auth/
│   ├── Login.tsx
│   └── Register.tsx
│
├── humanTalent/
│   ├── candidateValidation/
│   │   ├── PersonnelCandidateValidationDetail.tsx
│   │   └── PersonnelCandidateValidations.tsx
│   │
│   └── requisitions/
│       ├── CreatePersonnelRequisition.tsx
│       ├── PersonnelRequisitionDetail.tsx
│       ├── PersonnelRequisitionFormat.tsx
│       └── PersonnelRequisitions.tsx
│
├── positionManagement/
│   ├── PositionProfileRevisionCompetencies.tsx
│   ├── PositionProfileRevisionRequirements.tsx
│   └── PositionProfileRevisions.tsx
│
├── pqrs/
│   ├── admin/
│   │   └── AdminPqrs.tsx
│   ├── agent/
│   │   └── AgentPqrs.tsx
│   └── user/
│       ├── CreatePqr.tsx
│       └── MyPqrs.tsx
│
└── users/
    ├── AdminUsers.tsx
    ├── ChangePassword.tsx
    └── UserSignature.tsx
```

---

#### Responsabilidad principal

```txt
Construir las vistas completas del sistema utilizando componentes, hooks y datos obtenidos mediante los servicios.
```

**Las páginas deben enfocarse principalmente en:**

```txt
Organizar la estructura visual.
Utilizar componentes reutilizables.
Consumir la información expuesta por los hooks.
Manejar navegación entre rutas.
Mostrar estados de carga, errores y resultados vacíos.
```

---

#### Páginas generales

```txt
pages/
└── Dashboard.tsx
```

| Página | Descripción |
| ------ | ----------- |
| `Dashboard.tsx` | Representa la página principal de las vistas protegidas. Puede mostrar información general, accesos rápidos, indicadores o contenido relacionado con los módulos disponibles para el usuario. |

---

#### Páginas de autenticación

```txt
pages/auth/
├── Login.tsx
└── Register.tsx
```

| Página | Descripción |
| ------ | ----------- |
| `Login.tsx` | Muestra el formulario de inicio de sesión y utiliza `useLogin.ts` para manejar los datos, validaciones, carga, errores y autenticación del usuario. |
| `Register.tsx` | Muestra el formulario de registro y utiliza `useRegister.ts` para manejar los campos, validaciones, envío de información y mensajes de respuesta. |

Las páginas de autenticación se agrupan en `pages/auth/` porque pertenecen al mismo dominio funcional y corresponden a rutas públicas del sistema.
---

#### Páginas del módulo de Talento Humano

Las páginas se dividen entre `candidateValidation/` y `requisitions/`, de acuerdo con el proceso que representan.


```txt
pages/humanTalent/
├── candidateValidation/
│   ├── PersonnelCandidateValidationDetail.tsx
│   └── PersonnelCandidateValidations.tsx
│
└── requisitions/
    ├── CreatePersonnelRequisition.tsx
    ├── PersonnelRequisitionDetail.tsx
    ├── PersonnelRequisitionFormat.tsx
    └── PersonnelRequisitions.tsx
```

| Página                           | Descripción                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CreatePersonnelRequisition.tsx` | Muestra el formulario para crear una requisición de personal. Utiliza `useCreatePersonnelRequisition.ts` para cargar departamentos, perfiles de cargo y ciudades, consultar y mostrar automáticamente la revisión vigente del cargo seleccionado, controlar los valores, validar la información y enviar la solicitud al backend.                                                                                                                                                                                                                    |
| `PersonnelCandidateValidations.tsx` | Muestra el listado de candidatos disponibles para el proceso de validación de cargo y postulante mediante `DataTable`. Utiliza `ListToolbar` para buscar por nombre, identificación, cargo o área y actualizar el listado (la búsqueda y la paginación se hacen en el backend: la tabla usa `totalCount`), y `IconActionButton` para iniciar, continuar o visualizar la validación según el estado del proceso y el resultado de aptitud de cada fase. Obtiene la etiqueta y el color de cada estado desde `personnelCandidateValidationUtils.ts`. |
|  `PersonnelCandidateValidationDetail.tsx` | Muestra la vista independiente del proceso de validación de un candidato. Obtiene `candidateId` desde la ruta, presenta el encabezado de página y delega a `PersonnelCandidateValidationSection.tsx` el flujo de las cinco fases implementadas. |
| `PersonnelRequisitions.tsx`      | Muestra el listado general de requisiciones de personal y las acciones disponibles según el usuario y el paso actual del flujo. La lista se carga por bloques con scroll infinito y la búsqueda y los filtros (estado, fechas y salario) se aplican en el backend. Utiliza `usePersonnelRequisitions.ts` para consultar, aprobar, rechazar, cancelar y registrar o decidir la confirmación de contratación.                                                                                                                                                                                                                                                                             |
| `PersonnelRequisitionDetail.tsx` | Página encargada de presentar el detalle completo de una requisición de personal. Organiza la información general, las condiciones de contratación, las aprobaciones, la confirmación de contratación y los vistos buenos de Talento Humano. Cuando el proceso de candidatos ha sido iniciado, integra la sección correspondiente para mostrar y gestionar el cargue, la preselección y la trazabilidad de los candidatos según el estado del proceso y los permisos del usuario. |
| `PersonnelRequisitionFormat.tsx` | Construye la vista independiente utilizada para visualizar e imprimir el formato de requisición. Presenta la información general, el código y la revisión del perfil de cargo utilizada, opciones seleccionadas, firmas, fechas y estado general mediante una marca de agua. Reutiliza `usePersonnelRequisitionDetail.ts` y los componentes ubicados en `components/humanTalent/requisitionFormat/`.                                                                                                                                                 |

---

#### Páginas del módulo de Gestión de Cargos

```txt
pages/positionManagement/
├── PositionProfileRevisionCompetencies.tsx
├── PositionProfileRevisionRequirements.tsx
└── PositionProfileRevisions.tsx
```

| Página | Descripción |
| ------ | ----------- |
| `PositionProfileRevisions.tsx` | Página encargada de mostrar y administrar las revisiones asociadas a los perfiles de cargo. Permite consultar la información de las revisiones, crear nuevas versiones del perfil y acceder a las vistas específicas de requisitos y competencias relacionadas con una revisión seleccionada. Organiza la información utilizando los componentes correspondientes del módulo de gestión de cargos. |
| `PositionProfileRevisionRequirements.tsx` | Página encargada de mostrar y gestionar los requisitos asociados a una revisión específica del perfil de cargo. Permite consultar los requisitos registrados, crear nuevos registros, actualizar información existente y administrar los datos relacionados mediante los componentes del módulo de requisitos. |
| `PositionProfileRevisionCompetencies.tsx` | Página encargada de mostrar y gestionar las competencias asociadas a una revisión específica del perfil de cargo. Permite consultar las competencias registradas, crear nuevos registros, actualizar información existente y administrar los datos relacionados mediante los componentes del módulo de competencias. |

Estas páginas se mantienen dentro de `pages/positionManagement/` porque representan vistas completas asociadas al flujo de gestión de perfiles de cargo. La lógica específica de presentación y administración se delega en componentes, hooks y servicios correspondientes, manteniendo separada la responsabilidad de cada capa.

---

#### Páginas del módulo de PQR

```txt
pages/pqrs/
├── admin/
│   └── AdminPqrs.tsx
├── agent/
│   └── AgentPqrs.tsx
└── user/
    ├── CreatePqr.tsx
    └── MyPqrs.tsx
```

Las páginas del módulo de PQR se organizan según el tipo de usuario y las acciones que puede realizar.

---

##### Páginas administrativas

| Página | Descripción |
| ------ | ----------- |
| `AdminPqrs.tsx` | Muestra las PQR disponibles para administración. Permite consultar solicitudes, modificar estados y prioridades, asignar agentes y ejecutar acciones administrativas. La lista se carga por bloques con scroll infinito y la búsqueda y los filtros (estado, prioridad, tipo de caso, agente y fechas) se aplican en el backend. |

---

##### Páginas del agente

| Página | Descripción |
| ------ | ----------- |
| `AgentPqrs.tsx` | Muestra las PQR disponibles y asignadas al agente autenticado. Permite tomar solicitudes, gestionar casos y consultar novedades del chat. Cada vista se carga por bloques con scroll infinito y la búsqueda y los filtros (estado, prioridad y tipo de caso) se aplican en el backend. |

---

##### Páginas del usuario

| Página | Descripción |
| ------ | ----------- |
| `CreatePqr.tsx` | Muestra el formulario para registrar una nueva PQR, incluyendo tipo de caso, descripción y archivo adjunto cuando corresponde. |
| `MyPqrs.tsx` | Muestra las PQR creadas por el usuario autenticado. Permite consultar detalles, acceder al chat y realizar la calificación del servicio cuando corresponde. La lista se carga por bloques con scroll infinito; el buscador busca por número y descripción, y los filtros son estado y tipo de caso. |
---

#### Páginas del módulo de usuarios

```txt
pages/users/
├── AdminUsers.tsx
├── ChangePassword.tsx
└── UserSignature.tsx
```

| Página | Descripción |
| ------ | ----------- |
| `AdminUsers.tsx` | Muestra la administración de usuarios del sistema. Agrupa las acciones de cada fila en `RowActionsMenu.tsx`. Permite consultar, buscar y filtrar registros por rol y estado (la búsqueda, los filtros y la paginación se hacen en el backend: la tabla usa `totalCount`), modificar roles, asignar o retirar cargos, restablecer contraseñas, cambiar correos, activar o desactivar usuarios, actualizar la información visible y realizar procesos de carga masiva. Su función principal es organizar la interfaz y coordinar las acciones disponibles para la gestión de usuarios. |
| `ChangePassword.tsx` | Muestra la configuración para cambiar la contraseña del usuario autenticado mediante `useChangePassword.ts` y los campos reutilizables de contraseña. |
| `UserSignature.tsx` | Muestra la página de configuración de firma del usuario autenticado. Utiliza `UserSignatureUploader.tsx` y `useUserSignature.ts` para seleccionar, validar, previsualizar y cargar la imagen que será utilizada en aprobaciones y formatos del sistema. |

Estas páginas se ubican en `pages/users/` porque corresponden a la administración o configuración de usuarios y se mantienen separadas de los módulos funcionales como PQR o Talento Humano.
---

#### Páginas del módulo de auditoría

```txt
pages/audit/
└── AuditLogs.tsx
```

| Página | Descripción |
| ------ | ----------- |
| `AuditLogs.tsx` | Muestra la auditoría del sistema, solo para ADMIN y solo de lectura. Usa `ViewToggleButtons` para las pestañas por módulo (Todos, Inicio de sesión, Usuarios, PQR, Perfiles de cargo y Talento Humano) y `DataTable` con las columnas Fecha y hora, Usuario, Módulo (solo en "Todos"), Acción y Descripción. En `ListToolbar` tiene el buscador y los filtros de usuario, acción y fechas, que se envían al backend. La tabla pagina en el backend (`totalCount`). Los intentos fallidos de inicio de sesión se muestran en rojo y, como no tienen usuario, muestran el correo escrito y "Sin sesión". La tabla se muestra siempre, aunque no haya registros, para que los filtros sigan disponibles. |

La página se ubica en `pages/audit/` porque registra acciones de todos los módulos y no pertenece a uno en particular. Se accede desde la ruta `/audit-logs` y la opción "Auditoría" del menú.

---

#### Regla de organización de páginas

```txt
Las páginas generales sin un módulo específico se ubican directamente en pages.
Las páginas de autenticación se ubican en pages/auth.
Las páginas específicas de un módulo deben ubicarse en pages/nombreModulo.
Las páginas organizadas por rol pueden dividirse en subcarpetas como admin, agent o user.
Las páginas deben consumir hooks y componentes, evitando realizar directamente peticiones HTTP.
La lógica reutilizable no debe permanecer dentro de las páginas.
```

Esta organización permite que cada ruta tenga una vista claramente identificada y evita mezclar páginas pertenecientes a diferentes módulos o responsabilidades.

---

### `src/routes/`

La carpeta `routes/` contiene los archivos encargados de organizar el acceso a las diferentes páginas del sistema.

Su función principal es definir qué página debe mostrarse según la dirección a la que navega el usuario y controlar si puede acceder a ella dependiendo de si tiene o no una sesión iniciada.

De esta manera, la navegación se mantiene centralizada y no es necesario controlar el acceso individualmente dentro de cada página.

#### Estructura

```txt
routes/
├── AppRoutes.tsx
├── PrivateRoute.tsxs
└── PublicRoute.tsx
```

| Archivo | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `AppRoutes.tsx` | Archivo principal de navegación del sistema. Organiza las páginas disponibles y define cuáles pertenecen al acceso público y cuáles forman parte de las áreas internas de la aplicación. | Se utiliza para relacionar cada dirección del sistema con la página que debe mostrarse al usuario. |
| `PrivateRoute.tsx` | Controla el acceso a las páginas que requieren que el usuario haya iniciado sesión. Evita que una persona sin autenticación pueda ingresar directamente a las áreas internas del sistema. | Se utiliza para proteger páginas como el Dashboard, PQR, Talento Humano, Gestión de Cargos, usuarios y configuraciones personales. |
| `PublicRoute.tsx` | Controla el acceso a las páginas destinadas a usuarios que todavía no han iniciado sesión. Evita que un usuario autenticado regrese nuevamente a las páginas de inicio de sesión o registro mientras su sesión continúa activa. | Se utiliza principalmente para proteger las páginas `Login.tsx` y `Register.tsx`. |

---

### `src/services/`

Esta carpeta contiene las funciones encargadas de comunicarse con el backend.

Aquí se centralizan las peticiones HTTP realizadas con Axios y la comunicación en tiempo real mediante Socket.IO. Su objetivo principal es evitar que los componentes, páginas o hooks llamen directamente a la API o configuren manualmente la conexión con sockets.

Los servicios permiten mantener separada la lógica de comunicación con el backend, dejando que las páginas y componentes se enfoquen en mostrar la información y manejar la interacción del usuario.

---

#### Estructura

```txt
services/
│
├── audit/
│   └── auditLogService.ts
│
├── auth/
│   └── authService.ts
│
├── common/
│   ├── cityService.ts
│   └── identificationTypeService.ts
│
├── humanTalent/
│   ├── candidateValidation/
│   │   └── personnelCandidateValidationService.ts
│   │
│   └── requisitions/
│       └── personnelRequisitionService.ts
│
├── positionManagement/
│   ├── positionProfileRevisionService.ts
│   └── positionProfileService.ts
│
├── notifications/
│   └── notificationService.ts
│
├── pqrs/
│   └── pqrService.ts
│
├── sockets/
│   └── socketService.ts
│
└── users/
    ├── userPositionAssignmentService.ts
    └── userService.ts
```

---

#### Responsabilidad principal de `services/`

```txt
Separar las peticiones HTTP y la comunicación en tiempo real de los componentes visuales.
```

Los componentes no deberían llamar directamente a Axios ni configurar directamente Socket.IO.

Lo ideal es que usen funciones centralizadas en los servicios. Esto permite que páginas, hooks y componentes se enfoquen en mostrar información y manejar la interacción del usuario, mientras que los servicios se encargan de la comunicación con el backend.

---

#### Servicios del módulo de auditoría

```txt
services/audit/
└── auditLogService.ts
```

| Archivo | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `auditLogService.ts` | Contiene la función HTTP para consultar la auditoría. | Se utiliza desde `useAuditLogs.ts`. |

---

##### Funciones en `auditLogService.ts`

```txt
getAuditLogs()
```

| Función | Descripción |
| ------- | ----------- |
| `getAuditLogs(filters)` | Consulta una página de los registros de la auditoría mediante `GET /audit-logs`. Envía los filtros, la búsqueda, `page` y `pageSize` como parámetros de la URL; los que van vacíos no se envían. |

---

#### Servicios del módulo de autenticación

```txt
services/auth/
└── authService.ts
```

| Archivo          | Descripción                                                                                 | Uso dentro del proyecto                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `authService.ts` | Contiene las funciones HTTP relacionadas con inicio de sesión, registro y cambio de contraseña. | Se utiliza desde los hooks de autenticación para comunicarse con los endpoints correspondientes. |

---

##### Funciones en `authService.ts`

```txt
loginUser()
registerUser()
changePassword()
logoutUser()
```

| Función | Descripción |
| ------- | ----------- |
| `loginUser(data)` | Envía el correo y la contraseña al backend para iniciar sesión. |
| `registerUser(data)` | Envía la información necesaria para registrar un nuevo usuario en el sistema. |
| `changePassword(data)` | Envía la contraseña actual y la nueva contraseña del usuario autenticado al backend. |
| `logoutUser(reason, token)` | Registra el cierre de sesión en el backend mediante `POST /auth/logout`. Recibe el token porque se llama justo después de borrarlo del navegador. |

---

#### Servicios comunes

```txt
services/common/
├── cityService.ts
└── identificationTypeService.ts
```

| Archivo                        | Descripción                                                                                                    | Uso dentro del proyecto                                                                                                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `cityService.ts`               | Contiene la función HTTP encargada de consultar las ciudades activas disponibles en el sistema.                | Se utiliza desde formularios y hooks que necesitan cargar ciudades, como el formulario de creación de requisiciones de personal. |
| `identificationTypeService.ts` | Contiene la función HTTP encargada de consultar los tipos de identificación activos disponibles en el sistema. | Se utiliza en formularios que requieren seleccionar el tipo de identificación, como el registro y edición de candidatos.         |

---

##### Funciones en servicios comunes

```txt
getCities()
getIdentificationTypes()
```

| Función                    | Descripción                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `getCities()`              | Consulta las ciudades activas disponibles mediante el endpoint común de ciudades.     |
| `getIdentificationTypes()` | Consulta los tipos de identificación activos mediante `/common/identification-types`. |

---

#### Servicios del módulo de Talento Humano

Los servicios se separan entre `candidateValidation/` y `requisitions/` para mantener agrupadas las peticiones HTTP de cada proceso.


```txt
services/humanTalent/
├── candidateValidation/
│   └── personnelCandidateValidationService.ts
│
└── requisitions/
    └── personnelRequisitionService.ts
```

| Archivo                          | Descripción                                                                                                                                                                                                                                                                                                                                                              | Uso dentro del proyecto                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `personnelCandidateValidationService.ts` | Contiene las funciones HTTP del proceso de validación de cargo y postulante. Permite consultar el listado y el detalle, guardar las Fases 1, 2 y 3, registrar las calificaciones de la Fase 4, confirmar la Evaluación Técnica y completar la Evaluación de Competencias de la Fase 5. | Se utiliza desde los hooks de validación de candidatos. |
| `personnelRequisitionService.ts` | Centraliza las peticiones HTTP del módulo de requisiciones de personal. Incluye operaciones para crear, consultar y gestionar requisiciones, confirmaciones de contratación y candidatos, además de cierre, reapertura, historial de movimientos, fotografías históricas y confirmación de preselección de candidatos. | Se utiliza desde los hooks del módulo de Talento Humano para comunicarse con los endpoints del backend relacionados con requisiciones, aprobaciones, contratación, cargue, preselección y trazabilidad de candidatos. |

---


##### Funciones en `personnelCandidateValidationService.ts`

```txt
getPersonnelCandidateValidations(params)
getPersonnelCandidateValidationDetail()
createPersonnelCandidateValidation()
updatePersonnelCandidatePositionValidation()
completePersonnelCandidateValidation()
savePersonnelCandidateTechnicalEvaluation()
approvePersonnelCandidateTechnicalEvaluation()
completePersonnelCandidateCompetencyEvaluation()
```

| Función | Descripción |
| ------- | ----------- |
| `getPersonnelCandidateValidations(params)` | Consulta una página de los candidatos preseleccionados disponibles para el módulo de validación junto con el estado resumido del proceso. `params` lleva la búsqueda, `page` y `pageSize`. Talento Humano consulta el conjunto general y los creadores autorizados consultan únicamente candidatos de sus propias requisiciones. |
| `getPersonnelCandidateValidationDetail(candidateId)` | Consulta el detalle de un candidato, la requisición, la revisión exacta del perfil, la validación existente y la Evaluación Técnica cuando aplica. |
| `createPersonnelCandidateValidation(candidateId, data)` | Crea la validación al guardar la Fase 1 con el concepto de aplicación seleccionado. |
| `updatePersonnelCandidatePositionValidation(candidateId, data)` | Guarda la Fase 2 con el tipo de cargo y el código de control de cambios cuando corresponde. |
| `completePersonnelCandidateValidation(candidateId, data)` | Completa la Fase 3 enviando el resultado final y la evaluación de cada descripción de requisito. |
| `savePersonnelCandidateTechnicalEvaluation(candidateId, data)` | Registra las calificaciones de entrevista y examen de la Fase 4 y permite enviar la evidencia PDF del examen. Recibe los datos como `FormData`, enviando `interviewScore`, `examScore` y, cuando existe, el archivo mediante el campo `file`. Las notas pueden guardarse de forma independiente y, cuando ambas existen, la evaluación queda pendiente de aprobación. |
| `approvePersonnelCandidateTechnicalEvaluation(candidateId, data)` | Confirma la Evaluación Técnica indicando si el postulante es apto o no apto para continuar. Esta acción corresponde al usuario que creó la requisición. |
| `completePersonnelCandidateCompetencyEvaluation(candidateId, data, evidenceFiles)` | Completa la Fase 5 mediante `PATCH /human-talent/candidate-validations/:candidateId/competency-evaluation`. Construye un `FormData`: los datos (pruebas psicotécnicas, resultados de competencias, concepto general y si el postulante es apto) viajan como JSON en el campo `data`, y cada PDF de soporte se agrega con la key `files`. El backend guarda toda la información en una única transacción. |

---

##### Funciones en `personnelRequisitionService.ts`

```txt
getDepartments()
createPersonnelRequisition()
getPersonnelRequisitions()
getPersonnelRequisitionById()
decidePersonnelRequisition()
createPersonnelHiringConfirmation()
decidePersonnelHiringConfirmation()
createPersonnelRequisitionCandidate()
getPersonnelRequisitionCandidates()
updatePersonnelRequisitionCandidate()
deletePersonnelRequisitionCandidate()
closePersonnelRequisitionCandidates()
reopenPersonnelRequisitionCandidates()
getPersonnelCandidateSubmissionHistory()
getPersonnelCandidateSubmissionBatches()
preselectPersonnelRequisitionCandidates()
```

| Función | Descripción |
| ------- | ----------- |
| `getDepartments()` | Consulta los departamentos o áreas activas disponibles para crear una requisición de personal. |
| `createPersonnelRequisition(data)` | Envía al backend la información necesaria para crear una nueva requisición de personal. |
| `getPersonnelRequisitions()` | Consulta las requisiciones en las que participa el usuario autenticado. |
| `getPersonnelRequisitionById(requisitionId)` | Consulta el detalle completo de una requisición mediante su identificador. |
| `decidePersonnelRequisition(requisitionId, data)` | Permite aprobar, rechazar o cancelar el paso actual del flujo de una requisición. |
| `createPersonnelHiringConfirmation(requisitionId, data)` | Registra la confirmación final de contratación asociada con una requisición aprobada. |
| `decidePersonnelHiringConfirmation(hiringConfirmationId, data)` | Permite aprobar, rechazar o cancelar el paso actual de una confirmación de contratación. |
| `createPersonnelRequisitionCandidate(requisitionId, data)` | Registra un candidato mediante `multipart/form-data`, enviando tipo de identificación, número de identificación, nombre, observación y hoja de vida. |
| `getPersonnelRequisitionCandidates(requisitionId)` | Consulta los candidatos registrados para una requisición. Mientras el cargue está abierto, la consulta está restringida al Analista de Talento Humano; cuando está cerrado, también pueden consultar los usuarios autorizados para visualizar la requisición. |
| `updatePersonnelRequisitionCandidate(requisitionId, candidateId, data)` | Actualiza los datos o la hoja de vida de un candidato mientras el cargue permanece abierto. |
| `deletePersonnelRequisitionCandidate(requisitionId, candidateId)` | Elimina un candidato y su archivo asociado mientras el cargue permanece abierto. |
| `closePersonnelRequisitionCandidates(requisitionId, data)` | Cierra el cargue. En el primer cierre conserva la fecha en `candidateSubmissionClosedAt`; si se realiza después de `candidateSubmissionDeadlineAt`, envía `lateReason`. En cierres posteriores no vuelve a evaluar el plazo inicial y el primer cierre no cambia. |
| `reopenPersonnelRequisitionCandidates(requisitionId, data)` | Reabre un cargue cerrado enviando obligatoriamente `reason`. Cambia el estado a `ABIERTA`, pero conserva `candidateSubmissionDeadlineAt` y `candidateSubmissionClosedAt`; no concede un nuevo plazo de dos días. |
| `getPersonnelCandidateSubmissionHistory(requisitionId)` | Consulta los registros `REAPERTURA` y `CIERRE` posteriores a la presentación inicial, incluyendo motivo cuando corresponde, usuario responsable y fecha del movimiento. |
| `getPersonnelCandidateSubmissionBatches(requisitionId)` | Consulta las fotografías históricas generadas en cada cierre del cargue. Cada registro contiene el número de cargue, fecha, usuario que cerró y la lista inmutable de candidatos con su orden, identificación y nombre. |
| `preselectPersonnelRequisitionCandidates(requisitionId, data)` | Confirma la preselección de uno o varios candidatos enviando `candidateIds`. La acción solo puede realizarla el responsable actual de la requisición (quien tiene hoy su cargo responsable) cuando esta está aprobada y el cargue está cerrado; una preselección confirmada queda registrada de forma permanente. |

---

#### Servicios del módulo de Gestión de Cargos

```txt
services/positionManagement/
├── positionProfileService.ts
└── positionProfileRevisionService.ts
```

| Archivo                             | Descripción                                                                                                                                                                                       | Uso dentro del proyecto                                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `positionProfileService.ts`         | Contiene las funciones HTTP utilizadas para consultar los perfiles de cargo activos desde el endpoint de Gestión de Cargos.                                                                       | Se utiliza en los selectores del módulo y también puede ser consumido por el formulario de requisiciones. |
| `positionProfileRevisionService.ts` | Contiene todas las funciones HTTP relacionadas con la gestión de revisiones de perfiles de cargo. Permite crear, consultar, actualizar, eliminar y publicar revisiones, además de administrar los requisitos y competencias asociados a una revisión. | Se utiliza desde los hooks y páginas relacionadas con la gestión de revisiones, requisitos y competencias del perfil de cargo. |

##### Funciones en `positionProfileService.ts`

```txt
getPositionProfiles()
```

| Función                             | Descripción                                                                                                                             |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `getPositionProfiles(departmentId)` | Consulta los perfiles de cargo activos relacionados con el departamento seleccionado mediante `/position-management/position-profiles`. |

##### Funciones en `positionProfileRevisionService.ts`

```txt
createPositionProfileRevision()
getPositionProfileRevisions()
getCurrentPositionProfileRevision()
getPositionProfileRevisionDetail()
updatePositionProfileRevision()
publishPositionProfileRevision()

createPositionRequirement()
updatePositionRequirement()
deletePositionRequirement()

createPositionCompetency()
updatePositionCompetency()
deletePositionCompetency()
```

| Función | Descripción |
| -------- | ----------- |
| `createPositionProfileRevision()` | Crea una nueva revisión del perfil de cargo en estado `BORRADOR`. |
| `getPositionProfileRevisions()` | Consulta el historial de revisiones asociadas a un perfil de cargo. |
| `getCurrentPositionProfileRevision(positionProfileId)` | Consulta la revisión vigente asociada a un perfil de cargo. Cuando no existe una revisión vigente, retorna la información correspondiente. |
| `getPositionProfileRevisionDetail()` | Consulta el detalle completo de una revisión incluyendo requisitos, competencias y sus descripciones asociadas. |
| `updatePositionProfileRevision()` | Actualiza la información editable de una revisión en estado `BORRADOR`. |
| `publishPositionProfileRevision()` | Publica una revisión y la convierte en la revisión vigente del perfil de cargo. |
| `createPositionRequirement()` | Agrega un requisito asociado a una revisión del perfil de cargo. |
| `updatePositionRequirement()` | Actualiza la información de un requisito asociado a una revisión. |
| `deletePositionRequirement()` | Elimina lógicamente un requisito asociado a una revisión. |
| `createPositionCompetency()` | Agrega una competencia asociada a una revisión del perfil de cargo. |
| `updatePositionCompetency()` | Actualiza la información de una competencia asociada a una revisión. |
| `deletePositionCompetency()` | Elimina lógicamente una competencia asociada a una revisión. |

---

#### Servicios del módulo de notificaciones

```txt
services/notifications/
└── notificationService.ts
```

| Archivo                  | Descripción                                                                                                       | Uso dentro del proyecto                                                                                                                                                 |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `notificationService.ts` | Contiene las funciones HTTP relacionadas con la consulta y gestión de las notificaciones del usuario autenticado. | Se utiliza desde el hook de notificaciones y el componente de campana para cargar notificaciones, consultar el contador de no leídas y actualizar su estado de lectura. |

---

##### Funciones en `notificationService.ts`

```txt
getNotifications()
getUnreadNotificationsCount()
markNotificationAsRead()
markAllNotificationsAsRead()
```

| Función                                  | Descripción                                                             |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `getNotifications(params)`               | Consulta un bloque de las notificaciones del usuario autenticado. `params` lleva el `cursor` y, si se quiere, `unread: true` para traer solo las no leídas. |
| `getUnreadNotificationsCount()`          | Consulta la cantidad de notificaciones que todavía no han sido leídas.  |
| `markNotificationAsRead(notificationId)` | Marca una notificación específica como leída mediante su identificador. |
| `markAllNotificationsAsRead()`           | Marca todas las notificaciones del usuario autenticado como leídas.     |

---

#### Servicios del módulo de PQR

```txt
services/pqrs/
└── pqrService.ts
```

| Archivo         | Descripción                                                                                                              | Uso dentro del proyecto                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `pqrService.ts` | Contiene las funciones HTTP relacionadas con la creación, consulta, asignación, gestión, chat y calificación de las PQR. | Se utiliza desde los hooks y páginas del módulo de PQR para gestionar las solicitudes según el rol del usuario autenticado. |

---

##### Funciones en `pqrService.ts`

```txt
createPqr()
getMyPqrs()
getMyPqrsSummary()
getAgentPqrsSummary()
getAllPqrs()
updatePqrStatus()
updatePqrPriority()
getPqrMessages()
markPqrChatAsRead()
sendPqrMessageWithAttachment()
getAvailablePqrs()
takePqr()
assignPqr()
unassignPqr()
getMyAssignedPqrs()
ratePqr()
```

| Función                                              | Descripción                                                                     |
| ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| `createPqr(data)`                                    | Crea una nueva PQR con su tipo de caso, descripción y archivo adjunto opcional. |
| `getMyPqrs(params)`                                  | Consulta un bloque de las PQR creadas por el usuario autenticado. `params` lleva los filtros y el `cursor`. |
| `getMyPqrsSummary()`                                 | Consulta los totales de las tarjetas de resumen de "Mis PQR".                   |
| `getAgentPqrsSummary()`                              | Consulta los totales de las tarjetas de resumen del agente.                     |
| `getAllPqrs(params)`                                 | Consulta un bloque de todas las PQR registradas en el sistema.                  |
| `updatePqrStatus(id, status)`                        | Actualiza el estado de una PQR mediante su identificador.                       |
| `updatePqrPriority(id, priority)`                    | Actualiza la prioridad de una PQR mediante su identificador.                    |
| `getPqrMessages(pqrId)`                              | Consulta el historial de mensajes de una PQR.                                   |
| `markPqrChatAsRead(pqrId)`                           | Marca como leído el chat de una PQR para el usuario autenticado.                |
| `sendPqrMessageWithAttachment(pqrId, file, content)` | Envía un mensaje con archivo adjunto y contenido de texto opcional.             |
| `getAvailablePqrs(params)`                           | Consulta un bloque de las PQR disponibles para ser tomadas por un agente.       |
| `takePqr(pqrId)`                                     | Permite que el agente autenticado tome una PQR disponible.                      |
| `assignPqr(pqrId, agentId)`                          | Permite asignar o reasignar una PQR a un agente.                                |
| `unassignPqr(pqrId)`                                 | Permite desasignar el agente responsable de una PQR.                            |
| `getMyAssignedPqrs(params)`                          | Consulta un bloque de las PQR asignadas al agente autenticado.                  |
| `ratePqr(pqrId, data)`                               | Registra la calificación de una PQR cerrada.                                    |

---

#### Servicios de Socket.IO

```txt
services/sockets/
└── socketService.ts
```

| Archivo            | Descripción                                                                                        | Uso dentro del proyecto                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `socketService.ts` | Contiene las funciones encargadas de crear y administrar la conexión en tiempo real con Socket.IO. | Se utiliza en el chat de PQR y en el sistema de notificaciones para enviar y recibir eventos sin recargar la aplicación. |

---

##### Funciones en `socketService.ts`

```txt
connectSocket()
getSocket()
joinPqrRoom()
sendPqrMessage()
listenJoinedPqrRoom()
listenNewPqrMessage()
listenPqrUnreadCountUpdated()
listenNewNotification()
listenSocketError()
removePqrSocketListeners()
removeNotificationSocketListeners()
disconnectSocket()
```

| Función                                 | Descripción                                                                                               |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `connectSocket(token)`                  | Crea la conexión con Socket.IO utilizando el token del usuario autenticado y evita conexiones duplicadas. |
| `getSocket()`                           | Retorna la instancia actual del socket o `null` cuando no existe una conexión.                            |
| `joinPqrRoom(pqrId)`                    | Une al usuario autenticado a la sala correspondiente a una PQR.                                           |
| `sendPqrMessage(pqrId, content)`        | Envía un mensaje de texto dentro del chat de una PQR.                                                     |
| `listenJoinedPqrRoom(callback)`         | Escucha la confirmación del backend cuando el usuario ingresa a la sala de una PQR.                       |
| `listenNewPqrMessage(callback)`         | Escucha los nuevos mensajes recibidos en el chat de PQR.                                                  |
| `listenPqrUnreadCountUpdated(callback)` | Escucha las actualizaciones del contador de mensajes no revisados de una PQR.                             |
| `listenNewNotification(callback)`       | Escucha las nuevas notificaciones recibidas en tiempo real.                                               |
| `listenSocketError(callback)`           | Escucha los errores enviados por el backend mediante Socket.IO.                                           |
| `removePqrSocketListeners()`            | Elimina los listeners relacionados con el chat de PQR para evitar eventos duplicados.                     |
| `removeNotificationSocketListeners()`   | Elimina el listener relacionado con las notificaciones en tiempo real.                                    |
| `disconnectSocket()`                    | Desconecta el socket y elimina la instancia cuando el usuario cierra sesión.                              |

---

#### Servicios del módulo de usuarios

```txt
services/users/
├── userPositionAssignmentService.ts
└── userService.ts
```

| Archivo          | Descripción                                                                                                                                                                                              | Uso dentro del proyecto                                                                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `userPositionAssignmentService.ts` | Contiene las funciones HTTP de la asignación de cargos a usuarios: consultar los cargos disponibles, consultar el cargo actual y el historial, asignar o cambiar el cargo y retirarlo. | Se utiliza desde `useUserPositionAssignment.ts`. |
| `userService.ts` | Contiene las funciones HTTP relacionadas con la consulta y administración de usuarios, cambio de roles, restablecimiento administrativo de contraseña, activación, desactivación y cambio de correo, consulta y registro de la firma del usuario autenticado y carga masiva de usuarios mediante archivos Excel. | Se utiliza desde los hooks del módulo de usuarios para consultar información, actualizar roles, restablecer contraseñas, consultar y cargar firmas y registrar usuarios de forma masiva. |

---

##### Funciones en `userService.ts`

```txt
getAllUsers()
getUserOptions()
getAgents()
updateUserRole()
resetUserPassword()
deactivateUser()
activateUser()
updateUserEmail()
getUserSignature()
uploadUserSignature()
uploadUsersBulk()
```

| Función | Descripción |
| ------- | ----------- |
| `getAllUsers(params)` | Consulta una página de la tabla de usuarios. `params` lleva la búsqueda, el rol, el estado, `page` y `pageSize`; los vacíos no se envían. |
| `getUserOptions()` | Consulta la lista corta de todos los usuarios (id, nombre y correo) para las listas desplegables, como el filtro "Usuario" de la auditoría. |
| `getAgents()` | Consulta únicamente los usuarios que tienen el rol `AGENT`. |
| `updateUserRole(userId, role)` | Actualiza el rol de un usuario mediante su identificador. |
| `resetUserPassword(userId, data)` | Restablece la contraseña de un usuario mediante `PATCH /users/:id/password`. Recibe únicamente `newPassword`; la confirmación se valida en el frontend y no se envía al backend. |
| `deactivateUser(userId)` | Desactiva un usuario mediante `PATCH /users/:id/deactivate`. |
| `activateUser(userId)` | Activa nuevamente un usuario desactivado mediante `PATCH /users/:id/activate`. |
| `updateUserEmail(userId, email)` | Cambia el correo de un usuario mediante `PATCH /users/:id/email`. |
| `uploadUserSignature(file)` | Registra o actualiza la firma del usuario autenticado mediante un archivo enviado como `multipart/form-data`. |
| `uploadUsersBulk(file)` | Registra varios usuarios mediante la carga de un archivo Excel enviado como `multipart/form-data`. |

---

##### Funciones en `userPositionAssignmentService.ts`

```txt
getAssignablePositions()
getUserPositionAssignments()
assignUserPosition()
endUserPositionAssignment()
```

| Función | Descripción |
| ------- | ----------- |
| `getAssignablePositions()` | Consulta los cargos activos disponibles para asignar mediante `GET /users/position-assignments/positions`. |
| `getUserPositionAssignments(userId)` | Consulta el cargo actual y el historial de cargos de un usuario mediante `GET /users/:id/position-assignments`. |
| `assignUserPosition(userId, positionId)` | Asigna o cambia el cargo de un usuario mediante `POST /users/:id/position-assignments`. Si el usuario ya tenía un cargo, el backend lo cierra y lo deja en el historial. |
| `endUserPositionAssignment(userId)` | Retira el cargo activo de un usuario mediante `PATCH /users/:id/position-assignments/current/end`. |

---


### `src/styles/`

Esta carpeta contiene estilos reutilizables del proyecto que pueden ser compartidos entre diferentes páginas y componentes.

Su objetivo principal es centralizar configuraciones visuales repetidas, evitar declarar los mismos estilos directamente dentro de las vistas y mantener una apariencia consistente en toda la aplicación.

**Estructura:**

```txt
styles/
├── filterStyles.ts
└── tableStyles.ts
```

| Archivo | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `filterStyles.ts` | Contiene únicamente estilos reutilizables para organizar el contenido interno de los filtros, los campos de fecha y el botón de limpieza. | Se utiliza en los filtros de `AdminPqrs.tsx`, `AgentPqrs.tsx`, `MyPqrs.tsx` y `AdminUsers.tsx`. La búsqueda, el menú y los botones de acción son responsabilidad de `ListToolbar.tsx`. |
| `tableStyles.ts` | Contiene estilos reutilizables para elementos visuales de tablas y listados. | Se utiliza en listados que compartan estilos de numeración o botones de acción. |

---

#### Responsabilidad principal

```txt
Centralizar estilos reutilizables del frontend.
Evitar repetir configuraciones visuales en páginas y componentes.
```

---

#### `filterStyles.ts`

El archivo `filterStyles.ts` contiene únicamente los estilos reutilizables que siguen siendo necesarios dentro del contenido de los filtros.

Actualmente exporta directamente el objeto:

```txt
filterStyles
```

La responsabilidad de búsqueda, apertura y cierre del menú de filtros, ancho del menú, indicador de filtro activo y actualización del listado se encuentra centralizada en `ListToolbar.tsx`.

| Estilo | Descripción | Uso dentro del proyecto |
| ------ | ----------- | ----------------------- |
| `filterMenuContent` | Organiza verticalmente los controles mostrados dentro del menú de filtros mediante `flex`, dirección en columna y separación uniforme. | Se utiliza como contenedor común de `ClearableSelect`, campos de fecha y acciones de limpieza. |
| `filterDateRow` | Distribuye los campos de fecha en una cuadrícula responsiva: una columna en pantallas pequeñas y dos columnas desde tamaños mayores. | Se utiliza en `AdminPqrs.tsx` para organizar los campos `Desde` y `Hasta`. |
| `filterDateInput` | Define la apariencia de los campos de fecha utilizados dentro de los filtros. | Se aplica a los `DateInput` del rango de fechas de `AdminPqrs.tsx`. |
| `clearFilterButton` | Define la apariencia común del botón utilizado para limpiar filtros. | Se utiliza en los menús de filtros de PQR y administración de usuarios. |

---

#### `tableStyles.ts`

El archivo `tableStyles.ts` contiene estilos reutilizables para elementos visuales utilizados dentro de tablas y listados del sistema.

La función `getTableStyles(theme)` recibe el tema activo de Material UI y obtiene los colores desde `theme.palette`. Esto evita declarar colores hexadecimales directamente dentro de las páginas y permite mantener los estilos sincronizados con la identidad visual general de la aplicación.

```txt
getTableStyles(theme)
```

| Estilo | Descripción | Uso dentro del proyecto |
| ------ | ----------- | ----------------------- |
| `rowNumber` | Define el estilo utilizado para mostrar el número consecutivo de una fila. Utiliza `text.secondary` de la paleta y aplica un peso de fuente destacado. | Se utiliza en la columna `#` de las tablas del sistema. |
| `primaryActionButton` | Define el estilo de los botones de acción principales dentro de una tabla. Utiliza `primary.main` y genera fondos suaves mediante `alpha()`, incluyendo el estado `hover`. | Se utiliza en acciones como editar, iniciar, continuar o visualizar un proceso. |
| `neutralActionButton` | Define el estilo de acciones secundarias utilizando valores de `action.hover`, `action.selected` y `text.secondary` de la paleta. | Puede utilizarse en acciones como actualizar listados, cargar archivos u otros controles secundarios. |

---

### `src/theme/`

Esta carpeta contiene la configuración del tema visual de Material UI.

**Ejemplo:**

```txt
theme/
└── theme.ts
```

Aquí se definen colores, tipografías, fondos y estilos base del sistema.

**Responsabilidad principal:**

```txt
Centralizar la identidad visual del proyecto.
```

---

### `src/template/`

Esta carpeta contiene archivos encargados de generar plantillas descargables desde el frontend.

A diferencia de `utils/`, esta carpeta no se usa para guardar funciones auxiliares pequeñas, sino archivos que construyen documentos completos, como plantillas de Excel, formatos de carga masiva o archivos base que el usuario puede descargar y diligenciar.

**Estructura:**

```txt
template/
└── users/
    └── downloadBulkUsersTemplate.ts
```

---

#### `downloadBulkUsersTemplate.ts`

Este archivo contiene la función encargada de generar y descargar la plantilla de Excel para la carga masiva.

```txt
downloadBulkUsersTemplate()
```

| Función                       | Descripción                                                                                                                                                                                       | Uso dentro del proyecto                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `downloadBulkUsersTemplate()` | Genera un archivo Excel con las columnas necesarias para registrar usuarios de forma masiva. También aplica estilos, comentarios de ayuda, validación de roles y descarga automática del archivo. | Se utiliza en el módulo de administración de usuarios para que el administrador pueda descargar una plantilla base y registrar varios usuarios desde un archivo Excel. |

---

### `src/utils/`

Esta carpeta contiene funciones auxiliares reutilizables del proyecto.

Los archivos ubicados en `utils/` no representan componentes visuales, páginas, hooks ni servicios. Su función principal es centralizar lógica pequeña y reutilizable que puede utilizarse en diferentes partes del frontend.

---

#### Estructura

```txt
utils/
│
├── audit/
│   └── auditLogUtils.ts
│
├── common/
│   ├── avatarUtils.ts
│   ├── dateUtils.ts
│   ├── excelUtils.ts
│   ├── fileUrl.ts
│   ├── fileUtils.ts
│   ├── formatText.ts
│   ├── getErrorMessage.ts
│   └── numberUtils.ts
│
├── humanTalent/
│   ├── personnelCandidateValidationUtils.ts
│   └── personnelRequisitionUtils.ts
│
├── positionManagement/
│   └── revisionStatus.ts
│
├── pqrs/
│   └── pqrUtils.ts
│
└── users/
    ├── userRoleUtils.tsx
    └── userStatusUtils.ts
```

---

#### Responsabilidad principal de `utils/`

```txt
Centralizar funciones auxiliares reutilizables y evitar repetir lógica dentro de componentes, páginas, hooks o servicios.
```

**Las utilidades deben realizar tareas específicas como:**

```txt
Formatear fechas, números, textos y valores monetarios.
Construir direcciones de archivos.
Interpretar errores del backend.
Transformar estados en colores o etiquetas.
Organizar información para mostrarla en componentes.
```

---

#### Utilidades comunes

```txt
utils/common/
├── avatarUtils.ts
├── dateUtils.ts
├── excelUtils.ts
├── fileUrl.ts
├── fileUtils.ts
├── formatText.ts
├── getErrorMessage.ts
└── numberUtils.ts
```

Los archivos ubicados en `utils/common/` contienen funciones generales que pueden utilizarse en diferentes módulos del sistema.

| Archivo              | Descripción                                                                                                                | Uso dentro del proyecto                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `avatarUtils.ts`     | Contiene funciones auxiliares relacionadas con la representación visual de nombres de usuarios.                            | Se utiliza en avatares y componentes donde se necesitan mostrar las iniciales de una persona.                                |
| `dateUtils.ts`       | Contiene funciones auxiliares relacionadas con la transformación y presentación de fechas.                                 | Se utiliza para mostrar fechas de registros, mensajes, requisiciones, aprobaciones, notificaciones y otros datos temporales. |
| `excelUtils.ts`      | Contiene funciones auxiliares relacionadas con la transformación de valores utilizados al generar archivos de Excel.       | Se utiliza para adaptar colores de la interfaz al formato requerido por ExcelJS.                                             |
| `fileUrl.ts`         | Contiene funciones auxiliares para construir direcciones completas de archivos e imágenes almacenados en el backend.       | Se utiliza para mostrar firmas, archivos adjuntos, imágenes y otros recursos cuya ruta es enviada de forma relativa.         |
| `fileUtils.ts`       | Contiene funciones auxiliares relacionadas con la presentación y descarga de archivos.                                      | Se utiliza para mostrar tamaños de archivos de forma legible y descargar archivos o imágenes conservando su nombre original. |
| `formatText.ts`      | Contiene funciones auxiliares para transformar textos técnicos y obtener etiquetas legibles.                               | Se utiliza en formularios, detalles, listas y componentes que necesitan presentar valores de forma clara.                    |
| `getErrorMessage.ts` | Contiene una función auxiliar encargada de obtener mensajes claros a partir de errores producidos durante peticiones HTTP. | Se utiliza en hooks, páginas y componentes para mostrar mensajes comprensibles cuando ocurre un error.                       |
| `numberUtils.ts`     | Contiene funciones auxiliares relacionadas con la limpieza, presentación y formato de valores numéricos y monetarios.      | Se utiliza en formularios, detalles y componentes donde se manejan salarios, montos, cuotas, abonos y saldos.                |

---

##### Funciones en `avatarUtils.ts`

```txt
getInitials()
```

| Función             | Descripción                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `getInitials(name)` | Obtiene las iniciales de las primeras dos palabras de un nombre. Cuando no recibe un nombre válido, retorna `?`. |

---

##### Funciones en `dateUtils.ts`

```txt
formatDate()
formatDateTime()
isDateInRange()
```

| Función             | Descripción                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `formatDate(value)` | Convierte una fecha en un formato numérico legible según la configuración regional de Colombia. Cuando no recibe una fecha válida, retorna `____/____/____`. |
| `formatDateTime(value)` | Convierte una fecha en fecha y hora legibles según la configuración regional de Colombia, por ejemplo `06/11/2026, 2:30 p. m.` Cuando no recibe una fecha, retorna una cadena vacía. Se utiliza en la columna "Fecha y hora" de `AuditLogs.tsx` y puede reutilizarse donde se necesite mostrar la hora. |
| `isDateInRange(value, startDate, endDate)` | Valida si una fecha se encuentra dentro de un rango. `startDate` y `endDate` se reciben en formato `YYYY-MM-DD`, como los entrega `DateInput.tsx`. Cuando un límite está vacío no se aplica, y cuando ambos están vacíos retorna `true`. Se utiliza en el filtro por fechas de `PersonnelRequisitions.tsx` y puede reutilizarse en cualquier listado con filtro de rango de fechas. |

---

##### Funciones en `excelUtils.ts`

```txt
toExcelColor()
```

| Función               | Descripción                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------- |
| `toExcelColor(color)` | Convierte un color hexadecimal, como `#1565c0`, al formato ARGB utilizado por ExcelJS, como `FF1565C0`. |

---

##### Funciones en `fileUrl.ts`

```txt
buildFileUrl()
```

| Función                 | Descripción                                                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `buildFileUrl(fileUrl)` | Convierte una ruta relativa del backend en una URL completa. Cuando recibe una URL que comienza con `http`, la retorna sin modificaciones; cuando no recibe una ruta válida, retorna una cadena vacía. |

---

##### Funciones en `fileUtils.ts`

```txt
formatFileSize()
downloadFile()
```

| Función                            | Descripción                                                                                                                                                |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `formatFileSize(size)`             | Convierte el tamaño de un archivo expresado en bytes a kilobytes o megabytes para mostrarlo de manera legible.                                             |
| `downloadFile(fileUrl, fileName)`  | Descarga un archivo desde su URL y conserva el nombre original. Se utiliza, entre otros casos, para descargar imágenes adjuntas desde el chat de una PQR. |

---

##### Funciones en `formatText.ts`

```txt
capitalizeText()
getOptionLabel()
normalizeText()
```

| Función                          | Descripción                                                                                                                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `capitalizeText(text)`           | Convierte un texto a minúsculas y deja únicamente la primera letra en mayúscula. Cuando recibe una cadena vacía, retorna una cadena vacía.                                      |
| `getOptionLabel(value, options)` | Busca en una lista de opciones la etiqueta correspondiente a un valor. Cuando no encuentra una coincidencia, retorna el mismo valor; cuando no recibe un valor, retorna `null`. |

| `normalizeText(text)`            | Prepara un texto para búsquedas: lo convierte a minúsculas, elimina las tildes y quita los espacios del inicio y del final. Por ejemplo, `"  Tecnología "` se convierte en `"tecnologia"`. Cuando no recibe un texto o recibe `null`, retorna una cadena vacía. Se utiliza en el buscador de `PersonnelRequisitions.tsx` y puede reutilizarse en cualquier buscador para comparar textos sin distinguir mayúsculas ni tildes. |



---

##### Funciones en `getErrorMessage.ts`

```txt
getErrorMessage()
```

| Función                                  | Descripción                                                                                                                                        |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getErrorMessage(error, defaultMessage)` | Analiza un error y retorna un mensaje apropiado. Diferencia errores de conexión, errores internos del servidor y mensajes enviados por el backend. |

---

##### Funciones en `numberUtils.ts`

```txt
cleanNumberInput()
formatNumberInput()
formatMoney()
```

| Función                    | Descripción                                                                                                                                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cleanNumberInput(value)`  | Elimina letras, espacios, símbolos y cualquier otro carácter que no sea numérico.                                                                                                                       |
| `formatNumberInput(value)` | Formatea un valor numérico utilizando separadores de miles según la configuración regional de Colombia.                                                                                                 |
| `formatMoney(value)`       | Convierte un valor numérico a formato de moneda colombiana en pesos. Cuando el valor está vacío retorna una cadena vacía y, cuando no puede convertirse a número, retorna el valor original como texto. |

---

#### Utilidades del módulo de Talento Humano

```txt
utils/humanTalent/
├── personnelCandidateValidationUtils.ts
└── personnelRequisitionUtils.ts
```

Los archivos ubicados en `utils/humanTalent/` contienen funciones específicas relacionadas con la presentación de las requisiciones de personal y del proceso de validación de cargo y postulante.

| Archivo                        | Descripción                                                                                                                      | Uso dentro del proyecto                                                                                                                        |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `personnelCandidateValidationUtils.ts` | Contiene funciones auxiliares para presentar el estado del proceso de validación de cargo y postulante. | Se utiliza en `PersonnelCandidateValidations.tsx` para mostrar la etiqueta y el color de cada estado en el listado. |
| `personnelRequisitionUtils.ts` | Contiene funciones auxiliares específicas para organizar, transformar y presentar la información de una requisición de personal. | Se utiliza en páginas de detalle, formatos imprimibles y componentes relacionados con aprobaciones, valores monetarios, estados y comentarios. |

---

##### Funciones en `personnelCandidateValidationUtils.ts`

```txt
getValidationStatusLabel()
getValidationStatusColor()
```

| Función | Descripción |
| ------- | ----------- |
| `getValidationStatusLabel(status)` | Convierte el estado calculado de la validación en una etiqueta legible, como `Sin iniciar`, `Evaluación técnica` o `Evaluación de competencias`. Cuando no encuentra una coincidencia, retorna el valor recibido. |
| `getValidationStatusColor(status)` | Retorna el color de Material UI correspondiente al estado de la validación para mostrarlo en `CustomChip`. Las fases completadas se muestran en verde, los registros en curso en amarillo y las etapas intermedias en azul. |

---

##### Funciones en `personnelRequisitionUtils.ts`

```txt
hasValue()
formatOptionalMoney()
getRequisitionStatusColor()
getRequisitionApprovalSlots()
getHiringApprovalSlots()
getRequisitionStatusComment()
formatCandidateIdentification()
CANDIDATE_WITHOUT_IDENTIFICATION_LABEL
```

| Función                                    | Descripción                                                                                                                        |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `hasValue(value)`                          | Verifica si un valor contiene información y no corresponde a `null`, `undefined` o una cadena vacía.                               |
| `formatOptionalMoney(value)`               | Convierte un valor existente a formato de moneda mediante `formatMoney()`. Cuando no recibe información, retorna una cadena vacía. |
| `getRequisitionStatusColor(status)`        | Retorna el color visual correspondiente al estado general de una requisición de personal.                                          |
| `getRequisitionApprovalSlots(approvals)`   | Ordena las aprobaciones iniciales y las distribuye entre jefe de área, jefe de departamento y gerente general.                     |
| `getHiringApprovalSlots(approvals)`        | Distribuye las aprobaciones de la confirmación de contratación entre el analista y el jefe de Talento Humano.                      |
| `getRequisitionStatusComment(requisition)` | Obtiene el comentario más reciente relacionado con el rechazo o cancelación de una requisición y define cómo debe mostrarse.       |
| `formatCandidateIdentification(identificationTypeLabel, identificationNumber)` | Une el tipo y el número de identificación de un candidato para mostrarlos (por ejemplo, `CC 1045678901`). Si no hay número, retorna `CANDIDATE_WITHOUT_IDENTIFICATION_LABEL`; si hay número pero no tipo, muestra solo el número. Reutiliza `hasValue()`. Se usa en la tarjeta del candidato, la confirmación de preselección, el historial de cargues y la validación de candidatos. |
| `CANDIDATE_WITHOUT_IDENTIFICATION_LABEL` | Constante con el texto `Sin identificación`, mostrado cuando un candidato se registró sin identificación. Se usa directamente donde el tipo y el número se muestran por separado, como en `InfoItem`. |

---

#### Utilidades del módulo de Gestión de Cargos

```txt
utils/positionManagement/
└── revisionStatus.ts
```

Los archivos ubicados en `utils/positionManagement/` contienen funciones y configuraciones auxiliares relacionadas con la presentación y manejo de información del módulo de gestión de cargos.

| Archivo | Descripción | Uso dentro del proyecto |
| -------- | ----------- | ----------------------- |
| `revisionStatus.ts` | Contiene la configuración visual asociada a los estados de las revisiones de perfiles de cargo, incluyendo etiquetas y colores utilizados para representar cada estado dentro de la interfaz. | Se utiliza en componentes relacionados con revisiones, requisitos y competencias para mostrar de manera consistente el estado actual de una revisión. |

---

##### Configuración en `revisionStatus.ts`

```txt
revisionStatusConfig
```

| Configuración | Descripción |
| ------------- | ----------- |
| `revisionStatusConfig` | Define la relación entre el estado técnico de una revisión y su representación visual en la interfaz, incluyendo la etiqueta mostrada al usuario y el color asociado en los componentes visuales. |

---

#### Utilidades del módulo de PQR

```txt
utils/pqrs/
└── pqrUtils.ts
```

Los archivos ubicados en `utils/pqrs/` contienen funciones específicas relacionadas con la presentación de la información del módulo de PQR.

| Archivo       | Descripción                                                                                                             | Uso dentro del proyecto                                                                        |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `pqrUtils.ts` | Contiene funciones auxiliares relacionadas con la presentación visual de los estados y tipos de caso del módulo de PQR. | Se utiliza en listas, tarjetas, detalles y componentes para mostrar colores y textos legibles. |

---

##### Funciones en `pqrUtils.ts`

```txt
getStatusColor()
getCaseTypeLabel()
```

| Función                      | Descripción                                                                                                                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `getStatusColor(status)`     | Retorna el color de Material UI correspondiente al estado de una PQR para mostrarlo en componentes como `Chip`.                         |
| `getCaseTypeLabel(caseType)` | Convierte el valor técnico del tipo de caso en una etiqueta más clara. Cuando no encuentra una coincidencia, retorna el valor recibido. |

---

#### Utilidades del módulo de usuarios

```txt
utils/users/
├── userRoleUtils.tsx
└── userStatusUtils.ts
```

Los archivos ubicados en `utils/users/` contienen funciones específicas relacionadas con la presentación de los roles y el estado de los usuarios.

| Archivo             | Descripción                                                                                                | Uso dentro del proyecto                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `userRoleUtils.tsx` | Contiene funciones auxiliares relacionadas con la representación visual y textual de los roles de usuario. | Se utiliza en listas, tablas, tarjetas y componentes donde se necesita mostrar el color, ícono o nombre legible de un rol. |
| `userStatusUtils.ts` | Contiene funciones auxiliares relacionadas con la representación visual y textual del estado del usuario (activo o desactivado). | Se utiliza en `AdminUsers.tsx` para mostrar el chip de la columna "Estado" y las opciones del filtro por estado. | 

---

##### Funciones en `userRoleUtils.tsx`

```txt
getUserRoleColor()
getUserRoleIcon()
getUserRoleLabel()
```

| Función                  | Descripción                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `getUserRoleColor(role)` | Retorna el color de Material UI correspondiente al rol del usuario para mostrarlo en componentes como `Chip`. |
| `getUserRoleIcon(role)`  | Retorna el ícono correspondiente al rol del usuario.                                                          |
| `getUserRoleLabel(role)` | Convierte el valor técnico del rol en una etiqueta legible como `Administrador`, `Agente` o `Usuario`.        |

---

##### Funciones en `userStatusUtils.ts`

```txt
getUserStatusColor()
getUserStatusLabel()
```

| Función | Descripción |
| ------- | ----------- |
| `getUserStatusColor(isActive)` | Retorna el color de Material UI correspondiente al estado del usuario: `success` si está activo y `default` si está desactivado. |
| `getUserStatusLabel(isActive)` | Convierte el estado del usuario en una etiqueta legible: `Activo` o `Desactivado`. |

---

#### Utilidades del módulo de auditoría

```txt
utils/audit/
└── auditLogUtils.ts
```

| Archivo | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `auditLogUtils.ts` | Contiene las funciones que convierten los códigos de módulos y acciones de la auditoría en textos legibles, y las opciones del filtro de acciones. | Se utiliza en `AuditLogs.tsx`. |

---

##### Funciones en `auditLogUtils.ts`

```txt
getAuditModuleLabel()
getAuditActionLabel()
getAuditActionOptions()
isFailedAuditAction()
```

| Función | Descripción |
| ------ | ----------- |
| `getAuditModuleLabel(module)` | Convierte el código del módulo en un nombre legible. |
| `getAuditActionLabel(action)` | Convierte el código de la acción en un nombre legible. Si la acción no está registrada, muestra el código. |
| `getAuditActionOptions(moduleTab)` | Retorna las opciones del filtro "Acción" según la pestaña. En "Todos" retorna todas, agrupadas por módulo. |
| `isFailedAuditAction(action)` | Indica si la acción es un intento fallido de inicio de sesión, para resaltarla en rojo. |

---

#### Regla de organización de utilidades

```txt
Las funciones reutilizables por varios módulos deben ubicarse en utils/common.
Las funciones exclusivas de un módulo deben ubicarse en utils/nombreModulo.
Los archivos de utils no deben realizar peticiones HTTP.
Los archivos de utils no deben manejar estados de React.
Cada función debe cumplir una responsabilidad específica y reutilizable.
```

Esta organización permite mantener separadas las transformaciones generales de las funciones específicas de cada módulo y facilita encontrar rápidamente la utilidad necesaria.

---

### `src/validations/`

Esta carpeta contiene los esquemas de validación del proyecto, normalmente creados con Yup.

Las validaciones permiten controlar que los datos ingresados en los formularios cumplan con las reglas necesarias antes de ser enviados al backend. De esta manera, se evitan envíos incompletos, datos inválidos o errores que pueden prevenirse desde el frontend.

También se utilizan para validar valores de filtros en los listados, mostrando el error en el campo correspondiente sin necesidad de enviar un formulario.

---

#### Estructura

```txt
validations/
│
├── auth/
│   └── authValidation.ts
│
├── common/
│   └── rangeValidation.ts
│
├── humanTalent/
│   ├── candidateSubmission/
│   │   └── personnelRequisitionCandidateValidation.ts
│   │
│   ├── candidateValidation/
│   │   └── personnelCandidateValidation.ts
│   │
│   └── requisitions/
│       └── personnelRequisitionValidation.ts
│
├── positionManagement/
│   └── positionProfileRevisionValidation.ts
│
├── pqrs/
│   └── pqrValidation.ts
│
└── users/
    └── userValidation.ts
```

---

#### Validaciones comunes

```txt
validations/common/
└── rangeValidation.ts
```

##### `rangeValidation.ts`

```txt
numberRangeSchema()
```

| Esquema | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `numberRangeSchema` | Valida un rango numérico con los campos `min` y `max`. cuando alguno de los dos está vacío no aplica la validación. Cuando el rango es inválido, el error queda en el campo `max` con el mensaje "Debe ser mayor o igual al valor mínimo." | Se utiliza en `PersonnelRequisitions.tsx` para validar el rango de salario del filtro. Puede reutilizarse en cualquier filtro o formulario con rango numérico, como montos, cuotas o salarios. |

---

#### Validaciones del módulo de autenticación

```txt
validations/auth/
└── authValidation.ts
```

##### `authValidation.ts`

Este archivo contiene las reglas de validación relacionadas con los formularios de autenticación del sistema.

Se utiliza para validar los datos ingresados por el usuario en los formularios de autenticación.

```txt
loginSchema()
registerSchema()
changePasswordSchema()
```

| Esquema | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `loginSchema()` | Valida los datos necesarios para iniciar sesión, como correo y contraseña. | Se utiliza en `useLogin.ts`. |
| `registerSchema()` | Valida nombre, correo y contraseña durante el registro. | Se utiliza en `useRegister.ts`. |
| `changePasswordSchema()` | Valida la contraseña actual, la nueva contraseña y su confirmación antes de solicitar el cambio. | Se utiliza en `useChangePassword.ts`. |

Este archivo mantiene centralizadas las reglas de los formularios de autenticación.

---

#### Validaciones del módulo de Talento Humano

Las validaciones se separan en `candidateSubmission/`, `candidateValidation/` y `requisitions/` según el proceso al que pertenecen.


```txt
validations/humanTalent/
├── candidateSubmission/
│   └── personnelRequisitionCandidateValidation.ts
│
├── candidateValidation/
│   └── personnelCandidateValidation.ts
│
└── requisitions/
    └── personnelRequisitionValidation.ts
```


##### `personnelCandidateValidation.ts`

Este archivo contiene los esquemas Yup utilizados en las cinco fases actualmente implementadas de la validación de cargo y postulante.

```txt
candidateApplicationConceptSchema
candidatePositionValidationSchema
candidateValidationSchema
candidateTechnicalEvaluationSchema
candidateTechnicalEvaluationApprovalSchema
candidatePsychotechnicalTestSchema
candidateCompetencyValidationSchema
candidateCompetencyEvaluationSchema
```

| Esquema | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `candidateApplicationConceptSchema` | Valida que el usuario seleccione un concepto de aplicación permitido antes de crear la validación. | Se utiliza al guardar la Fase 1. |
| `candidatePositionValidationSchema` | Valida el tipo de cargo y exige el código de control de cambios cuando se selecciona `NUEVO_CARGO`. | Se utiliza al guardar la Fase 2. |
| `candidateValidationSchema` | Valida el resultado final y cada descripción de requisito. Cuando `complies` es `true`, exige evidencia; cuando es `false`, exige cierre de brecha. | Se utiliza al completar la Fase 3. |
| `candidateTechnicalEvaluationSchema` | Valida las calificaciones de entrevista y examen y el estado de la evidencia seleccionada para la Fase 4. Permite registrar una o ambas calificaciones y controla que los valores se encuentren dentro del rango permitido antes de construir el `FormData` para el envío. | Se utiliza cuando el Analista de Talento Humano guarda las calificaciones y la evidencia del examen de la Fase 4. |
| `candidateTechnicalEvaluationApprovalSchema` | Valida que se indique si el postulante es apto o no apto antes de confirmar la Evaluación Técnica. | Se utiliza cuando el responsable actual de la requisición confirma la Fase 4. |
| `candidatePsychotechnicalTestSchema` | Valida cada prueba psicotécnica: la prueba aplicada, los aspectos evaluados y la descripción de resultados son obligatorios, con límites de 150, 1000 y 5000 caracteres respectivamente. | Se utiliza dentro de `candidateCompetencyEvaluationSchema`. |
| `candidateCompetencyValidationSchema` | Valida que cada competencia tenga un resultado permitido: `Detectada` o `Por desarrollar`. | Se utiliza dentro de `candidateCompetencyEvaluationSchema`. |
| `candidateCompetencyEvaluationSchema` | Valida la Fase 5 completa: exige mínimo una prueba, impide pruebas repetidas sin distinguir mayúsculas y minúsculas (marcando el error en el campo específico), exige el resultado de todas las competencias de la revisión, exige el concepto general y el resultado de aptitud, y exige por lo menos un PDF de soporte, validando que todos sean PDF y no superen los 5 MB cada uno. | Se utiliza en `useCompetencyEvaluation.ts` al guardar la Fase 5. |

---

##### `personnelRequisitionValidation.ts`

Este archivo contiene las reglas de validación relacionadas con el formulario de creación de requisición de personal.

```txt
createPersonnelRequisitionSchema()
```

| Esquema                              | Descripción                                                                                                                                                                                                                                                                                                                                       | Uso dentro del proyecto                           |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `createPersonnelRequisitionSchema()` | Valida los datos necesarios para crear una requisición de personal, como área, cargo, revisión vigente, motivo, ciudad, tipo de contratación y salario propuesto. La revisión es obligatoria y se obtiene automáticamente del cargo seleccionado. También valida campos condicionales como motivo `OTROS`, contrato fijo, temporal o practicante. | Se utiliza en `useCreatePersonnelRequisition.ts`. |

---

##### `personnelRequisitionCandidateValidation.ts`

Este archivo contiene las reglas de validación utilizadas para registrar y actualizar candidatos, así como para validar los motivos relacionados con el cierre tardío y la reapertura del cargue.

```txt
candidateIdentificationTypeIdSchema
candidateIdentificationNumberSchema
createPersonnelRequisitionCandidateSchema()
updatePersonnelRequisitionCandidateSchema()
closePersonnelRequisitionCandidatesSchema()
reopenPersonnelRequisitionCandidatesSchema()
```

| Esquema | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `candidateIdentificationTypeIdSchema` | Esquema interno que valida el tipo de identificación del candidato. Es opcional, pero se vuelve obligatorio cuando se indica el número de identificación, con el mensaje "Campo obligatorio si indicas el número.". | Se utiliza dentro de `createPersonnelRequisitionCandidateSchema()` y `updatePersonnelRequisitionCandidateSchema()`, para que la regla se mantenga en un solo lugar. |
| `candidateIdentificationNumberSchema` | Esquema interno que valida el número de identificación del candidato. Es opcional, pero se vuelve obligatorio cuando se indica el tipo, con el mensaje "Campo obligatorio si indicas el tipo.". Cuando tiene valor, solo admite dígitos y máximo 50 caracteres; usa `excludeEmptyString: true` para que la regla de solo dígitos no se aplique cuando el campo está vacío. | Se utiliza dentro de `createPersonnelRequisitionCandidateSchema()` y `updatePersonnelRequisitionCandidateSchema()`, para que la regla se mantenga en un solo lugar. |
| `createPersonnelRequisitionCandidateSchema()` | Valida que la identificación sea opcional pero en pareja: si se indica el tipo, el número es obligatorio y viceversa. Cuando hay número, debe contener solo dígitos y no superar 50 caracteres. También valida que el nombre sea obligatorio, contenga solo letras y tenga entre 3 y 150 caracteres, que la observación no supere 500 caracteres y que la hoja de vida sea obligatoria, corresponda a PDF, DOC o DOCX y no supere 5 MB. | Se utiliza al registrar un candidato desde `usePersonnelRequisitionCandidates.ts`. |
| `updatePersonnelRequisitionCandidateSchema()` | Aplica las mismas reglas para identificación, nombre y observación. La hoja de vida es opcional para permitir conservar el documento actual cuando solo se modifican los demás datos. | Se utiliza al actualizar un candidato desde `usePersonnelRequisitionCandidates.ts`. |
| `closePersonnelRequisitionCandidatesSchema()` | Valida `lateReason` cuando se envía: debe tener mínimo 3 y máximo 500 caracteres. El campo no se hace obligatorio de forma general, porque solo debe exigirse cuando el hook detecta que el primer cierre está fuera de `candidateSubmissionDeadlineAt`. | Se utiliza al cerrar el cargue de candidatos. |
| `reopenPersonnelRequisitionCandidatesSchema()` | Valida que `reason` sea obligatorio en toda reapertura y tenga entre 3 y 500 caracteres. | Se utiliza antes de reabrir el cargue. |

---


#### Validaciones del módulo de Gestión de Cargos

```txt
validations/positionManagement/
└── positionProfileRevisionValidation.ts
```

##### `positionProfileRevisionValidation.ts`

Este archivo contiene los esquemas de validación utilizados para crear o actualizar revisiones y descripciones de requisitos.

```txt
createPositionProfileRevisionSchema()
updatePositionProfileRevisionSchema()
createPositionRequirementDescriptionSchema()
updatePositionRequirementDescriptionSchema()
```

| Esquema                                        | Descripción                                                                                 | Uso dentro del proyecto                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `createPositionProfileRevisionSchema()`        | Valida la observación opcional al crear una revisión y limita su longitud a 500 caracteres. | Se utiliza en `usePositionProfileRevisions.ts`. |
| `updatePositionProfileRevisionSchema()`        | Valida la observación enviada al actualizar una revisión en estado `BORRADOR`.              | Se utiliza en `usePositionProfileRevisions.ts`. |
| `createPositionRequirementDescriptionSchema()` | Valida que la descripción sea obligatoria y no supere 500 caracteres.                       | Se utiliza al agregar una descripción.          |
| `updatePositionRequirementDescriptionSchema()` | Aplica las reglas necesarias para actualizar una descripción existente.                     | Se utiliza al editar una descripción.           |

---

#### Validaciones del módulo de PQR

```txt
validations/pqrs/
└── pqrValidation.ts
```

##### `pqrValidation.ts`

Este archivo contiene las reglas de validación relacionadas con el módulo de PQR.

Se utiliza principalmente para validar los datos del formulario de creación de una solicitud, antes de enviarla al backend.

```txt
createPqrSchema()
```

| Esquema             | Descripción                                                                            | Uso dentro del proyecto                             |
| ------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `createPqrSchema()` | Valida los datos necesarios para crear una nueva PQR, como tipo de caso y descripción. | Se utiliza en hooks y páginas relacionadas con PQR. |

Este archivo permite validar que la información ingresada por el usuario sea correcta antes de crear una solicitud PQR.

---

#### Validaciones del módulo de usuarios

```txt
validations/users/
└── userValidation.ts
```

##### `userValidation.ts`

Este archivo contiene las reglas Yup específicas de la administración de usuarios que no pertenecen al proceso de autenticación del usuario actual.

```txt
resetUserPasswordSchema()
updateUserEmailSchema()
```

| Esquema | Descripción | Uso dentro del proyecto |
| ------- | ----------- | ----------------------- |
| `resetUserPasswordSchema()` | Valida que la nueva contraseña sea obligatoria, tenga mínimo 6 caracteres y que la confirmación coincida con `newPassword`. No solicita la contraseña actual porque el flujo corresponde a un restablecimiento realizado por un administrador. | Se utiliza en `useChangeUserPassword.ts`. |
| `updateUserEmailSchema()` | Valida que el nuevo correo sea obligatorio y tenga un formato válido. | Se utiliza en `useUserAccountActions.ts`. |

---

## 4. Archivos principales

### `App.tsx`

Es el componente principal de la aplicación.

Normalmente aquí se cargan las rutas principales del sistema.

**Responsabilidad principal:**

```txt
Servir como componente base de la aplicación.
```

---

### `main.tsx`

Es el punto de entrada del proyecto React.

Aquí se renderiza la aplicación y se configuran elementos globales como:

```txt
BrowserRouter
ThemeProvider
AuthProvider
CssBaseline
```

**Responsabilidad principal:**

```txt
Inicializar la aplicación.
```

---

## 5. Conclusión

Esta estructura permite que el proyecto crezca de forma organizada, clara y profesional.
Al separar páginas, componentes, servicios, hooks, datos, validaciones y utilidades, el código se vuelve más fácil de mantener, reutilizar y escalar.

Además, el enfoque de componentes reutilizables permite que elementos como tablas, encabezados, botones, mensajes y estados vacíos puedan usarse en diferentes módulos sin repetir código. La centralización de íconos en `appIcons.ts` permite mantener una representación visual consistente y facilita futuros cambios desde un único punto.