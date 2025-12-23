import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { Menu, X, Sun, Moon, BookOpen, Briefcase, Users, User, LogOut, Settings, HelpCircle, Bell, Search } from 'lucide-react';

interface NavbarProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPath }) => {
  const { user, profile, currentPortal, setCurrentPortal, theme, language, toggleTheme, toggleLanguage, signOut } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [unreadNotifications] = useState(3);

  const portals = [
    { id: 'welearn' as const, name: 'WeLearn', icon: BookOpen, color: '#34c759' },
    { id: 'weemploy' as const, name: 'WeEmploy', icon: Briefcase, color: '#ff9500' },
    { id: 'weeducate' as const, name: 'WeEducate', icon: Users, color: '#0a84ff' },
  ];

  const handlePortalClick = (portalId: typeof currentPortal) => {
    setCurrentPortal(portalId);
    onNavigate(`/${portalId}`);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    onNavigate('/');
    setMobileMenuOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
    setProfileMenuOpen(false);
    onNavigate('/');
  };

  const getPortalColor = () => {
    const portal = portals.find(p => p.id === currentPortal);
    return portal?.color || '#34c759';
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: 'linear-gradient(180deg, rgba(12, 12, 12, 0.95) 0%, rgba(8, 8, 8, 0.9) 100%)',
      backdropFilter: 'blur(30px)',
      WebkitBackdropFilter: 'blur(30px)',
      borderBottom: '1px solid var(--color-separator-enhanced)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: isMobile ? '12px 16px' : '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: isMobile ? '16px' : '48px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '16px' : '32px' }}>
          <button
            onClick={handleLogoClick}
            style={{
              fontSize: isMobile ? '16px' : '18px',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, var(--color-accent-blue), var(--color-accent-cyan))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 300ms ease',
              padding: 0
            }}
            onMouseEnter={(e) => !isMobile && (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => !isMobile && (e.currentTarget.style.transform = 'scale(1)')}
          >
            WeConnect
          </button>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }} className="hidden lg:flex">
            {portals.map((portal) => {
              const Icon = portal.icon;
              const isActive = currentPortal === portal.id;
              return (
                <button
                  key={portal.id}
                  onClick={() => handlePortalClick(portal.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '13px',
                    fontWeight: 500,
                    color: isActive ? portal.color : 'var(--color-text-secondary)',
                    background: isActive
                      ? `linear-gradient(135deg, ${portal.color}1A, ${portal.color}0D)`
                      : 'transparent',
                    border: `1px solid ${isActive ? `${portal.color}4D` : 'transparent'}`,
                    cursor: 'pointer',
                    transition: 'all 250ms cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: isActive ? `0 0 20px ${portal.color}1A` : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'var(--color-text-primary)';
                      e.currentTarget.style.background = 'var(--color-glass-secondary)';
                      e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'var(--color-text-secondary)';
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'transparent';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <Icon size={16} />
                  <span>{portal.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1, maxWidth: '400px' }} className="hidden lg:block">
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-tertiary)',
              pointerEvents: 'none'
            }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses, jobs, educators..."
              style={{
                width: '100%',
                padding: '10px 16px 10px 40px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border-primary)',
                background: 'var(--color-surface-1)',
                color: 'var(--color-text-primary)',
                fontSize: '13px',
                transition: 'all 250ms ease',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.currentTarget.style.background = 'var(--color-surface-0)';
                e.currentTarget.style.borderColor = 'var(--color-accent-blue)';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(10, 132, 255, 0.15), inset 0 0 0 1px rgba(10, 132, 255, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.background = 'var(--color-surface-1)';
                e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  padding: '4px',
                  background: 'none',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  color: 'var(--color-text-tertiary)',
                  transition: 'all 200ms ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-glass-secondary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'none';
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '16px' }}>
          <button
            onClick={toggleLanguage}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-primary)',
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              transition: 'all 250ms ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
              fontWeight: 600
            }}
            className="hidden sm:flex"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-glass-secondary)';
              e.currentTarget.style.borderColor = 'var(--color-border-secondary)';
              e.currentTarget.style.color = 'var(--color-text-primary)';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'var(--color-border-primary)';
              e.currentTarget.style.color = 'var(--color-text-secondary)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {language === 'en' ? 'EN' : 'عر'}
          </button>

          <button
            onClick={toggleTheme}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-primary)',
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              transition: 'all 250ms ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            className="hidden sm:flex"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-glass-secondary)';
              e.currentTarget.style.borderColor = 'var(--color-border-secondary)';
              e.currentTarget.style.color = 'var(--color-text-primary)';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'var(--color-border-primary)';
              e.currentTarget.style.color = 'var(--color-text-secondary)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user && (
            <button
              onClick={() => onNavigate('/notifications')}
              style={{
                position: 'relative',
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border-primary)',
                background: 'transparent',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
                transition: 'all 250ms ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-glass-secondary)';
                e.currentTarget.style.borderColor = 'var(--color-border-secondary)';
                e.currentTarget.style.color = 'var(--color-text-primary)';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                e.currentTarget.style.color = 'var(--color-text-secondary)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <Bell size={18} />
              {unreadNotifications > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  width: '16px',
                  height: '16px',
                  background: 'var(--color-error)',
                  borderRadius: '50%',
                  fontSize: '10px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}>
                  {unreadNotifications}
                </span>
              )}
            </button>
          )}

          {user && profile ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-glass-primary)',
                  border: '1px solid var(--color-border-primary)',
                  cursor: 'pointer',
                  transition: 'all 250ms ease',
                  color: 'var(--color-text-primary)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-glass-secondary)';
                  e.currentTarget.style.borderColor = 'var(--color-border-secondary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--color-glass-primary)';
                  e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(135deg, var(--color-accent-blue), var(--color-accent-cyan))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}>
                  {profile.avatar}
                </div>
                <span style={{
                  fontSize: '13px',
                  fontWeight: 500
                }} className="hidden sm:block">
                  {profile.name}
                </span>
              </button>

              {profileMenuOpen && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 8px)',
                  width: '240px',
                  background: 'var(--color-glass-tertiary)',
                  backdropFilter: 'blur(30px)',
                  WebkitBackdropFilter: 'blur(30px)',
                  border: '1px solid var(--color-border-primary)',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 1000
                }}>
                  <div style={{
                    padding: '16px',
                    borderBottom: '1px solid var(--color-separator-primary)'
                  }}>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      marginBottom: '4px'
                    }}>
                      {profile.name}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: 'var(--color-text-tertiary)'
                    }}>
                      {user.email}
                    </div>
                  </div>

                  <div style={{ padding: '8px 0' }}>
                    <button
                      onClick={() => {
                        onNavigate('/dashboard');
                        setProfileMenuOpen(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-text-primary)',
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '13px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-glass-secondary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'none';
                      }}
                    >
                      <User size={18} />
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('/settings');
                        setProfileMenuOpen(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-text-primary)',
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '13px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-glass-secondary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'none';
                      }}
                    >
                      <Settings size={18} />
                      <span>Settings</span>
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('/help');
                        setProfileMenuOpen(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-text-primary)',
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '13px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-glass-secondary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'none';
                      }}
                    >
                      <HelpCircle size={18} />
                      <span>Help</span>
                    </button>
                  </div>

                  <div style={{ borderTop: '1px solid var(--color-separator-primary)' }}>
                    <button
                      onClick={handleSignOut}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        textAlign: 'left',
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-error)',
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '13px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'var(--color-glass-secondary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'none';
                      }}
                    >
                      <LogOut size={18} />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="hidden sm:flex">
              <button
                onClick={() => onNavigate('/auth/login')}
                className="btn btn-ghost"
              >
                Login
              </button>
              <button
                onClick={() => onNavigate('/auth/signup')}
                className="btn btn-primary"
              >
                Sign up
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-primary)',
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              transition: 'all 250ms ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            className="lg:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--color-glass-tertiary)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          borderTop: '1px solid var(--color-separator-primary)',
          borderBottom: '1px solid var(--color-separator-primary)',
          boxShadow: 'var(--shadow-md)'
        }} className="lg:hidden">
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: isMobile ? '12px 16px' : '16px 32px'
          }}>
            <div style={{ marginBottom: '16px' }}>
              {portals.map((portal) => {
                const Icon = portal.icon;
                return (
                  <button
                    key={portal.id}
                    onClick={() => handlePortalClick(portal.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      background: currentPortal === portal.id ? 'var(--color-glass-secondary)' : 'transparent',
                      border: 'none',
                      color: currentPortal === portal.id ? portal.color : 'var(--color-text-primary)',
                      cursor: 'pointer',
                      transition: 'all 200ms ease',
                      marginBottom: '8px'
                    }}
                  >
                    <Icon size={20} />
                    <span>{portal.name}</span>
                  </button>
                );
              })}
            </div>

            {!user && (
              <div style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--color-separator-primary)'
              }}>
                <button
                  onClick={() => {
                    onNavigate('/auth/login');
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    width: '100%',
                    marginBottom: '8px'
                  }}
                  className="btn btn-ghost"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    onNavigate('/auth/signup');
                    setMobileMenuOpen(false);
                  }}
                  style={{ width: '100%' }}
                  className="btn btn-primary"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
