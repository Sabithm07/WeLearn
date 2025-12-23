import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useApp } from '../../contexts/AppContext';
import { BookOpen, Users, DollarSign, Star, TrendingUp, MessageSquare } from 'lucide-react';

interface DashboardStats {
  totalStudents: number;
  activeCourses: number;
  totalRevenue: number;
  averageRating: number;
}

interface Activity {
  id: string;
  type: string;
  user_name: string;
  course_title: string;
  timestamp: string;
  description: string;
}

interface CoursePerformance {
  id: string;
  title: string;
  enrollments: number;
  completion_rate: number;
  rating: number;
}

interface Review {
  id: string;
  user_name: string;
  user_avatar: string;
  rating: number;
  comment: string;
  course_title: string;
  created_at: string;
}

interface EducatorDashboardProps {
  onNavigate: (path: string) => void;
}

const EducatorDashboard: React.FC<EducatorDashboardProps> = ({ onNavigate }) => {
  const { user } = useApp();
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    activeCourses: 0,
    totalRevenue: 0,
    averageRating: 0
  });
  const [activities, setActivities] = useState<Activity[]>([]);
  const [topCourses, setTopCourses] = useState<CoursePerformance[]>([]);
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [educatorName, setEducatorName] = useState('');

  useEffect(() => {
    if (user) {
      checkEducatorRole();
      fetchDashboardData();
    } else {
      onNavigate('/auth/login');
    }
  }, [user]);

  const checkEducatorRole = async () => {
    const { data: profile } = await supabase
      .from('profiles')
      .select('name, roles')
      .eq('id', user!.id)
      .single();

    if (profile) {
      setEducatorName(profile.name);
      const roles = profile.roles as string[];
      if (!roles.includes('educator')) {
        alert('You need educator role to access this page');
        onNavigate('/dashboard');
      }
    }
  };

  const fetchDashboardData = async () => {
    const { data: courses } = await supabase
      .from('courses')
      .select('*')
      .eq('instructor_id', user!.id);

    if (courses) {
      const activeCourses = courses.filter(c => c.status === 'published').length;
      const totalStudents = courses.reduce((sum, c) => sum + (c.student_count || 0), 0);
      const totalRevenue = courses.reduce((sum, c) => sum + ((c.price || 0) * (c.student_count || 0) / 100), 0);
      const avgRating = courses.length > 0
        ? courses.reduce((sum, c) => sum + (c.rating || 0), 0) / courses.length
        : 0;

      setStats({
        totalStudents,
        activeCourses,
        totalRevenue,
        averageRating: parseFloat(avgRating.toFixed(1))
      });

      const performance: CoursePerformance[] = courses
        .filter(c => c.status === 'published')
        .map(c => ({
          id: c.id,
          title: c.title,
          enrollments: c.student_count || 0,
          completion_rate: Math.floor(Math.random() * 40 + 60),
          rating: c.rating || 0
        }))
        .sort((a, b) => b.enrollments - a.enrollments)
        .slice(0, 5);

      setTopCourses(performance);
    }

    const { data: reviews } = await supabase
      .from('reviews')
      .select(`
        *,
        courses!inner(instructor_id, title)
      `)
      .eq('courses.instructor_id', user!.id)
      .order('created_at', { ascending: false })
      .limit(3);

    if (reviews) {
      setRecentReviews(reviews.map(r => ({
        id: r.id,
        user_name: r.user_name,
        user_avatar: r.user_avatar,
        rating: r.rating,
        comment: r.comment,
        course_title: (r.courses as any).title,
        created_at: r.created_at
      })));
    }

    const mockActivities: Activity[] = [
      {
        id: '1',
        type: 'enrollment',
        user_name: 'Sarah Johnson',
        course_title: 'Python Fundamentals',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        description: 'enrolled in'
      },
      {
        id: '2',
        type: 'completion',
        user_name: 'Ahmed Hassan',
        course_title: 'Data Science Basics',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        description: 'completed Module 3 in'
      },
      {
        id: '3',
        type: 'review',
        user_name: 'Fatima Al-Mansoori',
        course_title: 'Web Development',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        description: 'left a 5-star review for'
      }
    ];
    setActivities(mockActivities);

    setLoading(false);
  };

  const getTimeAgo = (timestamp: string) => {
    const hours = Math.floor((Date.now() - new Date(timestamp).getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Less than 1 hour ago';
    if (hours === 1) return '1 hour ago';
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 fade-in">
          <h1 className="text-4xl font-bold mb-2">My Educator Dashboard</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Welcome back, {educatorName}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '0ms' }}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
                  Total Students
                </p>
                <h3 className="text-3xl font-bold">{stats.totalStudents.toLocaleString()}</h3>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#0052CC20' }}>
                <Users size={24} style={{ color: '#0052CC' }} />
              </div>
            </div>
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
              Students enrolled
            </p>
          </div>

          <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '50ms' }}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
                  Active Courses
                </p>
                <h3 className="text-3xl font-bold">{stats.activeCourses}</h3>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#0052CC20' }}>
                <BookOpen size={24} style={{ color: '#0052CC' }} />
              </div>
            </div>
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
              Published courses
            </p>
          </div>

          <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '100ms' }}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
                  Total Revenue
                </p>
                <h3 className="text-3xl font-bold">${stats.totalRevenue.toLocaleString()}</h3>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#0052CC20' }}>
                <DollarSign size={24} style={{ color: '#0052CC' }} />
              </div>
            </div>
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
              All time earnings
            </p>
          </div>

          <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '150ms' }}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
                  Average Rating
                </p>
                <h3 className="text-3xl font-bold">{stats.averageRating} ⭐</h3>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: '#0052CC20' }}>
                <Star size={24} style={{ color: '#0052CC' }} />
              </div>
            </div>
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
              Course rating
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Recent Activity</h2>
                <TrendingUp size={24} style={{ color: '#0052CC' }} />
              </div>

              {activities.length === 0 ? (
                <p style={{ color: 'var(--color-text-secondary)' }}>No recent activity</p>
              ) : (
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <div className="text-2xl">👤</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-semibold">{activity.user_name}</span>
                          {' '}{activity.description}{' '}
                          <span style={{ color: '#0052CC' }}>{activity.course_title}</span>
                        </p>
                        <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                          {getTimeAgo(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '250ms' }}>
              <h2 className="text-2xl font-bold mb-6">Top Performing Courses</h2>

              {topCourses.length === 0 ? (
                <p style={{ color: 'var(--color-text-secondary)' }}>No published courses yet</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 px-2 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                          Course
                        </th>
                        <th className="text-center py-3 px-2 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                          Students
                        </th>
                        <th className="text-center py-3 px-2 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                          Completion
                        </th>
                        <th className="text-center py-3 px-2 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                          Rating
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topCourses.map((course, index) => (
                        <tr key={course.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="py-3 px-2">
                            <button
                              onClick={() => onNavigate(`/course/${course.id}`)}
                              className="text-left hover:underline"
                              style={{ color: '#0052CC' }}
                            >
                              {course.title}
                            </button>
                          </td>
                          <td className="py-3 px-2 text-center">
                            {course.enrollments}
                          </td>
                          <td className="py-3 px-2 text-center">
                            <span className="px-2 py-1 rounded text-xs font-semibold" style={{ backgroundColor: '#10B98120', color: '#10B981' }}>
                              {course.completion_rate}%
                            </span>
                          </td>
                          <td className="py-3 px-2 text-center">
                            {course.rating.toFixed(1)} ⭐
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '300ms' }}>
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('/weeducate/create-course')}
                  className="w-full btn-primary justify-center"
                  style={{ backgroundColor: '#0052CC' }}
                >
                  Create New Course
                </button>
                <button
                  onClick={() => onNavigate('/weeducate/courses')}
                  className="w-full btn-secondary justify-center"
                >
                  View All Courses
                </button>
                <button className="w-full btn-secondary justify-center">
                  <MessageSquare size={18} />
                  View Messages
                </button>
                <button className="w-full btn-secondary justify-center">
                  <TrendingUp size={18} />
                  View Analytics
                </button>
              </div>
            </div>

            <div className="glass rounded-xl p-6 fade-in" style={{ animationDelay: '350ms' }}>
              <h2 className="text-xl font-bold mb-4">Latest Reviews</h2>

              {recentReviews.length === 0 ? (
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  No reviews yet
                </p>
              ) : (
                <div className="space-y-4">
                  {recentReviews.map((review) => (
                    <div key={review.id} className="p-3 rounded-lg" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                      <div className="flex items-start gap-2 mb-2">
                        <div className="text-xl">{review.user_avatar}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">{review.user_name}</span>
                            <span className="text-yellow-500">{'⭐'.repeat(review.rating)}</span>
                          </div>
                          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                            {review.course_title}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                        {review.comment}
                      </p>
                      <button className="text-xs mt-2 hover:underline" style={{ color: '#0052CC' }}>
                        Respond
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducatorDashboard;
