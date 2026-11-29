const BASE_URL = import.meta.env.VITE_API_URL ?? "";

interface ProblemDetail {
  detail?: string;
  code?: string;
}

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const problem: ProblemDetail = await response.json().catch(() => ({}));
    throw new ApiError(
      response.status,
      problem.detail ?? `HTTP ${response.status}`,
      problem.code,
    );
  }

  return response.json() as Promise<T>;
}
