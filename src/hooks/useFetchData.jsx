import { useEffect, useState } from 'react';
import getToken from '../config';

const useFetchData = (url, isDebounced = false, timeoutInMillisec) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });

        const result = await res.json();
        if (!res.ok) {
          throw new Error(result.message);
        }
        setData(result.data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        setError(err.message);
      }
    };
    let timeout;
    if (isDebounced) {
      timeout = setTimeout(() => {
        fetchData();
      }, timeoutInMillisec);
    } else {
      fetchData();
    }
    return () => clearTimeout(timeout);
  }, [url, isDebounced, timeoutInMillisec]);
  return {
    data,
    loading,
    error,
  };
};

export default useFetchData;
