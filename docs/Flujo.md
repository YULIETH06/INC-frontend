### Flujo de notificaciones en frontend

```txt
1. El usuario inicia sesión.
2. AuthContext guarda el token y consulta el perfil.
3. Cuando existen token y usuario, AuthContext conecta Socket.IO.
4. NotificationBell usa useNotifications.
5. useNotifications carga por HTTP el primer bloque de notificaciones (20) con usePaginatedList y el contador de no leídas.
6. Al bajar hasta el final de la lista del menú, useInfiniteScroll pide el siguiente bloque. Como el menú tiene su propia barra de desplazamiento, se le indica que vigile esa lista (root) y no el desplazamiento de la página.
7. Al cambiar a la pestaña "No leídas", la lista vuelve a cargar desde el primer bloque pidiendo solo las no leídas al backend.
8. La pestaña "Todos" muestra el total de notificaciones y "No leídas" muestra el contador de no leídas.
9. useNotifications escucha el evento new_notification por Socket.IO.
10. Cuando llega una nueva notificación, se agrega al inicio del listado y aumentan los contadores.
11. El usuario puede marcar una o todas las notificaciones como leídas. En la pestaña "No leídas", la notificación leída sale de la lista.
```

---

### Flujo del chat de PQR en frontend

```txt
1. El usuario abre el chat de una PQR.
2. usePqrChat carga el historial de mensajes por HTTP.
3. usePqrChat usa socketService para unir al usuario a la sala de la PQR.
4. El usuario envía un mensaje mediante sendPqrMessage.
5. El backend guarda el mensaje y emite new_pqr_message.
6. usePqrChat escucha el nuevo mensaje y lo agrega al historial del chat.
```

---

### Flujo de archivos adjuntos en el chat de PQR

```txt
1. El usuario selecciona una imagen o documento desde el chat.
2. PqrChatView envía el archivo al hook usePqrChat.
3. usePqrChat llama a sendPqrMessageWithAttachment().
4. pqrService envía el archivo al backend mediante FormData.
5. El backend guarda el archivo y crea el mensaje asociado.
6. El backend emite el evento new_pqr_message.
7. El frontend recibe el nuevo mensaje por Socket.IO.
8. PqrChatView muestra el mensaje con la imagen o documento adjunto.
```

---

### Flujo de requisiciones de personal en frontend

```txt
1. El usuario con rol JEFE_AREA ingresa al módulo de Talento Humano.
2. El usuario abre la página para crear una requisición de personal.
3. useCreatePersonnelRequisition carga áreas, cargos y ciudades por HTTP.
4. El usuario completa el formulario de requisición.
5. El hook valida los campos obligatorios según el tipo de contrato seleccionado.
6. El frontend envía la requisición al backend mediante createPersonnelRequisition().
7. El backend guarda la requisición y registra automáticamente la aprobación del JEFE_AREA.
8. El backend notifica al siguiente responsable del flujo.
9. El frontend muestra un mensaje de confirmación al usuario.
```

---

### Flujo de aprobación de requisiciones en frontend

```txt
1. El usuario ingresa a la página de requisiciones de personal.
2. usePersonnelRequisitions carga las requisiciones disponibles por HTTP.
3. El backend devuelve solo las requisiciones que corresponden al rol del usuario.
4. PersonnelRequisitions muestra el listado usando PersonnelRequisitionListItem.
5. Si el usuario tiene permiso para decidir, se muestran los botones Aprobar y Rechazar.
6. El usuario selecciona una acción.
7. ConfirmActionDialog muestra el modal de confirmación.
8. Si la acción es rechazo, el usuario debe ingresar un comentario.
9. usePersonnelRequisitions envía la decisión al backend mediante decidePersonnelRequisition().
10. El backend registra la decisión y notifica al siguiente responsable del flujo.
11. El frontend recarga el listado y muestra el mensaje correspondiente.
```

---

### Flujo de confirmación de contratación en frontend

