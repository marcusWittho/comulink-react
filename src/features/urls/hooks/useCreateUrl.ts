import { useMutation } from "@tanstack/react-query";
import { createUrl } from "../services/urlsApi";

export const useCreateUrl = () =>
  useMutation({ mutationFn: createUrl });
