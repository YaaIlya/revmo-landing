import { create } from 'zustand';

type MenuState = {
    isMobileMenuOpen: boolean;
    setIsMobileMenuOpen: (isOpen: boolean) => void;
    toggleMobileMenu: () => void;
};

export const useMenuStore = create<MenuState>((set) => ({
    isMobileMenuOpen: false,
    setIsMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
    toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));