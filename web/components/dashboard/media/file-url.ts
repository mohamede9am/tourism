/** An uploaded photo's address inside the dashboard: through the proxy, because the library's API is private. */
export const mediaSrc = (file: string): string => `/dashboard/api/proxy/media/files/${file}-480.webp`;
