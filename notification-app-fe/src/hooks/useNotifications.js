import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../utils/logger";

export function useNotifications({ filter, page, pageSize = 5 }) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchNotifications({ page, pageSize, type: filter });
        if (cancelled) return;
        setNotifications(data.notifications ?? []);
        setTotal(data.total ?? 0);
        Log("frontend", "info", "hook", `Loaded ${data.notifications?.length ?? 0} notifications for page ${page}`);
      } catch (err) {
        if (cancelled) return;
        setError(err.message);
        Log("frontend", "error", "hook", `Failed to load notifications: ${err.message}`);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; }; 
  }, [filter, page, pageSize]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return { notifications, total, totalPages, loading, error };
}