/* Configuración de la app. Pega aquí los datos de tu proyecto de Firebase
   (Consola de Firebase > Configuración del proyecto > Tus apps > App web > firebaseConfig). */
window.APP_CONFIG = {
  firebase: {
    apiKey: "AIzaSyBuQ8wGhx2fE4IdQN7jlGIk4VxuoWwoudQ",
    authDomain: "familia-v-c-d844e.firebaseapp.com",
    projectId: "familia-v-c-d844e",
    storageBucket: "familia-v-c-d844e.firebasestorage.app",
    messagingSenderId: "866693158635",
    appId: "1:866693158635:web:d2a55e915a77e63edd10ae"
  },
  familyId: "vargas-chavez",
  /* Dueño de la app: siempre tiene acceso y es quien invita */
  ownerEmail: "loandryvargas@outlook.com",
  /* Nombre que se muestra según el correo con que cada uno entra (en minúsculas) */
  names: {
    "loandryvargas@outlook.com": "César"
  },
  /* Nombre para la persona invitada si su correo no está en la lista de arriba */
  memberName: "Gianina",
  /* Opcional, para la IA de Minerva más adelante. Vacío = modo básico gratis. */
  aiUrl: ""
};
