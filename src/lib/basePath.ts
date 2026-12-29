/**
 * Префикс сайта. Сайт работает из корня домена darynbk.edu.kz, поэтому префикс пустой.
 * Если сайт когда-нибудь переедет в подкаталог, задайте такое же значение basePath в next.config.ts.
 */
export const BASE_PATH: string = "";

/**
 * Путь к файлу из папки public/.
 * Внешние ссылки (https://, mailto:, tel:, //cdn…) и якоря возвращаются без изменений.
 */
export function asset(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) return path;
  return `${BASE_PATH}${path}`;
}