```txt
1. El Analista de Talento Humano ingresa al listado de requisiciones.
2. usePersonnelRequisitions carga las requisiciones pendientes de confirmación.
3. Cuando una requisición está en estado PENDIENTE_CONFIRMACION_TALENTO_HUMANO, se muestra el botón Confirmar contratación.
4. El usuario abre el modal PersonnelHiringConfirmationDialog.
5. El modal muestra los datos base de la requisición y permite confirmar el tipo de contrato y salario aprobado.
6. El hook compara los datos del formulario con los solicitados en la requisición (tipo de contrato, tipo de contrato directo, duración, tipo de practicante y salario).
7. Si algún dato cambió, el modal muestra un aviso y el campo para adjuntar el PDF que soporta los cambios. El botón Guardar se habilita solo cuando se adjunta el PDF.
8. El hook valida que los campos requeridos estén completos.
9. usePersonnelRequisitions envía la confirmación al backend como form-data mediante createPersonnelHiringConfirmation(). El PDF se envía solo si hay cambios.
10. El backend guarda la confirmación de contratación y el PDF de soporte.
11. El backend registra automáticamente la aprobación del Analista de Talento Humano.
12. El backend notifica al Jefe de Talento Humano.
13. El frontend cierra el modal, recarga el listado y muestra el mensaje de éxito.
14. En el detalle de la requisición, el ADMIN y los usuarios con algún cargo activo del flujo de Talento Humano de la confirmación ven el PDF de soporte en la sección Confirmación de contratación.
```

---

### Flujo de aprobación final de Talento Humano en frontend

```txt
1. El Jefe de Talento Humano ingresa al listado de requisiciones.
2. usePersonnelRequisitions carga las requisiciones pendientes de aprobación final.
3. Cuando una requisición está en estado PENDIENTE_JEFE_TALENTO_HUMANO, se muestran las acciones Aprobar TH y Rechazar TH.
4. El usuario selecciona una acción.
5. ConfirmActionDialog muestra el modal de confirmación.
6. Si la acción es rechazo, el usuario debe ingresar un comentario.
7. usePersonnelRequisitions envía la decisión al backend mediante decidePersonnelHiringConfirmation().
8. El backend registra la aprobación o rechazo de la confirmación de contratación.
9. Si la decisión es aprobada, la requisición queda finalizada como APROBADA.
10. Si la decisión es rechazada, la requisición queda finalizada como RECHAZADA.
11. El frontend recarga el listado y muestra el mensaje correspondiente.
```

---

### Flujo de componentes del módulo de Talento Humano

```txt
1. PersonnelRequisitions representa la página principal del listado.
2. usePersonnelRequisitions maneja la lógica, estados, peticiones y decisiones.
3. PersonnelRequisitionListItem muestra cada requisición en formato de lista.
4. ActionButton muestra botones reutilizables con iconos, carga y diseño responsive.
5. ConfirmActionDialog muestra confirmaciones para aprobar, rechazar o cancelar acciones.
6. PersonnelHiringConfirmationDialog muestra el formulario de confirmación de contratación.
7. CustomSnackbar muestra mensajes de éxito.
8. Alert muestra errores generales cuando ocurre un problema.
```

---

### Flujo de roles en requisiciones de personal

```txt
1. JEFE_AREA crea la requisición de personal.
2. El sistema registra automáticamente la aprobación del JEFE_AREA.
3. JEFE_DEPARTAMENTO revisa y aprueba o rechaza la requisición.
4. GERENTE_GENERAL revisa y aprueba o rechaza la requisición.
5. ANALISTA_TALENTO_HUMANO registra la confirmación final de contratación.
6. El sistema registra automáticamente la aprobación del Analista de Talento Humano.
7. JEFE_TALENTO_HUMANO aprueba o rechaza la confirmación de contratación.
8. Si todos aprueban, la requisición finaliza como APROBADA.
9. Si algún responsable rechaza, la requisición finaliza como RECHAZADA.
10. Si algún responsable cancela, la requisición finaliza como CANCELADA.
```

---

### Flujo de estados calculados de una requisición

```txt
1. El backend no guarda el estado final directamente en la tabla principal.
2. El backend consulta las aprobaciones registradas de la requisición.
3. El helper calculatePersonnelRequisitionStatus revisa el paso pendiente.
4. Si falta la aprobación del Jefe de Departamento, el estado es PENDIENTE_JEFE_DEPARTAMENTO.
5. Si falta la aprobación de Gerencia General, el estado es PENDIENTE_GERENCIA_GENERAL.
6. Si todas las aprobaciones de requisición están completas, pasa a PENDIENTE_CONFIRMACION_TALENTO_HUMANO.
7. Si ya existe confirmación de contratación, se revisan las aprobaciones de Talento Humano.
8. Si falta la aprobación del Jefe de Talento Humano, el estado es PENDIENTE_JEFE_TALENTO_HUMANO.
9. Si todos los pasos están aprobados, el estado calculado es APROBADA.
10. Si existe una decisión RECHAZADA o CANCELADA, ese estado tiene prioridad.
```

