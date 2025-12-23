import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useApp } from '../contexts/AppContext';
import {
  BookOpen,
  Briefcase,
  Award,
  TrendingUp,
  Users,
  Target,
  Plus,
  ExternalLink,
  CheckCircle2,
  Circle
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (path: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user, profile } = useApp();
  const [stats, setStats] = useState({
    enrolledCourses: 3,
    completedCourses: 1,
    applications: 15,
    savedJobs: 8,
    appliedStatus: { applied: 8, reviewing: 4, interview: 2, rejected: 1 },
    publishedCourses: 8,
    totalStudents: 5240,
    monthRevenue: 4500,
  });

  const [enrolledCourses] = useState([
    { id: 1, name: 'Python for Data Science', progress: 75 },
    { id: 2, name: 'React & TypeScript Mastery', progress: 45 },
    { id: 3, name: 'SQL Database Design', progress: 20 }
  ]);

  const [savedJobs] = useState([
    { id: 1, title: 'Frontend Developer', company: 'Tech Corp', match: 85 },
    { id: 2, title: 'Full Stack Engineer', company: 'StartupXYZ', match: 72 },
    { id: 3, title: 'Software Developer', company: 'Digital Inc', match: 90 }
  ]);

  const [skills] = useState(['Python', 'JavaScript', 'Data Analysis', 'React', 'SQL']);

  const [goals, setGoals] = useState([
    { id: 1, text: 'Complete Python course', completed: true },
    { id: 2, text: 'Get SQL certification', completed: false },
    { id: 3, text: 'Apply to 10 jobs this month', completed: false }
  ]);

  const getCurrentDate = () => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return new Date().toLocaleDateString('en-US', options);
  };

  const toggleGoal = (goalId: number) => {
    setGoals(goals.map(goal =>
      goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  if (!user) {
    onNavigate('/auth/login');
    return null;
  }

  const firstName = profile?.name?.split(' ')[0] || 'User';
  const isEducator = profile?.roles?.includes('educator');

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 fade-in">
          <h1 style={{
            fontSize: 'var(--font-size-4xl)',
            fontWeight: 'var(--font-weight-light)',
            letterSpacing: 'var(--tracking-tight)',
            marginBottom: 'var(--space-3)'
          }}>
            Welcome, {firstName}
          </h1>
          <p style={{
            fontSize: 'var(--font-size-lg)',
            color: 'var(--color-text-secondary)',
            marginBottom: 'var(--space-2)',
            fontWeight: 'var(--font-weight-regular)'
          }}>
            Your learning and employment activity
          </p>
          <p style={{
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-tertiary)',
            fontWeight: 'var(--font-weight-regular)'
          }}>
            {getCurrentDate()}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="space-y-8">
            <div className="glass p-8 fade-in">
              <div className="flex items-center justify-between mb-6">
                <h3 style={{
                  fontSize: 'var(--font-size-xl)',
                  fontWeight: 'var(--font-weight-medium)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)'
                }}>
                  <BookOpen size={20} style={{ color: '#059669' }} />
                  Currently Learning
                </h3>
                <span style={{
                  fontSize: 'var(--font-size-sm)',
                  color: '#059669',
                  fontWeight: 'var(--font-weight-medium)'
                }}>
                  {enrolledCourses.length} courses
                </span>
              </div>

              <div className="space-y-4 mb-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-semibold">{course.name}</div>
                      <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                        {course.progress}%
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${course.progress}%`, backgroundColor: '#1f7135' }}
                      />
                    </div>
                    <button className="btn-secondary text-xs py-1 px-3">
                      Continue
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('/welearn/my-learning')}
                className="text-sm hover:underline"
                style={{ color: '#1f7135' }}
              >
                View all courses →
              </button>
            </div>

            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '50ms' }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Briefcase size={24} style={{ color: '#D4AF37' }} />
                  Saved Jobs
                </h2>
                <span className="text-sm font-semibold" style={{ color: '#D4AF37' }}>
                  {savedJobs.length} jobs
                </span>
              </div>

              <div className="space-y-3 mb-4">
                {savedJobs.map((job) => (
                  <div key={job.id} className="p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="text-sm font-semibold mb-1">{job.title}</div>
                    <div className="text-xs mb-2" style={{ color: 'var(--color-text-tertiary)' }}>
                      {job.company}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#1f713520', color: '#1f7135' }}>
                        {job.match}% match
                      </span>
                      <button className="btn-secondary text-xs py-1 px-3">
                        Apply now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('/weemploy/saved')}
                className="text-sm hover:underline"
                style={{ color: '#D4AF37' }}
              >
                View all jobs →
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '100ms' }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Award size={24} style={{ color: 'var(--color-portal-accent)' }} />
                Your Skills
              </h2>

              <div className="flex flex-wrap gap-2 mb-4">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{ backgroundColor: '#1f713520', color: '#1f7135' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="space-y-2">
                <button className="btn-secondary text-sm w-full justify-center">
                  <Plus size={16} />
                  Add more skills
                </button>
                <button
                  className="text-sm hover:underline w-full"
                  style={{ color: 'var(--color-portal-accent)' }}
                >
                  View skill recommendations →
                </button>
              </div>
            </div>

            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '150ms' }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <TrendingUp size={24} style={{ color: '#D4AF37' }} />
                  Job Applications
                </h2>
                <span className="text-sm font-semibold" style={{ color: '#D4AF37' }}>
                  {stats.applications} total
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between p-2 rounded-lg" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                  <span className="text-sm">Applied</span>
                  <span className="font-bold">{stats.appliedStatus.applied}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                  <span className="text-sm">Reviewing</span>
                  <span className="font-bold">{stats.appliedStatus.reviewing}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                  <span className="text-sm">Interview</span>
                  <span className="font-bold" style={{ color: '#10B981' }}>{stats.appliedStatus.interview}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                  <span className="text-sm">Rejected</span>
                  <span className="font-bold" style={{ color: '#EF4444' }}>{stats.appliedStatus.rejected}</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/weemploy/applications')}
                className="btn-secondary text-sm w-full justify-center"
              >
                View applications
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {isEducator && (
              <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '200ms' }}>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Users size={24} style={{ color: '#0052CC' }} />
                  My Courses
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-3 rounded-lg text-center" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                    <div className="text-2xl font-bold">{stats.publishedCourses}</div>
                    <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Published</div>
                  </div>
                  <div className="p-3 rounded-lg text-center" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                    <div className="text-2xl font-bold">{stats.totalStudents.toLocaleString()}</div>
                    <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Students</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg mb-4" style={{ backgroundColor: '#0052CC20', border: '1px solid #0052CC40' }}>
                  <div className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>This month revenue</div>
                  <div className="text-3xl font-bold" style={{ color: '#0052CC' }}>
                    ${stats.monthRevenue.toLocaleString()}
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => onNavigate('/weeducate/manage')}
                    className="btn-secondary text-sm w-full justify-center"
                  >
                    Manage courses
                  </button>
                  <button
                    onClick={() => onNavigate('/weeducate/create')}
                    className="btn-primary text-sm w-full justify-center"
                    style={{ backgroundColor: '#0052CC' }}
                  >
                    <Plus size={16} />
                    Create new course
                  </button>
                </div>
              </div>
            )}

            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '250ms' }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Target size={24} style={{ color: 'var(--color-portal-accent)' }} />
                Learning Goals
              </h2>

              <div className="space-y-3 mb-4">
                {goals.map((goal) => (
                  <label
                    key={goal.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      onChange={() => toggleGoal(goal.id)}
                      className="mt-1 accent-green-500"
                    />
                    <div className="flex-1">
                      <span className={goal.completed ? 'line-through opacity-60' : ''}>
                        {goal.text}
                      </span>
                      <div className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                        {goal.completed ? (
                          <span style={{ color: '#10B981' }}>✓ Completed</span>
                        ) : (
                          <span>In progress</span>
                        )}
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <button className="btn-secondary text-sm w-full justify-center">
                <Plus size={16} />
                Add goal
              </button>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6 fade-in">
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => onNavigate('/welearn')}
              className="p-4 rounded-lg hover:bg-white/10 transition-colors text-left group"
            >
              <BookOpen size={24} className="mb-2" style={{ color: '#1f7135' }} />
              <div className="font-semibold mb-1 group-hover:underline">Browse more courses</div>
              <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                Explore learning opportunities
              </div>
            </button>

            <button
              onClick={() => onNavigate('/weemploy')}
              className="p-4 rounded-lg hover:bg-white/10 transition-colors text-left group"
            >
              <Briefcase size={24} className="mb-2" style={{ color: '#D4AF37' }} />
              <div className="font-semibold mb-1 group-hover:underline">Search jobs</div>
              <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                Find your next opportunity
              </div>
            </button>

            <button
              onClick={() => onNavigate('/analytics')}
              className="p-4 rounded-lg hover:bg-white/10 transition-colors text-left group"
            >
              <TrendingUp size={24} className="mb-2" style={{ color: 'var(--color-portal-accent)' }} />
              <div className="font-semibold mb-1 group-hover:underline">View analytics</div>
              <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                Track your progress
              </div>
            </button>

            <button
              onClick={() => onNavigate('/help')}
              className="p-4 rounded-lg hover:bg-white/10 transition-colors text-left group"
            >
              <ExternalLink size={24} className="mb-2" style={{ color: 'var(--color-portal-accent)' }} />
              <div className="font-semibold mb-1 group-hover:underline">Help center</div>
              <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                Get support and answers
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
