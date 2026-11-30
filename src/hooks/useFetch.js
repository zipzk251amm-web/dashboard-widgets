import { useState, useEffect } from 'react';

export function useFetch(urls) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (typeof urls === 'string') {
          const res = await fetch(urls);
          if (!res.ok) throw new Error('Помилка мережі');
          const result = await res.json();
          if (isMounted) setData(result);
        } else if (Array.isArray(urls)) {
          const results = [];
          for (const url of urls) {
            const res = await fetch(url);
            if (!res.ok) throw new Error('Помилка мережі');
            const json = await res.json();
            results.push(json);
          }
          if (isMounted) setData(results);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (urls) fetchData();
    
    return () => { isMounted = false; };
  }, [urls]);

  return { data, loading, error };
}