---

### Nota sobre el cálculo del estado

```txt
El estado de la requisición se calcula a partir de las aprobaciones registradas.
Esto evita duplicar información en la base de datos y permite conocer el avance real del proceso según los pasos aprobados o pendientes.
```
---

### Flujo del listado de validación de cargo y postulante en frontend

```txt
1. El usuario ingresa a Validación de cargo y postulante (PersonnelCandidateValidations).
2. usePersonnelCandidateValidations consulta GET /human-talent/candidate-validations con la página 1 (10 candidatos) y sin búsqueda.
3. La paginación la hace el backend: al cambiar de página o de cantidad de filas por página, el hook pide solo los candidatos de esa página. La tabla usa el total para saber cuántas páginas hay.
4. El buscador envía el texto al backend 400 ms después de que el usuario deja de escribir, y busca por nombre, número o tipo de identificación, cargo o área. También vuelve a la página 1.
5. Si llega la respuesta de una consulta anterior (por cambiar rápido de página o búsqueda), se ignora.
6. La carga de toda la pantalla solo se muestra al entrar; al cambiar de página o buscar, la tabla se actualiza sin ocultar la pantalla.
```

---

### Flujo de los PDF de soporte de la Evaluación de Competencias en frontend

```txt
1. El Analista de Talento Humano abre la Fase 5 (CandidateCompetencyEvaluationStep) de un candidato.
2. Después de la evaluación de competencias aparece el apartado Soportes de la evaluación, con el campo Adjuntar PDF de soporte (FileInput). Los PDF respaldan las pruebas psicotécnicas y la evaluación de competencias, y son de toda la fase, no de una prueba en particular.
3. Cada vez que el usuario selecciona un PDF, useCompetencyEvaluation lo agrega a la lista evidenceFiles y el campo queda listo para agregar otro. No hay límite de cantidad.
4. Cada PDF seleccionado se muestra con su nombre, tamaño y el botón para quitarlo antes de guardar.
5. Al presionar Guardar y continuar, candidateCompetencyEvaluationSchema valida que haya por lo menos un PDF, que todos sean PDF y que ninguno supere los 5 MB. Si falla, el error se muestra debajo del campo.
6. Después de guardar, los PDF quedan fijos: la fase se muestra en modo lectura y cada PDF aparece con FilePreviewCard y el botón Ver PDF.
```

---

### Flujo de la tabla de usuarios en frontend

```txt
1. El ADMIN ingresa a la administración de usuarios (AdminUsers).
2. useAdminUsers consulta GET /users con la página 1 (10 usuarios) y sin filtros.
3. La paginación la hace el backend: al cambiar de página o de cantidad de filas por página, el hook pide solo los usuarios de esa página. La tabla usa el total para saber cuántas páginas hay.
4. El buscador envía el texto al backend 400 ms después de que el usuario deja de escribir, y busca por nombre, correo o cargo activo.
5. Al cambiar la búsqueda o los filtros de rol y estado, el hook vuelve a la página 1 y consulta el backend.
6. Si llega la respuesta de una consulta anterior (por cambiar rápido de página o filtro), se ignora.
7. Después de cambiar un rol, un cargo, el estado, el correo o de una carga masiva, se actualiza la página que se está viendo.
```

### Flujo de asignación de cargos a usuarios en frontend

```txt
1. El ADMIN ingresa a la administración de usuarios (AdminUsers).
2. El listado muestra la columna "Cargo" con el cargo activo de cada usuario o "Sin cargo".
3. El ADMIN pulsa el botón "Asignar cargo" en la fila del usuario.
4. useUserPositionAssignment abre UserPositionAssignmentDialog y consulta por HTTP los cargos disponibles (solo la primera vez) y el cargo actual con su historial.
5. El ADMIN busca y selecciona un cargo. El cargo que el usuario ya tiene aparece deshabilitado.
6. Al guardar, el frontend envía el cargo mediante assignUserPosition().
7. El backend cierra el cargo anterior, si existía, y crea la nueva asignación en una sola transacción.
8. El hook recarga el cargo actual, el historial y el listado de usuarios, y muestra un mensaje de confirmación.
9. Si el ADMIN pulsa "Retirar cargo", se muestra ConfirmActionDialog y, al confirmar, se llama a endUserPositionAssignment().
```

