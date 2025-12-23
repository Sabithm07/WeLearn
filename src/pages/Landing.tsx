import React, { useState, useEffect } from 'react';
import { BookOpen, Briefcase, Users, Link2, Layers, Globe, ArrowRight, Zap, Award, TrendingUp, CheckCircle, Star, Shield, Lock } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

interface LandingProps {
  onNavigate: (path: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth <= 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const testimonials = [
    {
      name: 'Sarah Kim',
      role: 'Product Manager at Google',
      avatar: 'SK',
      rating: 5,
      text: 'WeConnect helped me land my dream job within 3 months. The integrated approach of learning and job hunting is truly unmatched.'
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer at Microsoft',
      avatar: 'MC',
      rating: 5,
      text: 'The skill-to-job matching is incredible. I knew exactly what to learn to get the position I wanted. Game changer!'
    },
    {
      name: 'Priya Patel',
      role: 'Data Scientist at Amazon',
      avatar: 'PP',
      rating: 5,
      text: 'Best platform for career growth. The quality of courses and direct connection to job opportunities saved me months of searching.'
    }
  ];

  const stats = [
    { number: 50000, label: 'Active Learners', suffix: '+', width: 85 },
    { number: 10000, label: 'Jobs Filled', suffix: '+', width: 92 },
    { number: 500, label: 'Partner Companies', suffix: '+', width: 78 },
    { number: 96, label: 'Success Rate', suffix: '%', width: 96 }
  ];

  const portals = [
    {
      id: 'welearn',
      icon: BookOpen,
      title: 'WeLearn',
      description: 'Discover and enroll in courses, earn degrees, and build your skills',
      stats: { courses: '2,340+', students: '50,000+', instructors: '850+' },
      color: '#34c759',
      path: '/welearn',
      buttonText: 'Explore courses'
    },
    {
      id: 'weemploy',
      icon: Briefcase,
      title: 'WeEmploy',
      description: 'Search jobs, see required skills, and get recommended courses',
      stats: { jobs: '5,000+', companies: '1,200+', placements: '15,000+' },
      color: '#ff9500',
      path: '/weemploy',
      buttonText: 'Browse jobs'
    },
    {
      id: 'weeducate',
      icon: Users,
      title: 'WeEducate',
      description: 'Create and manage courses, reach students, and build your presence',
      stats: { educators: '1,200+', courses: '8,000+', earnings: '$2.5M+' },
      color: '#0a84ff',
      path: '/weeducate',
      buttonText: 'Start teaching'
    },
  ];

  const features = [
    {
      icon: Link2,
      title: 'Find Jobs, Learn Skills',
      description: 'See what skills are needed for your dream job and find courses that teach them',
    },
    {
      icon: Layers,
      title: 'Everything in One Place',
      description: 'Learn, job hunt, and teach - all without switching between platforms',
    },
    {
      icon: Globe,
      title: 'Learn from Educators Worldwide',
      description: 'Access courses created by industry experts and educators',
    },
  ];

  const heroFeatures = [
    {
      icon: Zap,
      title: 'Instant Skill Matching',
      description: 'Jobs matched with courses in real-time'
    },
    {
      icon: Award,
      title: 'Verified Credentials',
      description: 'Industry-recognized certificates'
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Track your learning journey'
    }
  ];

  return (
    <div className="min-h-screen">
      <section style={{
        padding: isMobile ? '80px 20px' : '120px 40px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-30%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(10, 132, 255, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0,
          pointerEvents: 'none'
        }} />

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.2fr 0.8fr',
          gap: isMobile ? '40px' : '60px',
          alignItems: 'center'
        }} className="fade-in">
          <div>
            <h1 style={{
              fontSize: 'var(--font-size-5xl)',
              fontWeight: 'var(--font-weight-light)',
              letterSpacing: 'var(--tracking-tighter)',
              lineHeight: 'var(--line-height-tight)',
              marginBottom: 'var(--space-6)'
            }}>
              Learn skills that matter.
              <br />
              Land jobs that matter.
            </h1>
            <p style={{
              fontSize: 'var(--font-size-lg)',
              color: 'var(--color-text-secondary)',
              fontWeight: 'var(--font-weight-regular)',
              marginBottom: 'var(--space-8)',
              lineHeight: 'var(--line-height-relaxed)',
              maxWidth: '600px'
            }}>
              One platform. Three ways to grow. Connect learning, employment, and education in a seamless experience.
            </p>
            <div style={{
              display: 'flex',
              gap: 'var(--space-5)',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => onNavigate('/auth/signup')}
                className="btn btn-lg btn-primary"
              >
                Get started
              </button>
              <button
                onClick={() => onNavigate('/welearn')}
                className="btn btn-lg btn-secondary"
              >
                Explore
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {heroFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-level-2"
                  style={{
                    padding: '16px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                    transition: 'all 300ms ease',
                    cursor: 'default'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-glass-tertiary)';
                    e.currentTarget.style.borderColor = 'var(--color-accent-blue)';
                    e.currentTarget.style.boxShadow = 'var(--glow-blue)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--color-glass-secondary)';
                    e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div style={{
                    fontSize: '20px',
                    color: 'var(--color-accent-blue)',
                    flexShrink: 0
                  }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      marginBottom: '2px'
                    }}>
                      {feature.title}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: 'var(--color-text-tertiary)',
                      lineHeight: '1.5'
                    }}>
                      {feature.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section style={{
        padding: isMobile ? '40px 20px' : '60px 40px',
        borderTop: '1px solid var(--color-separator-primary)',
        borderBottom: '1px solid var(--color-separator-primary)',
        background: 'var(--color-bg-primary)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          gap: isMobile ? '16px' : '32px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            color: 'var(--color-text-secondary)',
            fontWeight: 500
          }}>
            <CheckCircle size={18} style={{ color: 'var(--color-accent-green)' }} />
            <span>1M+ Active Users</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            color: 'var(--color-text-secondary)',
            fontWeight: 500
          }}>
            <Star size={18} style={{ color: 'var(--color-accent-orange)' }} />
            <span>4.9/5 Rating</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            color: 'var(--color-text-secondary)',
            fontWeight: 500
          }}>
            <Award size={18} style={{ color: 'var(--color-accent-blue)' }} />
            <span>Top Platform 2024</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            color: 'var(--color-text-secondary)',
            fontWeight: 500
          }}>
            <Lock size={18} style={{ color: 'var(--color-accent-cyan)' }} />
            <span>100% Secure</span>
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '80px 20px' : '120px 40px', background: 'var(--color-bg-secondary)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
            <h2 style={{
              fontSize: 'var(--font-size-3xl)',
              fontWeight: 'var(--font-weight-regular)',
              letterSpacing: 'var(--tracking-tight)',
              marginBottom: 'var(--space-4)'
            }}>
              Three portals, one journey
            </h2>
            <p style={{
              fontSize: 'var(--font-size-md)',
              color: 'var(--color-text-secondary)',
              maxWidth: '700px',
              margin: '0 auto'
            }}>
              Choose your path and start growing today
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '32px'
          }} className="grid-3">
            {portals.map((portal, index) => {
              const Icon = portal.icon;
              return (
                <div
                  key={portal.id}
                  className="card fade-in"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    padding: '40px 32px'
                  }}
                  onClick={() => onNavigate(portal.path)}
                >
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '300px',
                    height: '300px',
                    background: `radial-gradient(circle, ${portal.color}15 0%, transparent 70%)`,
                    opacity: 0,
                    transition: 'opacity 350ms ease',
                    zIndex: 0,
                    pointerEvents: 'none'
                  }} className="card-glow" />

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '64px',
                    height: '64px',
                    margin: '0 auto var(--space-6)',
                    borderRadius: 'var(--radius-xl)',
                    backgroundColor: `${portal.color}15`,
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <Icon size={32} style={{ color: portal.color }} />
                  </div>

                  <h3 style={{
                    fontSize: 'var(--font-size-xl)',
                    fontWeight: 'var(--font-weight-semibold)',
                    marginBottom: 'var(--space-3)',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {portal.title}
                  </h3>

                  <p style={{
                    color: 'var(--color-text-secondary)',
                    marginBottom: 'var(--space-6)',
                    textAlign: 'center',
                    lineHeight: '1.6',
                    minHeight: '72px',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {portal.description}
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '16px',
                    paddingTop: 'var(--space-6)',
                    borderTop: `1px solid var(--color-separator-primary)`,
                    marginBottom: 'var(--space-6)',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {Object.entries(portal.stats).map(([key, value]) => (
                      <div key={key} style={{ textAlign: 'center' }}>
                        <div style={{
                          fontSize: 'var(--font-size-lg)',
                          fontWeight: 600,
                          color: portal.color,
                          marginBottom: '4px'
                        }}>
                          {value}
                        </div>
                        <div style={{
                          fontSize: 'var(--font-size-xs)',
                          color: 'var(--color-text-tertiary)',
                          textTransform: 'capitalize'
                        }}>
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      backgroundColor: portal.color,
                      position: 'relative',
                      zIndex: 1
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(portal.path);
                    }}
                  >
                    {portal.buttonText}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section style={{
        padding: isMobile ? '80px 20px' : '100px 40px',
        background: 'linear-gradient(135deg, var(--color-bg-primary), var(--color-bg-secondary))'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: '32px'
          }}>
            {stats.map((stat, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  padding: '32px',
                  background: 'var(--color-glass-level-2)',
                  border: '1px solid var(--color-border-primary)',
                  borderRadius: 'var(--radius-lg)',
                  textAlign: 'center',
                  transition: 'all 300ms ease'
                }}
                className="hover-lift"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(10, 132, 255, 0.3)';
                  e.currentTarget.style.boxShadow = 'var(--glow-blue)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  fontSize: '36px',
                  fontWeight: 600,
                  color: 'var(--color-accent-blue)'
                }}>
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </div>
                <div style={{
                  fontSize: '13px',
                  color: 'var(--color-text-secondary)',
                  fontWeight: 500
                }}>
                  {stat.label}
                </div>
                <div style={{
                  height: '6px',
                  background: 'var(--color-surface-3)',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${stat.width}%`,
                    background: 'linear-gradient(90deg, var(--color-accent-blue), var(--color-accent-cyan))',
                    borderRadius: '3px',
                    animation: 'stat-fill 2s ease-out forwards'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '80px 20px' : '120px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-regular)',
            letterSpacing: 'var(--tracking-tight)',
            textAlign: 'center',
            marginBottom: 'var(--space-16)'
          }} className="fade-in">
            Why WeConnect?
          </h2>

          <div className="grid-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  style={{ textAlign: 'center' }}
                  className="fade-in"
                >
                  <div style={{
                    width: '80px',
                    height: '80px',
                    margin: '0 auto var(--space-6)',
                    borderRadius: 'var(--radius-xl)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'var(--color-surface-2)',
                    border: '1px solid var(--color-border-primary)',
                    transition: 'all 300ms ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-surface-3)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-surface-2)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  >
                    <Icon size={36} style={{ color: 'var(--color-accent-blue)' }} />
                  </div>
                  <h3 style={{
                    fontSize: 'var(--font-size-xl)',
                    fontWeight: 'var(--font-weight-medium)',
                    marginBottom: 'var(--space-3)'
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: 'var(--font-size-base)',
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.6'
                  }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{
        padding: isMobile ? '80px 20px' : '120px 40px',
        background: 'var(--color-bg-primary)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            textAlign: 'center',
            marginBottom: 'var(--space-16)'
          }}>
            <h2 style={{
              fontSize: 'var(--font-size-3xl)',
              fontWeight: 'var(--font-weight-regular)',
              letterSpacing: 'var(--tracking-tight)',
              marginBottom: 'var(--space-4)'
            }}>
              Trusted by 50,000+ Learners Worldwide
            </h2>
            <p style={{
              fontSize: 'var(--font-size-md)',
              color: 'var(--color-text-secondary)',
              maxWidth: '700px',
              margin: '0 auto'
            }}>
              Real stories from real users who transformed their careers
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '32px'
          }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border-primary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  transition: 'all 350ms cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className="hover-lift"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md), var(--glow-blue)';
                  e.currentTarget.style.borderColor = 'rgba(10, 132, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                }}
              >
                <div style={{
                  fontSize: '14px',
                  letterSpacing: '2px',
                  color: 'var(--color-accent-orange)'
                }}>
                  {Array(testimonial.rating).fill('⭐').join('')}
                </div>
                <p style={{
                  fontSize: '15px',
                  color: 'var(--color-text-secondary)',
                  lineHeight: '1.8',
                  flexGrow: 1
                }}>
                  {testimonial.text}
                </p>
                <div style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--color-separator-primary)'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'linear-gradient(135deg, var(--color-accent-blue), var(--color-accent-cyan))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'white',
                    flexShrink: 0
                  }}>
                    {testimonial.avatar}
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}>
                    <div style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)'
                    }}>
                      {testimonial.name}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--color-text-tertiary)'
                    }}>
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '80px 20px' : '120px 40px', background: 'var(--color-bg-secondary)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }} className="fade-in">
          <h2 style={{
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-regular)',
            letterSpacing: 'var(--tracking-tight)',
            marginBottom: 'var(--space-6)'
          }}>
            Ready to get started?
          </h2>
          <p style={{
            fontSize: 'var(--font-size-lg)',
            color: 'var(--color-text-secondary)',
            marginBottom: 'var(--space-12)',
            lineHeight: 'var(--line-height-relaxed)'
          }}>
            Join thousands of learners, job seekers, and educators
          </p>

          <div style={{
            display: 'flex',
            gap: 'var(--space-5)',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => onNavigate('/auth/signup')}
              className="btn btn-lg btn-primary"
            >
              Sign up now
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => onNavigate('/welearn')}
              className="btn btn-lg btn-secondary"
            >
              Explore as guest
            </button>
          </div>
        </div>
      </section>

      <footer style={{
        padding: isMobile ? 'var(--space-12) 20px var(--space-8)' : 'var(--space-16) 40px var(--space-12)',
        borderTop: '1px solid var(--color-separator-primary)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)',
            gap: isMobile ? 'var(--space-8)' : 'var(--space-12)',
            marginBottom: 'var(--space-12)'
          }} className="grid-2">
            <div>
              <h4 style={{
                fontSize: 'var(--font-size-lg)',
                fontWeight: 'var(--font-weight-semibold)',
                marginBottom: 'var(--space-4)',
                background: 'linear-gradient(135deg, var(--color-accent-blue), var(--color-accent-cyan))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                WeConnect
              </h4>
              <p style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
                lineHeight: '1.6',
                maxWidth: '300px',
                marginBottom: 'var(--space-4)'
              }}>
                Your complete learning-to-employment journey. Connect skills with opportunities.
              </p>
              <div style={{
                display: 'flex',
                gap: '12px',
                flexDirection: 'column',
                marginTop: 'var(--space-4)'
              }}>
                <a
                  href="#"
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-blue)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                  Twitter
                </a>
                <a
                  href="#"
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-blue)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-blue)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                  GitHub
                </a>
              </div>
            </div>

            <div>
              <h4 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-medium)',
                marginBottom: 'var(--space-4)'
              }}>
                Platform
              </h4>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ marginBottom: 'var(--space-2)' }}>
                  <button
                    onClick={() => onNavigate('/welearn')}
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-secondary)',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'color 200ms ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                  >
                    WeLearn
                  </button>
                </li>
                <li style={{ marginBottom: 'var(--space-2)' }}>
                  <button
                    onClick={() => onNavigate('/weemploy')}
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-secondary)',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'color 200ms ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                  >
                    WeEmploy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate('/weeducate')}
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-secondary)',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'color 200ms ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                  >
                    WeEducate
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-medium)',
                marginBottom: 'var(--space-4)'
              }}>
                Company
              </h4>
              <ul style={{ listStyle: 'none' }}>
                <li style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-2)'
                }}>
                  About
                </li>
                <li style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-2)'
                }}>
                  Careers
                </li>
                <li style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)'
                }}>
                  Contact
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-medium)',
                marginBottom: 'var(--space-4)'
              }}>
                Legal
              </h4>
              <ul style={{ listStyle: 'none' }}>
                <li style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-2)'
                }}>
                  Privacy
                </li>
                <li style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-2)'
                }}>
                  Terms
                </li>
                <li style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)'
                }}>
                  Security
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-medium)',
                marginBottom: 'var(--space-4)'
              }}>
                Stay Updated
              </h4>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: 'var(--space-4)'
              }}>
                <input
                  type="email"
                  placeholder="Your email"
                  style={{
                    padding: '10px 14px',
                    border: '1px solid var(--color-border-primary)',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-surface-1)',
                    color: 'var(--color-text-primary)',
                    fontSize: 'var(--font-size-sm)',
                    fontFamily: 'var(--font-system)',
                    width: '100%',
                    transition: 'all 200ms ease'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-accent-blue)';
                    e.currentTarget.style.boxShadow = 'var(--glow-blue)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-border-primary)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <button
                  className="btn btn-sm"
                  style={{
                    background: 'var(--color-accent-blue)',
                    color: 'white',
                    border: 'none',
                    padding: '10px 18px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 200ms ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-accent-cyan)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--color-accent-blue)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  Subscribe
                </button>
              </div>
              <p style={{
                fontSize: '11px',
                color: 'var(--color-text-tertiary)',
                lineHeight: '1.5'
              }}>
                Get the latest updates and news
              </p>
            </div>
          </div>

          <div style={{
            textAlign: 'center',
            paddingTop: 'var(--space-8)',
            borderTop: '1px solid var(--color-separator-primary)',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-tertiary)'
          }}>
            <p>© 2025 WeConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
