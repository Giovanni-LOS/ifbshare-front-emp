import axios from "@/utils/axios";
import { create } from "zustand";

export interface Post {
    _id: string;
    title: string;
    content?: string;
    tags?: string[];
    createdAt: string;
    updatedAt: string;
    author: string;
}

export interface PostCreated extends Omit<Post, "_id" | "createdAt" | "updatedAt"> {
    files?: File[];
}
export interface PostUpdated extends Omit<Post, "createdAt" | "updatedAt" | "author"> {
    files?: File[];
}


export interface PostStore {
    createPost: (post: PostCreated) => Promise<{
        success: boolean;
        message: string;
        data: PostCreated;
    }>;
    getPosts: () => Promise<{
        success: boolean;
        message: string;
        data: Post[];
    }>;
    updatePost: (post: PostUpdated) => Promise<{
      success: boolean;
      message: string;
      data: Post[];
    }>;
    getPostById: (id: string) => Promise<{
      success: boolean;
      message: string;
      data: Post;
    }>
}

export const usePostStore = create<PostStore>(() => ({
        createPost: async (post) => {
          const formData = new FormData();
          formData.append("title", post.title);
          formData.append("content", post.content || "");
          formData.append("author", post.author);
          post.tags?.forEach((tag) => {
            formData.append("tags", tag);
          });
          post.files?.forEach((file) => {
            formData.append("file", file);
          });
            try {
                const res = await axios.post("/api/posts/", formData);

                return res.data;
              } catch (err: unknown) {
                if (axios.isAxiosError(err)) {
                  return {
                    success: false,
                    message: err.response?.data?.message || 'Erro de rede ou o servidor não respondeu.',
                  };
                } else {
                  return { success: false, message: "Failed to create post", data: "" };
                }
              } 
        },
        getPosts: async () => {
            // Mock data - não faz chamada de API real
            const mockPosts: Post[] = [
                { _id: '1', title: 'Resumo de Cálculo I', author: 'mock-user-123', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
                { _id: '2', title: 'Prova de Álgebra Linear (Premium)', author: 'mock-user-123', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
                { _id: '3', title: 'Slides de Física II', author: 'mock-user-123', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
                { _id: '4', title: 'Tutorial de Git e GitHub', author: 'mock-user-123', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
                { _id: '5', title: 'Exercícios de Programação I (Premium)', author: 'mock-user-123', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
            ];

            return Promise.resolve({ success: true, message: 'Posts mockados com sucesso', data: mockPosts });
        },
        updatePost: async (post) => {
            try {
                const res = await axios.put(`/api/posts/${post._id}`, post);

                return res.data;
              } catch (err: unknown) {
                if (axios.isAxiosError(err)) {
                  return {
                    success: false,
                    message: err.response?.data?.message || 'Erro de rede ou o servidor não respondeu.',
                  };
                } else {
                  return { success: false, message: "Failed to create post", data: "" };
                }
              } 
        },
        getPostById: async (id) => {
          try {
            const res = await axios.get(`/api/posts/${id}`);

            return res.data;
          } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
              return {
                success: false,
                message: err.response?.data?.message || err.request,
              };
            } else {
              return { success: false, message: "Failed to get posts", data: "" };
            }
          } 
        }
}));
