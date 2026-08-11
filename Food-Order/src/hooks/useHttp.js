import { useEffect, useState, useCallback } from "react";
async function sendHttpRequest(url, config) {
  const response = await fetch(url, config);
  const resData = await response.json();
  if (!response.ok) {
    throw new Error(resData.message || "Request failed!");
  }
  return resData;
}

export default function useHttp(url, config, initialData) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  function clearData() {
    setData(initialData);
  }
  const sendRequest = useCallback(
    async function sendRequest(data) {
      setLoading(true);
      try {
        const resData = await sendHttpRequest(url, {
          ...config,
          ...(data ? { body: data } : {}),
        });
        setData(resData);
      } catch (error) {
        setError(error.message || "Something went wrong!");
      }
      setLoading(false);
    },
    [url, config],
  );

  useEffect(() => {
    if ((config && (!config.method || config.method === "GET")) || !config) {
      sendRequest();
    }
  }, [sendRequest, url, config]);
  return { sendRequest, error, loading, data, clearData };
}
