import delay from "@/helpers/delay";
import { useAuthStore } from "@/store/auth";
import {
  createMockNotifications,
  createMockPreferences,
} from "@/data/notificationsMock";

/**
 * Acesso às notificações do usuário logado.
 *
 * Por enquanto tudo é simulado em memória (some ao recarregar a página). Cada
 * função recebe `authHeader` e devolve o mesmo formato que a API deverá
 * devolver, para que a integração troque só o corpo destas funções por chamadas
 * `axios`, no mesmo padrão de `services/api.js`.
 *
 * Rotas sugeridas para o backend (ainda não existem):
 * - GET   /api/notifications                → lista (mais recentes primeiro)
 * - POST  /api/notifications/{id}/read      → marca uma como lida
 * - POST  /api/notifications/read-all       → marca todas como lidas
 * - GET   /api/me/notification-preferences  → preferências de e-mail
 * - PUT   /api/me/notification-preferences  → salva as preferências
 */

const MOCK_LATENCY_MS = 300;

// Por usuário: trocar de conta mostra as notificações da outra pessoa. Na API
// real isso vem do token, por isso as funções não recebem o id.
const mockNotificationsByUser = new Map();
let mockPreferences = null;

const notifications = () => {
  const userId = useAuthStore().loggedUser?.id ?? null;
  if (!mockNotificationsByUser.has(userId)) {
    mockNotificationsByUser.set(userId, createMockNotifications(userId));
  }
  return mockNotificationsByUser.get(userId);
};

const preferences = () => {
  if (!mockPreferences) mockPreferences = createMockPreferences();
  return mockPreferences;
};

// Cópias, para quem chama não alterar o "banco" simulado sem querer.
const clone = (value) => JSON.parse(JSON.stringify(value));

// eslint-disable-next-line no-unused-vars
export async function fetchNotifications(authHeader) {
  await delay(MOCK_LATENCY_MS);
  return clone(notifications());
}

// eslint-disable-next-line no-unused-vars
export async function markNotificationAsRead(authHeader, notificationId) {
  await delay(MOCK_LATENCY_MS);
  const notification = notifications().find((n) => n.id === notificationId);
  if (notification && !notification.read_at) {
    notification.read_at = new Date().toISOString();
  }
  return notification ? clone(notification) : null;
}

// eslint-disable-next-line no-unused-vars
export async function markAllNotificationsAsRead(authHeader) {
  await delay(MOCK_LATENCY_MS);
  const now = new Date().toISOString();
  notifications().forEach((n) => {
    if (!n.read_at) n.read_at = now;
  });
}

// eslint-disable-next-line no-unused-vars
export async function fetchNotificationPreferences(authHeader) {
  await delay(MOCK_LATENCY_MS);
  return clone(preferences());
}

// eslint-disable-next-line no-unused-vars
export async function saveNotificationPreferences(authHeader, newPreferences) {
  await delay(MOCK_LATENCY_MS);
  mockPreferences = clone(newPreferences);
  return clone(mockPreferences);
}