### Flujo del traslado de procesos al cambiar un cargo

```txt
1. El ADMIN retira el cargo a un usuario o lo cambia por otro.
2. El backend traslada las aprobaciones pendientes de ese cargo al nuevo ocupante, o las deja sin responsable si el cargo queda vacío.
3. Cuando alguien recibe el cargo, las aprobaciones pendientes se le asignan y se le notifican las que ya son su turno.
4. Las requisiciones del cargo pasan al nuevo ocupante: él preselecciona candidatos, confirma la Evaluación Técnica y recibe las notificaciones del responsable.
5. El usuario que dejó el cargo deja de ver esas requisiciones.
6. Los cargos del usuario se consultan al iniciar sesión y al recargar la página, así que después de un cambio de cargo el usuario debe recargar para ver el menú actualizado.
```

### Flujo de activación y desactivación de usuarios en frontend

```txt
1. El ADMIN ingresa a la administración de usuarios (AdminUsers).
2. El listado muestra la columna "Estado" con un chip "Activo" o "Desactivado", y el filtro permite mostrar solo los usuarios activos o desactivados.
3. El ADMIN pulsa el botón "Desactivar usuario" o "Activar usuario" en la fila del usuario.
4. useUserAccountActions abre ConfirmActionDialog con la acción que corresponde según el estado del usuario.
5. Al confirmar, el frontend llama a deactivateUser() o activateUser().
6. El hook recarga el listado de usuarios y muestra el mensaje del backend.
7. El ADMIN no puede desactivar su propio usuario: el botón aparece deshabilitado en su fila.
8. Un usuario desactivado no puede recibir cargos: el botón "Asignar cargo" aparece deshabilitado.
9. Si al activar otro usuario activo ya usa el correo, el backend responde 409 y el mensaje se muestra en el snackbar. El ADMIN debe cambiar el correo antes de activarlo.
```

### Flujo del cambio de correo de un usuario en frontend

```txt
1. El ADMIN pulsa el botón "Cambiar correo" en la fila del usuario.
2. useUserAccountActions abre ChangeUserEmailDialog con el usuario y su correo actual.
3. Al guardar, el hook valida el correo con updateUserEmailSchema y revisa que sea diferente al actual.
4. Si es válido, el frontend llama a updateUserEmail().
5. El hook cierra el diálogo, recarga el listado de usuarios y muestra el mensaje del backend.
```

### Flujo del cierre de sesión de un usuario desactivado

```txt
1. El ADMIN desactiva a un usuario que tiene la sesión abierta.
2. En su siguiente petición, el backend responde 401 con code "USER_INACTIVE".
3. El interceptor de respuesta de axios.ts borra el token, guarda el mensaje en sessionStorage (SESSION_MESSAGE_KEY) y recarga la aplicación en el login.
4. La recarga reinicia AuthContext y desconecta el socket.
5. useLogin muestra el mensaje en el Alert del login y lo borra de sessionStorage, para que no vuelva a aparecer al recargar.
6. Si el usuario intenta iniciar sesión con la contraseña correcta, el backend responde 403 con el mismo mensaje.
```

### Flujo de la pantalla de Auditoría en frontend

```txt
1. El ADMIN ingresa a la opción "Auditoría" del menú (ruta /audit-logs). Los demás roles no ven la opción.
2. useAuditLogs consulta GET /audit-logs con la pestaña "Todos", sin filtros y la página 1 (10 registros), y carga la lista corta de usuarios (GET /users/options) para el filtro "Usuario".
3. La tabla muestra los registros del más reciente al más antiguo, con las columnas Fecha y hora, Usuario, Módulo, Acción y Descripción.
4. La paginación la hace el backend: al cambiar de página o de cantidad de filas por página, el hook pide al backend solo los registros de esa página. La tabla usa el total para saber cuántas páginas hay.
5. Al cambiar de pestaña, el hook consulta solo ese módulo, limpia el filtro de acción, vuelve a la página 1 y la columna Módulo se oculta.
6. Al cambiar un filtro (usuario, acción o fechas), el hook vuelve a la página 1 y consulta el backend.
7. El buscador envía el texto al backend 400 ms después de que el usuario deja de escribir, y busca por nombre, correo o descripción. También vuelve a la página 1.
8. Si llega la respuesta de una consulta anterior (por cambiar rápido de página o filtro), se ignora.
9. Los intentos fallidos de inicio de sesión se muestran en rojo, con el correo escrito y "Sin sesión".
10. El botón de actualizar vuelve a consultar con la pestaña, los filtros y la página actuales.
11. La pantalla es solo de lectura: no permite editar ni eliminar registros.
```

