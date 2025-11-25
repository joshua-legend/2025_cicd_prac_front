'use client';

import { create } from 'zustand';
import { login as apiLogin, register as apiRegister, logout as apiLogout, getCurrentUser, type User } from '../lib/api';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (email: string, password: string, name?: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await apiLogin(email, password);
      if (response.success && response.data) {
        set({
          user: response.data,
          isAuthenticated: true,
          isLoading: false,
        });
        return { success: true };
      } else {
        set({ isLoading: false });
        return { success: false, message: response.message || '로그인에 실패했습니다.' };
      }
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        message: error instanceof Error ? error.message : '로그인 중 오류가 발생했습니다.',
      };
    }
  },

  register: async (email: string, password: string, name?: string) => {
    set({ isLoading: true });
    try {
      const response = await apiRegister(email, password, name);
      if (response.success && response.data) {
        set({
          user: response.data,
          isAuthenticated: true,
          isLoading: false,
        });
        return { success: true };
      } else {
        set({ isLoading: false });
        return { success: false, message: response.message || '회원가입에 실패했습니다.' };
      }
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        message: error instanceof Error ? error.message : '회원가입 중 오류가 발생했습니다.',
      };
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await apiLogout();
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      // 오류가 발생해도 로컬 상태는 초기화
      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },

  fetchUser: async () => {
    set({ isLoading: true });
    try {
      const response = await getCurrentUser();
      if (response.success && response.data) {
        set({
          user: response.data,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error) {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },
}));

