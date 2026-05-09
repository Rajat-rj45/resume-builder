const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

function getToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem("resume_builder_token");
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export const api = {
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  getTemplates: () => request("/templates"),
  getResumes: () => request("/resume"),
  getResumeById: (id) => request(`/resume/${id}`),
  createResume: (payload) => request("/resume", { method: "POST", body: JSON.stringify(payload) }),
  updateResume: (id, payload) => request(`/resume/${id}`, { method: "PUT", body: JSON.stringify(payload) })
};
