import { api } from "@/lib/axios";

import {
  RegisterPayload,
  LoginPayload,
} from "../types/auth.types";

export const registerUser = async (
  payload: RegisterPayload
) => {
  const response = await api.post(
    "/auth/register",
    payload
  );

  return response.data;
};

export const loginUser = async (
  payload: LoginPayload
) => {
  const response = await api.post(
    "/auth/login",
    payload
  );

  return response.data;
};