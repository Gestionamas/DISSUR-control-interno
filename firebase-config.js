/* =====================================================================
   Configuración PÚBLICA de Firebase (proyecto compartido con la app Rutipollo)
   Cópiela de: Consola de Firebase → Configuración del proyecto → Tus apps → Web.
   Esta configuración NO es secreta: la seguridad está en firestore.rules.

   Mientras apiKey diga "TU_API_KEY", la app funciona en MODO DEMOSTRACIÓN
   con datos de prueba guardados solo en el navegador.
   ===================================================================== */
window.RUTIPOLLO_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAa6hVhkiywlIPMj14I0jdXv8923Vi2lq8",
  authDomain: "rutipollo-control.firebaseapp.com",
  projectId: "rutipollo-control",
  storageBucket: "rutipollo-control.firebasestorage.app",
  messagingSenderId: "72405796295",
  appId: "1:72405796295:web:d2466f123a7c42132905e2"
};
/* Proyecto propio "rutipollo-control" (separado de GESTIONAMAS / Notas de Venta de Ely). */

/* Dominio con el que la app Rutipollo convierte el nombre en correo
   (ej.: "Delia" → "delia@control.app"). Debe ser el mismo en ambas apps. */
window.RUTIPOLLO_EMAIL_DOMAIN = "control.app"; // "Dissur" → dissur@control.app

/* Nombres que aparecen como botones en la pantalla de ingreso.
   Cada persona toca su nombre y escribe su clave de 6 números. */
window.RUTIPOLLO_ACCESO = ["Delia", "Ellian", "Fidel"];
