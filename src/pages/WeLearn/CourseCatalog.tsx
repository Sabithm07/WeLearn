import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Search, Filter, Star, Users, Clock, Heart, BookOpen } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor_name: string;
  category: string;
  difficulty: string;
  duration: string;
  price: number;
  image: string;
  skills: string[];
  student_count: number;
  rating: number;
  review_count: number;
}

interface CourseCatalogProps {
  onNavigate: (path: string) => void;
}

const CourseCatalog: React.FC<CourseCatalogProps> = ({ onNavigate }) => {
  const { user } = useApp();
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevant');
  const [savedCourses, setSavedCourses] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchCourses();
    if (user) {
      fetchSavedCourses();
    }
  }, [user]);

  useEffect(() => {
    filterAndSortCourses();
  }, [courses, searchTerm, categoryFilter, difficultyFilter, priceFilter, sortBy]);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('status', 'published');

    if (!error && data) {
      setCourses(data as Course[]);
    }
    setLoading(false);
  };

  const fetchSavedCourses = async () => {
    const { data } = await supabase
      .from('saved_courses')
      .select('course_id')
      .eq('user_id', user!.id);

    if (data) {
      setSavedCourses(new Set(data.map(s => s.course_id)));
    }
  };

  const filterAndSortCourses = () => {
    let filtered = [...courses];

    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(c => c.category.toLowerCase() === categoryFilter.toLowerCase());
    }

    if (difficultyFilter !== 'all') {
      filtered = filtered.filter(c => c.difficulty.toLowerCase() === difficultyFilter.toLowerCase());
    }

    if (priceFilter === 'free') {
      filtered = filtered.filter(c => c.price === 0);
    } else if (priceFilter === 'paid') {
      filtered = filtered.filter(c => c.price > 0);
    }

    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.student_count - a.student_count);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
    }

    setFilteredCourses(filtered);
  };

  const toggleSaveCourse = async (courseId: string) => {
    if (!user) {
      onNavigate('/auth/login');
      return;
    }

    const isSaved = savedCourses.has(courseId);

    if (isSaved) {
      await supabase
        .from('saved_courses')
        .delete()
        .eq('user_id', user.id)
        .eq('course_id', courseId);

      setSavedCourses(prev => {
        const newSet = new Set(prev);
        newSet.delete(courseId);
        return newSet;
      });
    } else {
      await supabase
        .from('saved_courses')
        .insert({ user_id: user.id, course_id: courseId });

      setSavedCourses(prev => new Set([...prev, courseId]));
    }
  };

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
          <h1 className="text-4xl font-bold mb-2">Explore Courses</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Learn new skills from industry experts
          </p>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2"
              size={20}
              style={{ color: 'var(--color-text-tertiary)' }}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses, skills..."
              className="pl-12"
            />
          </div>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sm:w-48">
            <option value="relevant">Most Relevant</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="glass rounded-xl p-6 space-y-6 sticky top-24">
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Filter size={18} />
                  Filters
                </h3>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                  <option value="all">All Categories</option>
                  <option value="programming">Programming</option>
                  <option value="data science">Data Science</option>
                  <option value="business">Business</option>
                  <option value="design">Design</option>
                  <option value="soft skills">Soft Skills</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Difficulty</label>
                <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Price</label>
                <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                  <option value="all">All Prices</option>
                  <option value="free">Free</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {filteredCourses.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center">
                <BookOpen size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No courses found</h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Try adjusting your filters or search term
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => (
                  <div
                    key={course.id}
                    className="glass rounded-xl overflow-hidden card-hover fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div
                      className="h-40 bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center cursor-pointer"
                      onClick={() => onNavigate(`/course/${course.id}`)}
                    >
                      <BookOpen size={48} className="text-white/80" />
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3
                          className="font-semibold text-lg line-clamp-2 flex-1 cursor-pointer hover:underline"
                          onClick={() => onNavigate(`/course/${course.id}`)}
                        >
                          {course.title}
                        </h3>
                        <button
                          onClick={() => toggleSaveCourse(course.id)}
                          className="p-1 hover:bg-white/10 rounded transition-colors ml-2"
                        >
                          <Heart
                            size={20}
                            fill={savedCourses.has(course.id) ? '#ef4444' : 'none'}
                            stroke={savedCourses.has(course.id) ? '#ef4444' : 'currentColor'}
                          />
                        </button>
                      </div>

                      <p className="text-sm mb-3" style={{ color: 'var(--color-text-tertiary)' }}>
                        {course.instructor_name}
                      </p>

                      <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                        {course.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {course.skills.slice(0, 3).map((skill, i) => (
                          <span key={i} className="skill-pill text-xs">
                            {skill}
                          </span>
                        ))}
                        {course.skills.length > 3 && (
                          <span className="skill-pill text-xs">+{course.skills.length - 3}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        <div className="flex items-center gap-1">
                          <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
                          <span>{course.rating.toFixed(1)}</span>
                          <span className="text-xs">({course.review_count})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users size={16} />
                          <span>{course.student_count.toLocaleString()}</span>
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
                          onClick={() => onNavigate(`/course/${course.id}`)}
                          className="btn-primary px-4 py-2 text-sm"
                        >
                          View Course
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CourseCatalog;
