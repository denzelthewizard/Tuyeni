import { useEffect } from 'react';
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Tuyeni` : 'Tuyeni | Windhoek, Namibia';
  }, [title]);
}