### Flujo de la carga por bloques en frontend

Se aplica a las pantallas de PQR (AdminPqrs, AgentPqrs y MyPqrs) y al listado de requisiciones de personal (PersonnelRequisitions).

```txt
1. La página arma el objeto de filtros con los valores seleccionados. Los valores "Todos" no se envían.
2. El buscador pasa por useDebouncedValue: la búsqueda se envía 400 ms después de que el usuario deja de escribir.
3. El hook del módulo recibe los filtros y usePaginatedList pide el primer bloque (20 registros) al backend.
4. La lista muestra los registros y, al final, InfiniteScrollFooter con el texto "Mostrando 20 de X".
5. Cuando el usuario baja hasta el final, useInfiniteScroll detecta el pie de la lista y pide el siguiente bloque enviando el cursor.
6. El nuevo bloque se agrega al final de la lista, sin repetir registros. Mientras llega, se muestra el indicador de carga.
7. Cuando ya no quedan más, el pie muestra "Se muestran los X registros" y deja de pedir bloques.
8. Al cambiar un filtro o la búsqueda, la lista vuelve a empezar desde el primer bloque. Si llega una respuesta de una consulta anterior, se ignora.
9. Al cambiar el estado, la prioridad o el agente de una PQR, solo se actualiza esa PQR en la lista, sin recargar.
10. El botón de actualizar vuelve a cargar desde el primer bloque.
11. Las tarjetas de resumen de "Mis PQR" y del agente se consultan aparte (/pqrs/my/summary y /pqrs/agent/summary), porque la lista no tiene todas las PQR. Se vuelven a consultar al calificar, tomar una PQR o cambiar su estado.
12. En la pantalla del agente, las listas de disponibles y asignadas se cargan por separado. Al tomar una PQR, sale de disponibles y entra al inicio de asignadas.
13. Si falla la carga de un bloque siguiente, se muestra un mensaje y se detiene el scroll hasta que el usuario actualice la lista.
```

### Flujo del cierre de sesión por inactividad

```txt
1. Al entrar al sistema, DashboardLayout activa useInactivityLogout y guarda la hora actual como última actividad.
2. Cada movimiento del mouse, tecla o desplazamiento actualiza la hora en localStorage (como máximo cada 5 segundos). Como localStorage es compartido, la actividad en una pestaña mantiene vivas las demás.
3. Cada segundo, el hook calcula el tiempo restante con la hora guardada (15 minutos desde la última actividad).
4. En el último minuto aparece InactivityWarningDialog con la cuenta regresiva. Mientras está abierto, mover el mouse no cuenta.
5. Si el usuario pulsa "Seguir conectado", se guarda la hora actual y el aviso se cierra en todas las pestañas.
6. Si pulsa "Cerrar sesión", se llama a logout("MANUAL").
7. Si llega a cero, el hook guarda "Tu sesión se cerró por inactividad." en sessionStorage y llama a logout("INACTIVITY").
8. logout borra el token, desconecta el socket y registra el cierre en la auditoría mediante POST /auth/logout.
9. Las demás pestañas detectan el borrado del token (evento storage) y también vuelven al login.
10. useLogin muestra el mensaje en el login y lo borra de sessionStorage.
```

### Flujo de la sesión vencida

```txt
1. El token dura 1 día desde el inicio de sesión.
2. Cuando vence, el backend responde 401 con code "TOKEN_EXPIRED" en la siguiente petición.
3. El interceptor de respuesta de axios.ts borra el token, guarda "Tu sesión expiró. Inicia sesión nuevamente." en sessionStorage y recarga la aplicación en el login.
4. useLogin muestra el mensaje y lo borra de sessionStorage.
```

### Flujo del cierre de sesión manual

```txt
1. El usuario pulsa "Cerrar sesión" en el encabezado (Header).
2. Header llama a logout() sin motivo, que usa "MANUAL".
3. logout borra el token, desconecta el socket y registra "Cerró sesión" en la auditoría.
4. Las demás pestañas detectan el borrado del token y también vuelven al login.
```