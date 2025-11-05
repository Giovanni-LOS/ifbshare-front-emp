import axios from "@/utils/axios";
import { create } from "zustand";
import { Post } from "./post";

export interface UserProfile {
  _id: string;
  email: string;
  nickname: string;
  picture?: any;
  degree?: string;
  verified?: boolean;
}

export interface UpdateUserProfile extends Omit<UserProfile, 'email' | 'verified' | '_id'>{}


export interface UserProfileStore {
  user: UserProfile;
  loggedIn: boolean;
  getUserProfile: () => Promise<{
    success: boolean;
    message: string;
  }>;
  updateUserProfile: (UpdatedUser: UpdateUserProfile) => Promise<{
    success: boolean;
    message: string;
    data: UserProfile;
  }>;
  getUserById: (id: string) => Promise<{
    success: boolean;
    data: UserProfile;
    message: string;
  }>;
  getUserPostsById: (id: string) => Promise <{
    success:boolean;
    message: string;
    data: Post[];
  }>;
}

export const useUserProfileStore = create<UserProfileStore>((set) => ({
  user: {
    _id: "",
    email: "",
    nickname: "",
    picture: undefined,
    degree: "",
    verified: false,
  },
  loggedIn: false,
  getUserProfile: async () => {
    // Mock data - não faz chamada de API real
    const mockUser: UserProfile = {
      _id: 'mock-user-123',
      email: 'giovanni@email.com',
      nickname: 'Giovanni',
      degree: 'Computação',
      verified: true,
    };

    set(() => ({
      user: mockUser,
      loggedIn: true,
    }));

    return Promise.resolve({ success: true, message: 'Usuário mockado com sucesso' });
  },
  updateUserProfile: async (UpdatedUser) => {
    try {
      const formData = new FormData();
      formData.append("nickname", UpdatedUser.nickname);
      formData.append("degree", UpdatedUser.degree || "");
      formData.append("file", UpdatedUser.picture || "");

      const res = await axios.put("/api/users/profile/settings", formData);

      set((state) => ({
        user: { ...state.user, ...res.data.data },
      }));

      return res.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        return {
          success: false,
          message: err.response?.data?.message || 'Erro de rede ou o servidor não respondeu.',
        };
      } else {
        return { success: false, message: "Failed to update user profile", data: "" };
      }
    }
  },
  getUserById: async (id) => {
    // Mock data
    const mockAuthor: UserProfile = {
      _id: id,
      email: 'author@email.com',
      nickname: 'Autor Mock',
      degree: 'Física',
      verified: true,
    };
    return Promise.resolve({ success: true, message: 'Autor mockado', data: mockAuthor });
  },
  getUserPostsById: async (id) => {
    // Mock data
    console.log(`Mocking posts for user ID: ${id}`);
    const mockUserPosts: Post[] = [
        { _id: 'p1', title: 'Meu primeiro post mockado', author: id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { _id: 'p2', title: 'Outro post do usuário mock', author: id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    ];
    return Promise.resolve({ success: true, message: 'Posts do usuário mockados', data: mockUserPosts });
  }
}));
