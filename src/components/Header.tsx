'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import AuthModal from './AuthModal';

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'login' | 'register'>('login');
  const { user, isAuthenticated, logout, fetchUser } = useAuthStore();

  // 컴포넌트 마운트 시 사용자 정보 조회
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleLoginClick = () => {
    setModalTab('login');
    setIsModalOpen(true);
  };

  const handleRegisterClick = () => {
    setModalTab('register');
    setIsModalOpen(true);
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* 로고/제목 */}
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-black dark:text-white">Auth Test</h1>
            </div>

            {/* 인증 버튼 영역 */}
            <nav className="flex items-center gap-4">
              {isAuthenticated && user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">
                    {user.name || user.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors"
                  >
                    로그아웃
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleLoginClick}
                    className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors"
                  >
                    로그인
                  </button>
                  <button
                    onClick={handleRegisterClick}
                    className="px-4 py-2 text-sm font-medium bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                  >
                    회원가입
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialTab={modalTab}
      />
    </>
  );
}

