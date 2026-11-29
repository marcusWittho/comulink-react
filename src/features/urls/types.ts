export interface Url {
  id: number;
  shortCode: string;
  originalUrl: string;
  createdAt: string;
}

export interface CreateUrlRequest {
  originalUrl: string;
}
