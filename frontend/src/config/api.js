export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_REGISTER: () => API_BASE_URL + "/api/auth/register",
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  GET_GOLD_CURRENT: () => API_BASE_URL + "/api/gold/current",
  GET_GOLD_HISTORY: () => API_BASE_URL + "/api/gold/history",
  GET_GOLD_PREDICT: () => API_BASE_URL + "/api/gold/predict"
};
