'use client';

import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

import styles from '../styles';
import { navVariants } from '../utils/motion';

const Navbar = ({ onLoginClick, onRegisterClick }) => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuLinks = [
  { title: 'О проекте', url: '#about' },
  { title: 'Новости', url: '#news' },
  { title: 'Мой GitHub', url: 'https://github.com/AlexeyZimin-75', external: true },
  { title: 'О разработчике', url: '/developer' },
];

  return (
    <>
      {/* Само навигационное меню */}
      <motion.nav
        variants={navVariants}
        initial="hidden"
        whileInView="show"
        className={`${styles.xPaddings} py-8 relative z-50`}
      >
        <div className="absolute w-[50%] inset-0 gradient-01" />
        <div className={`${styles.innerWidth} mx-auto flex justify-between items-center gap-8`}>

          {/* Иконка лупы теперь открывает меню */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="hidden sm:flex items-center justify-center w-[40px] h-[40px] rounded-full hover:bg-white/10 transition z-10"
          >
            <img
              src="/search.svg"
              alt="menu"
              className="w-[24px] h-[24px] object-contain"
            />
          </button>

          <h2 className="font-extrabold text-[24px] leading-[30.24px] text-white z-10">
            <Link to="/">Resource monitor</Link>
          </h2>

          <div className="flex items-center gap-4 z-10">
            {isAuthenticated ? (
              location.pathname === '/dashboard' ? (
                <button
                  onClick={logout}
                  className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 border border-white/10 rounded-full font-bold backdrop-blur-sm transition"
                >
                  Выйти
                </button>
              ) : (
                <Link to="/dashboard" className="bg-emerald-400 text-black px-6 py-2 rounded-full font-bold hover:bg-fuchsia-700 transition">
                  Панель
                </Link>
              )
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="text-white hover:text-emerald-400 transition"
                >
                  Войти
                </button>
                <button
                  onClick={onRegisterClick}
                  className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-emerald-400 transition"
                >
                  Регистрация
                </button>
              </>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Выдвигающееся боковое меню */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Темный фон-подложка, при клике на который меню закрывается */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />

            {/* Сама панель меню */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed top-0 left-0 w-[80%] md:w-[50%] lg:w-[40%] h-full bg-[#0c111b]/95 border-r border-white/10 shadow-2xl z-[101] flex flex-col p-10"
            >
              {/* Кнопка закрытия (крестик) */}
              <div className="flex justify-end w-full mb-10">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-[40px] h-[40px] rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Ссылки меню */}
              <div className="flex flex-col gap-8 mt-10">
                {menuLinks.map((link, index) => (
                  <motion.div
                    key={link.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                  >
                    {link.external ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white text-[32px] font-bold hover:text-emerald-400 transition"
                      >
                        {link.title}
                      </a>
                    ) : link.url.startsWith('/') ? (
                    <Link
                        to={link.url}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-white text-[32px] font-bold hover:text-emerald-400 transition">
                        {link.title}
                        </Link>
                        ) : (
                      <a
                        href={link.url}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-white text-[32px] font-bold hover:text-emerald-400 transition"
                      >
                        {link.title}
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Логотип или текст внизу меню */}
              <div className="mt-auto">
                <p className="text-white/30 text-sm">©2026 Resource Monitor. All rights reserved.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;