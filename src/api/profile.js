import api from "./base";

// =============================================
// PROFILE API
// GET  /profile          → { user }
// PATCH /profile         → { user }
// POST /profile/avatar   → { avatar_url }
// =============================================

export const profileApi = {
  getProfile: () => api.get("/profile"),

  /**
   * Обновить профиль
   * @param {{ name?: string, email?: string, bio?: string, vacancies?: string[] }} data
   */
  updateProfile: (data) => api.patch("/profile", data),

  /** Загрузить аватарку */
  uploadAvatar: (formData) => api.upload("/profile/avatar", formData),
};
