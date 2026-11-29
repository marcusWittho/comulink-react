import React from "react";
import { useCopyToClipboard } from "../../../shared/hooks/useCopyToClipboard";
import { useCreateUrl } from "../hooks/useCreateUrl";
import styles from "./Home.module.css";

const SHORT_BASE_URL = import.meta.env.VITE_SHORT_URL ?? "http://localhost:8080";

const validateUrl = (value: string): string | null => {
  if (!value.trim()) return "Informe a URL que deseja encurtar.";

  const { protocol } = new URL(value);
  if (protocol === "http:" || protocol === "https:") return null;

  return "Informe uma URL completa, ex.: https://youtube.com";
};

const Home = () => {
  const [originalUrl, setOriginalUrl] = React.useState("");
  const [validationError, setValidationError] = React.useState<string | null>(null);
  const { mutate, data, isPending, error } = useCreateUrl();
  const { copied, copy } = useCopyToClipboard();
  const errorMessage = validationError ?? error?.message ?? null;
  const shortUrl = data ? `${SHORT_BASE_URL}/${data.shortCode}` : "";

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const message = validateUrl(originalUrl);
    setValidationError(message);
    if (message) return;
    mutate({ originalUrl: originalUrl.trim() });
  };

  return (
    <section className={styles.card}>
      <h1 className={styles.title}>Encurte seu link</h1>
      <p className={styles.subtitle}>
        Cole uma URL longa e receba um link curto para compartilhar.
      </p>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <input
            className={styles.input}
            type="url"
            placeholder="https://exemplo.com"
            value={originalUrl}
            onChange={(e) => {
              setOriginalUrl(e.target.value);
              setValidationError(null);
            }}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? "url-error" : undefined}
          />
          {errorMessage && (
            <p id="url-error" role="alert" className={styles.error}>
              {errorMessage}
            </p>
          )}
        </div>
        <button className={styles.button} disabled={isPending}>
          {isPending ? "Encurtando..." : "Encurtar"}
        </button>
      </form>
      {data && (
        <div className={styles.result}>
          <div>
            <span className={styles.label}>Link curto</span>
            <a
              className={styles.link}
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {shortUrl}
            </a>
          </div>
          <button
            type="button"
            className={`${styles.button} ${styles.secondary}`}
            onClick={() => copy(shortUrl)}
          >
            {copied ? "Copiado!" : "Copiar"}
          </button>
        </div>
      )}
    </section>
  );
};

export default Home;
