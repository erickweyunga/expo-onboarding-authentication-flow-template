import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getItem, setItem, deleteItemAsync } from "expo-secure-store";

interface UserState {
  isLoggedIn: boolean;
  shouldCreateAccount: boolean;
  hasCompletedOnboarding: boolean;
  createAccount: () => void;
  logIn: () => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  logOut: () => void;
  triggerAccountCreation: () => void;
}

export const useAuthStore = create(
  persist<UserState>(
    (set) => ({
      isLoggedIn: false,
      shouldCreateAccount: false,
      hasCompletedOnboarding: false,

      createAccount: () => {
        set({
          isLoggedIn: true,
          shouldCreateAccount: false,
          hasCompletedOnboarding: false,
        });
      },

      logIn: () => {
        set({
          isLoggedIn: true,
          shouldCreateAccount: false,
        });
      },

      triggerAccountCreation: () => {
        set({
          shouldCreateAccount: true,
          isLoggedIn: false,
        });
      },

      completeOnboarding: () => {
        set({
          hasCompletedOnboarding: true,
        });
      },

      resetOnboarding: () => {
        set({
          hasCompletedOnboarding: false,
        });
      },

      logOut: () => {
        set({
          isLoggedIn: false,
          shouldCreateAccount: false,
        });
      },
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => ({
        getItem,
        setItem,
        removeItem: deleteItemAsync,
      })),
    },
  ),
);
