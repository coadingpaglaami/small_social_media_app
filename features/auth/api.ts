/* eslint-disable @typescript-eslint/no-explicit-any */
import { axios } from "@/lib/axios";
import { RegisterPayload, User } from "./type";

export const registerUser = async (data: RegisterPayload): Promise<User> => {
  const res = await axios.post("/auth/signup", data);
  return res.data;
};

export const loginUser = async (data: any) => {
  const res = await axios.post("/auth/login", data);
  return res.data;
};

export const logoutUser = async () => {
  await axios.post("/auth/logout");
};