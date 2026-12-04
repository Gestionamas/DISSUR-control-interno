# Rutipollo Control · Rico Pollo Dissur

Panel interno para la dueña y las administradoras: ingresos, egresos, utilidad, kardex del pollo, mermas, rendición de caja, cuentas por cobrar, rutas y la operación en vivo. Usa su propio proyecto Firebase `rutipollo-control`.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa (estilos y código dentro) |
| `firebase-config.js` | Configuración pública de Firebase |
| `demo-data.js` | Datos de prueba (modo demostración y sembrado) |
| `manifest.json`, `sw.js` | Instalar como app y funcionar sin conexión |
| `firestore.rules` | Reglas de seguridad de la base de datos |
| `herramientas/sembrar.html` | Llena Firestore con 30 días de datos de prueba |
| `assets/` | Logo e íconos |

## Probar sin configurar nada

Mientras `firebase-config.js` diga `TU_API_KEY`, la app entra en **modo demostración**: entre con **Rosa** y la contraseña **demo**. Si entra con **Juan** verá el rechazo para vendedores. Los datos de prueba se guardan solo en ese navegador, y cada 20 segundos llega una venta simulada a «En vivo».

Para abrirla en su computadora hace falta un servidor sencillo (no basta con doble clic):

```bash
cd "SISTEMA DISSUR" && python3 -m http.server 8080
```

Luego abra http://localhost:8080

## 1. Configurar Firebase

1. En la [consola de Firebase](https://console.firebase.google.com) abra el proyecto **rutipollo-control**.
2. **Configuración del proyecto → Tus apps → Web**: copie la configuración en `firebase-config.js`.
3. **Authentication → Método de acceso**: active **Correo electrónico/contraseña**.
4. **Firestore Database → Reglas**: pegue el contenido de `firestore.rules` y toque **Publicar**.
5. **Authentication → Configuración → Dominios autorizados**: agregue `gestionamas.github.io`.

El nombre de cada persona se convierte en su correo de acceso: «María López» → `marialopez@control.app`. Si la app Rutipollo usa otro dominio, cámbielo en `firebase-config.js` (`RUTIPOLLO_EMAIL_DOMAIN`).

## 2. Crear la primera administradora (la dueña)

Solo la primera vez se hace a mano:

1. **Authentication → Usuarios → Agregar usuario**: correo `dissur@control.app` (su nombre sin tildes ni espacios) y una contraseña.
2. Copie el **UID** que aparece.
3. **Firestore → Iniciar colección** `usuarios` → ID del documento = ese UID, con los campos:
   - `nombre` (texto): `Rosa`
   - `rol` (texto): `duena`
   - `activo` (booleano): `true`
4. Entre a la app con **Rosa** y su contraseña. Desde **Ajustes → Usuarias y vendedores** ya puede crear a las demás personas sin entrar a la consola.

Si quiere datos de prueba en Firestore, abra `herramientas/sembrar.html` (con el servidor local o ya publicado), ingrese con la cuenta de la dueña y toque **Sembrar datos**.

## 3. Publicar en GitHub Pages

1. Cree un repositorio en GitHub (por ejemplo `rutipollo-control`) y suba **todos** los archivos de esta carpeta, incluido `.nojekyll`.
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.
3. En un par de minutos estará en `https://gestionamas.github.io/dissur-control-interno/`.
4. En el celular, ábrala en Chrome y toque **Agregar a pantalla principal** para instalarla.

Cada vez que suba una versión nueva, las usuarias la reciben al volver a abrir la app (el `index.html` siempre se pide primero a internet).

## Datos que espera de la app Rutipollo

Las ventas se leen de la colección `ventas` con `fecha` de tipo **Timestamp**. La app acepta nombres alternativos (`monto` en vez de `total`, `metodoPago` en vez de `pago`, `vendedor` en vez de `vendedorNombre`, `cliente` en vez de `clienteNombre`, `createdAt` en vez de `fecha`). Si su app guarda la fecha como texto, cámbiela a Timestamp: sin eso, las búsquedas por periodo no la encuentran.

## Criterios del negocio

- **Ingresos** = ventas no anuladas (las de crédito cuentan; se muestra aparte lo cobrado y lo que falta cobrar).
- **Egresos** = compras de mercadería + gastos (+ mermas, solo si se activa en Ajustes, para no contarlas dos veces).
- **Utilidad** = Ingresos − Egresos; **Margen** = Utilidad ÷ Ingresos.
- **Kg neto** = kg bruto − jabas × tara. El kardex usa **promedio ponderado**.
- **Caja esperada** = ventas en efectivo − gastos pagados en ruta. Si la diferencia es menor de S/ 0.50, cuadra.
- Todo el dinero se calcula en céntimos enteros. Las ventas nunca se borran: se anulan con un motivo.

Sistema JEED.
