import { useEffect, useState } from "react";

export function useFetch(fetchFn, initialValue) {
  const [isFetching, setIsFetching] = useState(false);
  const [fetchData, setFetchData] = useState(initialValue);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      setIsFetching(true);
      try {
        const places = await fetchFn();
        setFetchData(places);
      } catch (error) {
        setError({ message: error.message || "Failed to fetch Data." });
      }

      setIsFetching(false);
    }

    fetchData();
  }, [fetchFn]);
  return { isFetching, fetchData, setFetchData, error };
}
