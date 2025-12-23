import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useApp } from '../../contexts/AppContext';
import { BookOpen, Award, Heart, X, Download, Star, Clock } from 'lucide-react';

interface EnrolledCourse {
  id: string;
  course_id: string;
  progress: number;
  current_module: number;
  completed: boolean;
  completed_at: string | null;
  enrolled_at: string;
  courses: {
    id: string;
    title: string;
    instructor_name: string;
    price: number;
    rating: number;
    duration: string;
    modules: any[];
  };
}

interface SavedCourse {
  id: string;
  course_id: string;
  courses: {
    id: string;
    title: string;
    instructor_name: string;
    price: number;
    rating: number;
    duration: string;
  };
}

interface MyLearningProps {
  onNavigate: (path: string) => void;
}

const MyLearning: React.FC<MyLearningProps> = ({ onNavigate }) => {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'enrolled' | 'completed' | 'saved'>('enrolled');
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);
  const [completedCourses, setCompletedCourses] = useState<EnrolledCourse[]>([]);
  const [savedCourses, setSavedCourses] = useState<SavedCourse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserCourses();
    } else {
      onNavigate('/auth/login');
    }
  }, [user]);

  const fetchUserCourses = async () => {
    const { data: enrollmentData } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses (
          id,
          title,
          instructor_name,
          price,
          rating,
          duration,
          modules
        )
      `)
      .eq('user_id', user!.id)
      .order('enrolled_at', { ascending: false });

    if (enrollmentData) {
      const enrolled = enrollmentData.filter((e: any) => !e.completed);
      const completed = enrollmentData.filter((e: any) => e.completed);
      setEnrolledCourses(enrolled as EnrolledCourse[]);
      setCompletedCourses(completed as EnrolledCourse[]);
    }

    const { data: savedData } = await supabase
      .from('saved_courses')
      .select(`
        *,
        courses (
          id,
          title,
          instructor_name,
          price,
          rating,
          duration
        )
      `)
      .eq('user_id', user!.id)
      .order('saved_at', { ascending: false });

    if (savedData) {
      setSavedCourses(savedData as SavedCourse[]);
    }

    setLoading(false);
  };

  const removeSavedCourse = async (savedId: string) => {
    await supabase.from('saved_courses').delete().eq('id', savedId);
    setSavedCourses(savedCourses.filter((c) => c.id !== savedId));
  };

  const unenrollCourse = async (enrollmentId: string) => {
    await supabase.from('enrollments').delete().eq('id', enrollmentId);
    setEnrolledCourses(enrolledCourses.filter((c) => c.id !== enrollmentId));
  };

  const getDaysAgo = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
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
          <h1 className="text-4xl font-bold mb-2">My Learning</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Track your courses and progress
          </p>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('enrolled')}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'enrolled'
                ? 'bg-green-600 text-white'
                : 'glass hover:bg-white/10'
            }`}
          >
            Enrolled ({enrolledCourses.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'completed'
                ? 'bg-green-600 text-white'
                : 'glass hover:bg-white/10'
            }`}
          >
            Completed ({completedCourses.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'saved'
                ? 'bg-green-600 text-white'
                : 'glass hover:bg-white/10'
            }`}
          >
            Saved ({savedCourses.length})
          </button>
        </div>

        {activeTab === 'enrolled' && (
          <div>
            {enrolledCourses.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center fade-in">
                <BookOpen size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No enrolled courses yet</h3>
                <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  Start learning by enrolling in a course
                </p>
                <button onClick={() => onNavigate('/welearn')} className="btn-primary">
                  Browse Courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {enrolledCourses.map((enrollment, index) => {
                  const course = enrollment.courses;
                  const totalModules = course.modules?.length || 10;
                  return (
                    <div
                      key={enrollment.id}
                      className="glass rounded-xl overflow-hidden card-hover fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div
                        className="h-32 bg-gradient-to-br from-green-600 to-green-400 flex items-center justify-center cursor-pointer"
                        onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                      >
                        <BookOpen size={48} className="text-white/80" />
                      </div>

                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <h3
                            className="font-semibold text-lg line-clamp-2 flex-1 cursor-pointer hover:underline"
                            onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                          >
                            {course.title}
                          </h3>
                          <button
                            onClick={() => unenrollCourse(enrollment.id)}
                            className="p-1 hover:bg-white/10 rounded transition-colors ml-2"
                            title="Unenroll"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <p className="text-sm mb-4" style={{ color: 'var(--color-text-tertiary)' }}>
                          {course.instructor_name}
                        </p>

                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span style={{ color: 'var(--color-text-secondary)' }}>Progress</span>
                            <span className="font-semibold" style={{ color: 'var(--color-portal-accent)' }}>
                              {enrollment.progress}%
                            </span>
                          </div>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${enrollment.progress}%` }}
                            />
                          </div>
                          <p className="text-xs mt-2" style={{ color: 'var(--color-text-tertiary)' }}>
                            Module {enrollment.current_module + 1} of {totalModules}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                          <span>Last accessed: {getDaysAgo(enrollment.enrolled_at)}</span>
                        </div>

                        <button
                          onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                          className="btn-primary w-full justify-center"
                        >
                          Continue Learning
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div>
            {completedCourses.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center fade-in">
                <Award size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No completed courses yet</h3>
                <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  Complete your enrolled courses to earn certificates
                </p>
                <button onClick={() => setActiveTab('enrolled')} className="btn-primary">
                  View Enrolled Courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {completedCourses.map((enrollment, index) => {
                  const course = enrollment.courses;
                  return (
                    <div
                      key={enrollment.id}
                      className="glass rounded-xl overflow-hidden card-hover fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div
                        className="h-32 bg-gradient-to-br from-green-600 to-green-400 flex items-center justify-center cursor-pointer relative"
                        onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                      >
                        <BookOpen size={48} className="text-white/80" />
                        <div className="absolute top-2 right-2">
                          <div className="bg-green-500 rounded-full p-1">
                            <Award size={20} className="text-white" />
                          </div>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3
                          className="font-semibold text-lg line-clamp-2 mb-2 cursor-pointer hover:underline"
                          onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                        >
                          {course.title}
                        </h3>

                        <p className="text-sm mb-4" style={{ color: 'var(--color-text-tertiary)' }}>
                          {course.instructor_name}
                        </p>

                        <div className="flex items-center gap-2 mb-4">
                          <div className="bg-green-500/20 border border-green-500/50 rounded-full px-3 py-1 flex items-center gap-1">
                            <Award size={16} className="text-green-400" />
                            <span className="text-sm font-semibold text-green-400">Completed</span>
                          </div>
                        </div>

                        <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                          Completed: {enrollment.completed_at ? new Date(enrollment.completed_at).toLocaleDateString() : 'Recently'}
                        </p>

                        <div className="flex gap-2">
                          <button className="btn-secondary flex-1 justify-center text-sm">
                            <Download size={16} />
                            Certificate
                          </button>
                          <button
                            onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                            className="btn-primary flex-1 justify-center text-sm"
                          >
                            View Course
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div>
            {savedCourses.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center fade-in">
                <Heart size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No saved courses yet</h3>
                <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  Save courses to your wishlist to enroll later
                </p>
                <button onClick={() => onNavigate('/welearn')} className="btn-primary">
                  Browse Courses
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedCourses.map((saved, index) => {
                  const course = saved.courses;
                  return (
                    <div
                      key={saved.id}
                      className="glass rounded-xl overflow-hidden card-hover fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div
                        className="h-32 bg-gradient-to-br from-green-600 to-green-400 flex items-center justify-center cursor-pointer"
                        onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                      >
                        <BookOpen size={48} className="text-white/80" />
                      </div>

                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <h3
                            className="font-semibold text-lg line-clamp-2 flex-1 cursor-pointer hover:underline"
                            onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                          >
                            {course.title}
                          </h3>
                          <button
                            onClick={() => removeSavedCourse(saved.id)}
                            className="p-1 hover:bg-white/10 rounded transition-colors ml-2"
                            title="Remove from saved"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <p className="text-sm mb-4" style={{ color: 'var(--color-text-tertiary)' }}>
                          {course.instructor_name}
                        </p>

                        <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                          <div className="flex items-center gap-1">
                            <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
                            <span>{course.rating.toFixed(1)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            <span>{course.duration}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-xl font-bold" style={{ color: 'var(--color-portal-accent)' }}>
                            {course.price === 0 ? 'Free' : `$${course.price / 100}`}
                          </div>
                          <button
                            onClick={() => onNavigate(`/welearn/course/${course.id}`)}
                            className="btn-primary px-4 py-2"
                          >
                            Enroll Now
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyLearning;
