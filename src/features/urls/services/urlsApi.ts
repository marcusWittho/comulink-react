import { api } from "../../../services/api";
import type { CreateUrlRequest, Url } from "../types";

export const getUrl = (code: string) =>
  api<Url>(`/api/urls/${encodeURIComponent(code)}`);

export const createUrl = (body: CreateUrlRequest) =>
  api<Url>("/api/urls", {
    method: "POST",
    body: JSON.stringify(body),
  });
