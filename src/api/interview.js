import api from "./base";

export const interviewApi = {
  startSession: (params) =>
    api.post("/interview/start", params),

  sendAnswer: (sessionId, audioFormData) =>
    api.upload("/interview/answer", audioFormData),

  finishSession: (sessionId) =>
    api.post("/interview/finish", { session_id: sessionId }),

  getHistory: () =>
    api.get("/interview/history"),

  getSession: (sessionId) =>
    api.get(`/interview/${sessionId}`),
};