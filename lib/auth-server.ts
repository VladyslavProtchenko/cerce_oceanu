// ВРЕМЕННО ОТКЛЮЧЕНО: Серверная аутентификация
// Раскомментируйте, когда настроите серверные ключи Firebase

import { cookies } from 'next/headers';
// import { getAdminAuth } from '@/lib/firebase-admin';

export async function getServerUser() {
  // Временно отключено: серверная аутентификация не настроена
  // Всегда возвращаем null, пока не настроены серверные ключи
  return null;

  // Раскомментируйте ниже, когда получите FIREBASE_CLIENT_EMAIL и FIREBASE_PRIVATE_KEY:
  
  // const cookieStore = await cookies();
  // const session = cookieStore.get('session')?.value;
  // 
  // if (!session) {
  //   return null;
  // }
  // 
  // try {
  //   const adminAuth = getAdminAuth();
  //   if (!adminAuth) {
  //     return null;
  //   }
  //   const decodedToken = await adminAuth.verifyIdToken(session);
  //   return decodedToken;
  // } catch (error) {
  //   console.error('Error verifying session cookie:', error);
  //   return null;
  // }
}

