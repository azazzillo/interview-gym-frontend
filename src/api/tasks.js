import api from "./base";

// =============================================
// TASKS / ТЗ GENERATOR API
// POST /tasks/generate       → { task }
// GET  /tasks                → { tasks: [] }
// GET  /tasks/:id            → { task }
// POST /tasks/:id/submit     → { result }
// =============================================

export const tasksApi = {
  /**
   * Сгенерировать новое задание
   * @param {{ vacancy: string, level: string, topic?: string }} params
   */
  generateTask: (params) => api.post("/tasks/generate", params),

  /** Все задания пользователя */
  getTasks: ({ page = 1, limit = 10 } = {}) =>
    api.get(`/tasks?page=${page}&limit=${limit}`),

  getTask: (id) => api.get(`/tasks/${id}`),

  /**
   * Отправить выполненное задание на проверку
   * @param {string} id
   * @param {{ solution: string, notes?: string }} data
   */
  submitTask: (id, data) => api.post(`/tasks/${id}/submit`, data),
};
