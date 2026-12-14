import { BASE_PATH, SITE_ORIGIN } from './site';

/**
 * 统一构造带 /blog 前缀的站内路径，防止反向代理环境下相对路径丢前缀。
 * 目录页强制尾斜杠，带扩展名的文件端点（如 .xml / .json / .svg）不加尾斜杠。
 */
export function u(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/' || clean === '') return `${BASE_PATH}/`;
  const hasExt = /\.[a-z0-9]+$/i.test(clean);
  if (hasExt) return `${BASE_PATH}${clean}`;
  return clean.endsWith('/') ? `${BASE_PATH}${clean}` : `${BASE_PATH}${clean}/`;
}

export function absUrl(path = '/'): string {
  return `${SITE_ORIGIN}${u(path)}`;
}
