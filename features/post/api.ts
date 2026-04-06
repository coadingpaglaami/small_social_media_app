import { axios } from "@/lib/axios";
import { FeedResponse } from "./type";

export const getPosts = async (
  cursor?: string
): Promise<FeedResponse> => {
  const res = await axios.get("/post", {
    params: { cursor },
  });

  return res.data;
};

export const createPost = async (formData: FormData) => {
  const res = await axios.post("/post", formData);
  return res.data;
};

export const likePost = async (postId: string) => {
  const res = await axios.post(`/post/${postId}/like`);
  return res.data;
};

export const commentPost = async (
  postId: string,
  content: string
) => {
  const res = await axios.post(`/post/${postId}/comment`, {
    content,
  });
  return res.data;
};

export const getPostComments = async (postId: string) => {
  const res = await axios.get(`/post/${postId}/comments`);
  return res.data;
};

export const replyPost = async (
  postId: string,
  content: string,
  parentId: string
) => {
  const res = await axios.post(`/post/${postId}/reply`, {
    content,
    parentId,
  });
  return res.data;
};

export const getPostLikes = async (postId: string) => {
  const res = await axios.get(`/post/${postId}/likes`);
  return res.data;
};