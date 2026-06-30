import { useState, useEffect, useCallback } from "react";

/**
 * Универсальный хук для запросов к API
 * @param {Function} apiFn — функция из api/*.js
 * @param {any[]} deps — зависимости для повторного запроса
 * @param {{ immediate?: boolean }} options
 *
 * Пример использования:
 *   const { data, loading, error, refetch } = useApi(() => feedApi.getPosts(), []);
 */
export function useApi(apiFn, deps = [], { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFn(...args);
      setData(result);
      return result;
    } catch (e) {
      setError(e.message);
      throw e;
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (immediate) execute();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [immediate, ...deps]);

  return { data, loading, error, refetch: execute };
}

/**
 * Хук для мутаций (POST/PUT/PATCH/DELETE)
 * Не запускается сразу, только по вызову mutate()
 *
 * Пример:
 *   const { mutate, loading, error } = useMutation((data) => feedApi.createPost(data));
 *   await mutate(formData);
 */
export function useMutation(apiFn) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const mutate = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFn(...args);
      setData(result);
      return result;
    } catch (e) {
      setError(e.message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, [apiFn]);

  return { mutate, loading, error, data };
}
