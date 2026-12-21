import { useEffect } from 'react';

const VALID_SERVICES = [
  'seo',
  'social-media',
  'content-marketing',
  'web-development',
  'paid-advertising',
  'not-sure'];

/**
 * Supports CTA links shaped like `#contact?service=seo`. The browser cannot scroll
 * to that hash on its own (the section id is `contact`), so this hook parses the
 * service parameter, scrolls the contact section into view, and reports the
 * pre-selected service.
 */
export function useServiceFromHash(onService: (service: string) => void) {
  useEffect(() => {
    function handleHash() {
      const hash = window.location.hash;
      if (!hash.startsWith('#contact?')) return;
      const params = new URLSearchParams(hash.split('?')[1]);
      const service = params.get('service');
      if (!service || !VALID_SERVICES.includes(service)) return;

      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      // Let the scroll settle before updating the select, so the change is visible.
      const timer = window.setTimeout(() => onService(service), 500);
      history.replaceState(null, '', '#contact');
      return () => window.clearTimeout(timer);
    }

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [onService]);
}
