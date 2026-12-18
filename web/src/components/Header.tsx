import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from '../contexts/TranslationContext';
import { useStore } from '../contexts/StoreContext';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Menu, X, ShoppingCart, User, Settings, LogOut, Palette, Globe, HelpCircle } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useTranslation();
  const { settings } = useStore();
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const languages = [
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
  ];

  const currentLanguage = languages.find(lang => lang.code === language);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            {settings.storeLogo ? (
              <img src={settings.storeLogo} alt={settings.storeName} className="w-8 h-8 rounded-lg" />
            ) : (
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">{settings.storeName.charAt(0)}</span>
              </div>
            )}
            <span className="text-xl font-bold text-text">{settings.storeName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-text hover:text-primary transition-colors">
              {t('header.home')}
            </Link>
            <Link to="/products" className="text-text hover:text-primary transition-colors">
              Produtos
            </Link>
            <Link to="/about" className="text-text hover:text-primary transition-colors">
              {t('header.about')}
            </Link>
            <Link to="/support" className="text-text hover:text-primary transition-colors">
              {t('support.title')}
            </Link>
            {user?.isAdmin && (
              <Link to="/admin" className="text-accent hover:text-accent/80 transition-colors">
                {t('header.admin')}
              </Link>
            )}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="p-2 rounded-lg bg-surface-hover hover:bg-border transition-colors flex items-center space-x-1"
                title="Alterar idioma"
              >
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-sm">{currentLanguage?.flag}</span>
              </button>
              
              {showLanguageMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-lg z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setShowLanguageMenu(false);
                      }}
                      className={`flex items-center space-x-3 w-full px-4 py-2 text-sm hover:bg-surface-hover transition-colors ${
                        language === lang.code ? 'text-primary' : 'text-text'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-surface-hover hover:bg-border transition-colors"
              title="Alterar tema"
            >
              <Palette className="w-5 h-5 text-primary" />
            </button>

            {/* Cart */}
            <Link 
              to="/cart" 
              className="relative p-2 rounded-lg bg-surface-hover hover:bg-border transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-text" />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-lg bg-surface-hover hover:bg-border transition-colors">
                  <User className="w-5 h-5 text-text" />
                  <span className="hidden sm:block text-sm text-text">{user.name}</span>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/profile"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-text hover:bg-surface-hover transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    <span>{t('header.profile')}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-error hover:bg-surface-hover transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('header.logout')}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm text-text hover:text-primary transition-colors"
                >
                  {t('header.login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {t('header.register')}
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-surface-hover hover:bg-border transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-text" />
              ) : (
                <Menu className="w-5 h-5 text-text" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-2">
              <Link
                to="/"
                className="block px-3 py-2 text-text hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('header.home')}
              </Link>
              <Link
                to="/products"
                className="block px-3 py-2 text-text hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Produtos
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 text-text hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('header.about')}
              </Link>
              <Link
                to="/support"
                className="block px-3 py-2 text-text hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('support.title')}
              </Link>
              {user?.isAdmin && (
                <Link
                  to="/admin"
                  className="block px-3 py-2 text-accent hover:text-accent/80 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('header.admin')}
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;