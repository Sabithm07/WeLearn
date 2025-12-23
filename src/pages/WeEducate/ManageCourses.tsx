import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useApp } from '../../contexts/AppContext';
import { BookOpen, Grid3x3, List, Eye, Edit, Settings, Trash2, Users, Star, DollarSign } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  duration: string;
  price: number;
  image: string;
  status: string;
  student_count: number;
  rating: number;
  review_count: number;
  created_at: string;
}

interface ManageCoursesProps {
  onNavigate: (path: string) => void;
}

const ManageCourses: React.FC<ManageCoursesProps> = ({ onNavigate }) => {
  const { user } = useApp();
  const [courses, setCourses] = useState<Course[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchCourses();
    } else {
      onNavigate('/auth/login');
    }
  }, [user]);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('instructor_id', user!.id)
      .order('created_at', { ascending: false });

    if (data) {
      setCourses(data);
    }
    setLoading(false);
  };

  const deleteCourse = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      return;
    }

    const { error } = await supabase
      .from('courses')
      .delete()
      .eq('id', courseId);

    if (!error) {
      setCourses(courses.filter(c => c.id !== courseId));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'draft':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      case 'archived':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return '#10B981';
      case 'intermediate':
        return '#F59E0B';
      case 'advanced':
        return '#EF4444';
      default:
        return '#6B7280';
    }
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

  const publishedCourses = courses.filter(c => c.status === 'published').length;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 fade-in">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Courses</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              {publishedCourses} {publishedCourses === 1 ? 'course' : 'courses'} published
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="glass rounded-lg p-1 flex">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white/10' : 'hover:bg-white/5'}`}
                title="Grid view"
              >
                <Grid3x3 size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-white/10' : 'hover:bg-white/5'}`}
                title="List view"
              >
                <List size={20} />
              </button>
            </div>

            <button
              onClick={() => onNavigate('/weeducate/create-course')}
              className="btn-primary"
              style={{ backgroundColor: '#0052CC' }}
            >
              Create Course
            </button>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center fade-in">
            <BookOpen size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
            <h3 className="text-xl font-semibold mb-2">You haven't created any courses yet</h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Start sharing your knowledge by creating your first course
            </p>
            <button
              onClick={() => onNavigate('/weeducate/create-course')}
              className="btn-primary"
              style={{ backgroundColor: '#0052CC' }}
            >
              Create Your First Course
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <div
                key={course.id}
                className="glass rounded-xl overflow-hidden card-hover fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className="h-48 flex items-center justify-center text-6xl"
                  style={{
                    background: `linear-gradient(135deg, #0052CC 0%, #0052CC80 100%)`
                  }}
                >
                  📚
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                        {course.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(course.status)}`}>
                        {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                    {course.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Users size={16} style={{ color: 'var(--color-text-tertiary)' }} />
                      <span className="text-sm">{course.student_count || 0} students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star size={16} style={{ color: '#F59E0B' }} />
                      <span className="text-sm">
                        {course.rating ? course.rating.toFixed(1) : '0.0'} ({course.review_count || 0})
                      </span>
                    </div>
                    {course.price > 0 && (
                      <div className="flex items-center gap-2">
                        <DollarSign size={16} style={{ color: 'var(--color-text-tertiary)' }} />
                        <span className="text-sm">${(course.price / 100).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="text-sm">
                      <span style={{ color: getDifficultyColor(course.difficulty) }}>
                        ● {course.difficulty}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onNavigate(`/weeducate/edit-course/${course.id}`)}
                      className="flex-1 btn-secondary justify-center text-sm"
                    >
                      <Edit size={16} />
                      Edit
                    </button>
                    <button
                      onClick={() => onNavigate(`/course/${course.id}`)}
                      className="flex-1 btn-secondary justify-center text-sm"
                    >
                      <Eye size={16} />
                      View
                    </button>
                    <button
                      onClick={() => deleteCourse(course.id)}
                      className="p-2 btn-secondary hover:bg-red-500/20 hover:border-red-500/50 transition-colors"
                      title="Delete course"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass rounded-xl overflow-hidden fade-in">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                      Course
                    </th>
                    <th className="text-center py-4 px-4 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                      Status
                    </th>
                    <th className="text-center py-4 px-4 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                      Students
                    </th>
                    <th className="text-center py-4 px-4 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                      Rating
                    </th>
                    <th className="text-center py-4 px-4 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                      Price
                    </th>
                    <th className="text-right py-4 px-4 text-sm font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="text-3xl">📚</div>
                          <div>
                            <h4 className="font-semibold">{course.title}</h4>
                            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                              {course.category} • {course.difficulty}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(course.status)}`}>
                          {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        {course.student_count || 0}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {course.rating ? course.rating.toFixed(1) : '0.0'} ⭐
                      </td>
                      <td className="py-4 px-4 text-center">
                        {course.price > 0 ? `$${(course.price / 100).toFixed(2)}` : 'Free'}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onNavigate(`/weeducate/edit-course/${course.id}`)}
                            className="p-2 hover:bg-white/10 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => onNavigate(`/course/${course.id}`)}
                            className="p-2 hover:bg-white/10 rounded transition-colors"
                            title="View"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => deleteCourse(course.id)}
                            className="p-2 hover:bg-red-500/20 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageCourses;
