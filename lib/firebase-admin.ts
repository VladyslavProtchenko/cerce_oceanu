// ВРЕМЕННО ОТКЛЮЧЕНО: Серверная аутентификация
// Раскомментируйте и настройте, когда получите серверные ключи Firebase

// import { initializeApp, getApps, getApp, cert } from 'firebase-admin/app';
// import { getAuth } from 'firebase-admin/auth';

// const serviceAccount = {
//   projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//   clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
//   privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
// };

// export const initAdmin = () => {
//   if (getApps().length === 0) {
//     if (process.env.FIREBASE_PRIVATE_KEY) {
//       initializeApp({
//         credential: cert(serviceAccount),
//       });
//     } else {
//       console.error('Firebase Admin Private Key is missing!');
//       if (process.env.NODE_ENV !== 'production') {
//          console.warn('Running without Firebase Admin keys (OK for build)');
//       }
//     }
//   } else {
//     getApp();
//   }
// };

export const getAdminAuth = () => {
  // Временно отключено: серверная аутентификация не настроена
  console.warn('Firebase Admin is disabled. Server-side auth is not available.');
  return null as any;
};

