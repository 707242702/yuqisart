export const PAGE_PATHS: Record<string, string> = {
  HOME: '/',
  PORTRAITS: '/portraits',
  'WINDOW ART': '/window-art',
  COMMISSION: '/commission',
  'FOR BUSINESS': '/business',
  ABOUT: '/about',
};

const PATH_PAGES = Object.fromEntries(
  Object.entries(PAGE_PATHS).map(([page, path]) => [path, page])
) as Record<string, string>;

export const getPageFromPath = (path: string) => PATH_PAGES[path.replace(/\/$/, '') || '/'] || 'HOME';

