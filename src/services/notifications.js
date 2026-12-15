import axios from "@/axios";

/**
 * Central de notificações e preferências de e-mail do usuário logado.
 *
 * Rotas do backend:
 * - GET   /api/notifications?page=N          → lista (20 por página) e total de não lidas
 * - POST  /api/notifications/{id}/read       → marca uma como lida
 * - POST  /api/notifications/read-all        → marca todas como lidas
 * - GET   /api/me/notification-preferences   → preferências de e-mail
 * - PUT   /api/me/notification-preferences   → salva as preferências
 *
 * Cada notificação: { id, type, data, read_at, created_at }. O texto, o
 * ícone e o link de cada `type` ficam em `helpers/notifications.js`.
 */

const headers = (authHeader) => ({
  "Content-Type": "application/json",
  Authorization: authHeader,
});

/**
 * @returns {Promise<{ items: object[], unreadCount: number, page: number, hasMore: boolean }>}
 */
export async function fetchNotifications(authHeader, { page = 1 } = {}) {
  const { data } = await axios.get("/api/notifications", {
    headers: headers(authHeader),
    params: { page },
  });

  return {
    items: data.data ?? [],
    unreadCount: data.unread_count ?? 0,
    page: data.meta?.current_page ?? page,
    hasMore: (data.meta?.current_page ?? 1) < (data.meta?.last_page ?? 1),
  };
}

/** @returns {Promise<number>} total de não lidas depois da marcação */
export async function markNotificationAsRead(authHeader, notificationId) {
  const { data } = await axios.post(
    `/api/notifications/${notificationId}/read`,
    null,
    { headers: headers(authHeader) },
  );
  return data.unread_count ?? 0;
}

export async function markAllNotificationsAsRead(authHeader) {
  await axios.post("/api/notifications/read-all", null, {
    headers: headers(authHeader),
  });
}

/** @returns {Promise<{ email_enabled: boolean, email: Record<string, boolean> }>} */
export async function fetchNotificationPreferences(authHeader) {
  const { data } = await axios.get("/api/me/notification-preferences", {
    headers: headers(authHeader),
  });
  return data.data;
}

export async function saveNotificationPreferences(authHeader, preferences) {
  const { data } = await axios.put(
    "/api/me/notification-preferences",
    preferences,
    { headers: headers(authHeader) },
  );
  return data.data;
}
