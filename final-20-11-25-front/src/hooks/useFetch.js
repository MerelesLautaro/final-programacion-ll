import { useState } from "react";

export const useFetch = (asyncFunction) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = async (...params) => {
    setLoading(true);
    setError(null);

    try {
      const result = await asyncFunction(...params);
      return result;
    } catch (err) {
      setError(err.response?.data?.error || "Error inesperado");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { execute, loading, error };
};
