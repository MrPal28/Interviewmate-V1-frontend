import UserService from "./UserService";

const API_BASE_URL = "https://api.interviewmate.site/api/v1";
// const API_BASE_URL = "http://localhost/api/v1";

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${UserService.getToken()}`,
});

const problemList = async (filters) => {
  const params = new URLSearchParams();
  params.append("page", String(filters.page));
  params.append("size", String(filters.size));
  
  if (filters.search) params.append("search", filters.search);
  if (filters.difficulty) params.append("difficulty", filters.difficulty);
  if (filters.tag) params.append("tag", filters.tag);

  const response = await fetch(
    `${API_BASE_URL}/coding/problems?${params.toString()}`,
    { method: "GET", headers: getHeaders() }
  );
  if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
  return response.json();
};

const getProblem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/coding/problems/${id}`, {
    headers: getHeaders(),
  });
  if (!response.ok) throw new Error("Failed to fetch problem");
  return response.json();
};

const _postSSE = (url, data, onEvent, onError, onComplete) => {
  const controller = new AbortController();

  fetch(url, {
    method: "POST",
    headers: { ...getHeaders(), Accept: "text/event-stream" },
    body: JSON.stringify(data),
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        const txt = await response.text();
        throw new Error(`HTTP ${response.status}: ${txt}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let currentEvent = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("event:")) {
            currentEvent = line.slice(6).trim();
          } else if (line.startsWith("data:")) {
            const dataStr = line.slice(5).trim();
            try {
              const parsedData = JSON.parse(dataStr);
              onEvent(currentEvent || "message", parsedData);
            } catch {
              onEvent(currentEvent || "message", { message: dataStr });
            }
          }
        }
      }

      if (buffer.trim()) {
        const lines = buffer.split("\n");
        for (const line of lines) {
          if (line.startsWith("event:")) {
            currentEvent = line.slice(6).trim();
          } else if (line.startsWith("data:")) {
            const dataStr = line.slice(5).trim();
            try {
              const parsedData = JSON.parse(dataStr);
              onEvent(currentEvent || "message", parsedData);
            } catch {
              onEvent(currentEvent || "message", { message: dataStr });
            }
          }
        }
      }

      onComplete();
    })
    .catch((error) => {
      if (error.name !== "AbortError") {
        onError(error);
      }
    });

  return () => controller.abort();
};

const runCodeService = (data, onEvent, onError, onComplete) => {
  return _postSSE(`${API_BASE_URL}/coding/submissions/run`, data, onEvent, onError, onComplete);
};

const submitCode = (data, onEvent, onError, onComplete) => {
  return _postSSE(`${API_BASE_URL}/coding/submissions/submit`, data, onEvent, onError, onComplete);
};

const getAllSubmissions = async () => {
  const response = await fetch(`${API_BASE_URL}/coding/submissions/all-submissions`, {
    method: "GET",
    headers: getHeaders(),
  });
  if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
  return response.json();
};

export { problemList, getProblem, runCodeService, submitCode, getAllSubmissions };
