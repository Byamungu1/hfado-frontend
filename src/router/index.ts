import { useMemo } from 'react';
import {
  useNavigate,
} from 'react-router-dom';

export const toWebPath = (href: any): string => {
  if (href === undefined || href === null) return '/';
  // expo-router also accepts object hrefs: { pathname, params }
  let path = typeof href === 'string' ? href : href.pathname || '/';

  const query = typeof href === 'object' && href.params
    ? '?' + new URLSearchParams(href.params as any).toString()
    : '';

  path = path.replace(/^\/?\(root\)/, '');
  path = path.replace(/\(buyerTabs\)/g, 'buyer');
  path = path.replace(/\(sellerTabs\)/g, 'seller');
  if (!path.startsWith('/')) path = '/' + path;
  path = path.replace(/\/{2,}/g, '/');
  if (path.length > 1) path = path.replace(/\/$/, '');
  return (path || '/') + query;
};

/* ------------------------------------------------------------------ */
/* Imperative router                                                   */
/* ------------------------------------------------------------------ */

let navigateRef: ((to: any, opts?: any) => void) | null = null;

/** Captures react-router's navigate into a module-level ref for `router`. */
export const RouterBridge = () => {
  const navigate = useNavigate();

  navigateRef = navigate;
  return null;
};


export const router = {
  push: (href: any) => navigateRef?.(toWebPath(href)),
  replace: (href: any) => navigateRef?.(toWebPath(href), { replace: true }),
  navigate: (href: any) => navigateRef?.(toWebPath(href)),
  back: () => (window.history.length > 1 ? navigateRef?.(-1) : navigateRef?.('/')),
  dismiss: () => navigateRef?.(-1),
  dismissAll: () => navigateRef?.('/'),
  canGoBack: () => typeof window !== 'undefined' && window.history.length > 1,
  canDismiss: () => true,
  setParams: () => {},
  reload: () => window.location.reload(),
};

export const useRouter = () => {
  const navigate = useNavigate();
  return useMemo(
    () => ({
      push: (href: any) => navigate(toWebPath(href)),
      replace: (href: any) => navigate(toWebPath(href), { replace: true }),
      navigate: (href: any) => navigate(toWebPath(href)),
      back: () => navigate(-1),
      dismiss: () => navigate(-1),
      dismissAll: () => navigate('/'),
      canGoBack: () => window.history.length > 1,
      canDismiss: () => true,
      setParams: () => {},
      reload: () => window.location.reload(),
    }),
    [navigate]
  );
};

export const useNavigation = () => useRouter();