import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n/config';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed', // Не показывать префикс для дефолтной локали
});

export const config = {
  // Применять middleware ко всем путям кроме api, _next/static, _next/image, favicon.ico, admin, login
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|assets|admin|login).*)']
};

