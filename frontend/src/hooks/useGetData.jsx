import { useEffect, useState } from "react";

export default function useGetData(url, params = "") {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  console.log(url, params);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch(url + params);
      const json = await res.json();
      if (res.ok) {
        setData(json);
      } else {
        setError(json.message);
      }
      setLoading(false);
    };
    fetchData();
  }, [url, params]);

  return [data, loading, error];
}
