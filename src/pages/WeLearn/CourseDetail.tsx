import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useApp } from '../../contexts/AppContext';
import { BookOpen, Users, Clock, Award, CheckCircle, ChevronDown, ChevronUp, Heart, Share2, Star, PlayCircle, FileText, HelpCircle } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor_id: string;
  instructor_name: string;
  category: string;
  difficulty: string;
  duration: string;
  price: number;
  image: string;
  language: string;
  modules: any[];
  learning_outcomes: string[];
  requirements: string;
  skills: string[];
  student_count: number;
  rating: number;
  review_count: number;
}

interface Review {
  id: string;
  user_name: string;
  user_avatar: string;
  rating: number;
  comment: string;
  created_at: string;
}

interface CourseDetailProps {
  courseId: string;
  onNavigate: (path: string) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId, onNavigate }) => {
  const { user } = useApp();
  const [course, setCourse] = useState<Course | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedModule, setExpandedModule] = useState<number | null>(0);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourseData();
  }, [courseId, user]);

  const fetchCourseData = async () => {
    const { data: courseData } = await supabase
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .maybeSingle();

    if (courseData) {
      setCourse(courseData as Course);

      const { data: reviewsData } = await supabase
        .from('reviews')
        .select('*')
        .eq('course_id', courseId)
        .limit(4);

      if (reviewsData) {
        setReviews(reviewsData as Review[]);
      }

      const { data: relatedData } = await supabase
        .from('courses')
        .select('*')
        .eq('category', courseData.category)
        .neq('id', courseId)
        .eq('status', 'published')
        .limit(3);

      if (relatedData) {
        setRelatedCourses(relatedData as Course[]);
      }
    }

    if (user) {
      const { data: enrollmentData } = await supabase
        .from('enrollments')
        .select('id')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .maybeSingle();

      setIsEnrolled(!!enrollmentData);

      const { data: savedData } = await supabase
        .from('saved_courses')
        .select('id')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .maybeSingle();

      setIsSaved(!!savedData);
    }

    setLoading(false);
  };

  const handleEnroll = async () => {
    if (!user) {
      onNavigate('/auth/login');
      return;
    }

    setEnrolling(true);

    await supabase.from('enrollments').insert({
      user_id: user.id,
      course_id: courseId,
      progress: 0,
      current_module: 0,
      current_lesson: 0,
      completed: false,
    });

    setIsEnrolled(true);
    setEnrolling(false);
  };

  const toggleSave = async () => {
    if (!user) {
      onNavigate('/auth/login');
      return;
    }

    if (isSaved) {
      await supabase
        .from('saved_courses')
        .delete()
        .eq('user_id', user.id)
        .eq('course_id', courseId);
      setIsSaved(false);
    } else {
      await supabase.from('saved_courses').insert({
        user_id: user.id,
        course_id: courseId,
      });
      setIsSaved(true);
    }
  };

  if (loading || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  const getLessonIcon = (type: string) => {
    if (type === 'video') return PlayCircle;
    if (type === 'text') return FileText;
    if (type === 'quiz') return HelpCircle;
    return CheckCircle;
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-2xl overflow-hidden mb-6 fade-in">
          <div
            className="h-64 bg-gradient-to-br from-green-600 to-green-400 flex items-center justify-center relative"
            style={{ backgroundColor: '#1f7135' }}
          >
            <BookOpen size={80} className="text-white/80" />
            <div className="absolute top-4 left-4">
              <span className="badge bg-white/20 text-white border-white/30">
                {course.category}
              </span>
            </div>
          </div>

          <div className="p-8">
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{course.instructor_name.charAt(0)}</span>
                <div>
                  <div className="font-semibold">{course.instructor_name}</div>
                  <div className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                    Instructor
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-lg">
                <Star size={24} fill="#fbbf24" stroke="#fbbf24" />
                <span className="font-bold">{course.rating.toFixed(1)}</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>
                  ({course.review_count} reviews)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-xl p-6 fade-in">
              <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.learning_outcomes.length > 0 ? (
                  course.learning_outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span style={{ color: 'var(--color-text-secondary)' }}>{outcome}</span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span style={{ color: 'var(--color-text-secondary)' }}>
                        Master the fundamentals of {course.title.toLowerCase()}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span style={{ color: 'var(--color-text-secondary)' }}>
                        Build real-world projects from scratch
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span style={{ color: 'var(--color-text-secondary)' }}>
                        Apply best practices and industry standards
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span style={{ color: 'var(--color-text-secondary)' }}>
                        Prepare for professional opportunities
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="glass rounded-xl p-6 fade-in">
              <h2 className="text-2xl font-bold mb-4">About This Course</h2>
              <p style={{ color: 'var(--color-text-secondary)' }} className="leading-relaxed">
                {course.description}
              </p>
            </div>

            {course.modules && course.modules.length > 0 && (
              <div className="glass rounded-xl p-6 fade-in">
                <h2 className="text-2xl font-bold mb-4">Course Content</h2>
                <div className="space-y-2">
                  {course.modules.map((module: any, index: number) => (
                    <div key={index} className="border rounded-lg" style={{ borderColor: 'var(--color-glass-border)' }}>
                      <button
                        onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                        className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold" style={{ color: 'var(--color-portal-accent)' }}>
                            Module {index + 1}
                          </span>
                          <span className="font-semibold">{module.title}</span>
                        </div>
                        {expandedModule === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                      {expandedModule === index && module.lessons && (
                        <div className="p-4 pt-0 space-y-2">
                          {module.lessons.map((lesson: string, lessonIndex: number) => {
                            const Icon = getLessonIcon('video');
                            return (
                              <div
                                key={lessonIndex}
                                className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors"
                              >
                                <Icon size={16} style={{ color: 'var(--color-text-tertiary)' }} />
                                <span className="flex-1" style={{ color: 'var(--color-text-secondary)' }}>
                                  {lesson}
                                </span>
                                <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                                  {Math.floor(Math.random() * 20) + 5} min
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {course.requirements && (
              <div className="glass rounded-xl p-6 fade-in">
                <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>{course.requirements}</p>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="glass rounded-xl p-6 fade-in">
                <h2 className="text-2xl font-bold mb-4">Student Reviews</h2>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0" style={{ borderColor: 'var(--color-glass-border)' }}>
                      <div className="flex items-start gap-3 mb-2">
                        <span className="text-2xl">{review.user_avatar}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold">{review.user_name}</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={14}
                                  fill={i < review.rating ? '#fbbf24' : 'none'}
                                  stroke={i < review.rating ? '#fbbf24' : 'currentColor'}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="glass rounded-xl p-6 sticky top-24 fade-in">
              <div className="text-4xl font-bold mb-4" style={{ color: 'var(--color-portal-accent)' }}>
                {course.price === 0 ? 'Free' : `$${course.price / 100}`}
              </div>

              {isEnrolled ? (
                <button
                  onClick={() => onNavigate('/welearn/my-learning')}
                  className="btn-primary w-full justify-center mb-3"
                >
                  Go to My Learning
                </button>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="btn-primary w-full justify-center mb-3"
                >
                  {enrolling ? (
                    <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
                  ) : (
                    'Enroll Now'
                  )}
                </button>
              )}

              <button onClick={toggleSave} className="btn-secondary w-full justify-center mb-6">
                <Heart size={20} fill={isSaved ? '#ef4444' : 'none'} stroke={isSaved ? '#ef4444' : 'currentColor'} />
                {isSaved ? 'Saved' : 'Add to Wishlist'}
              </button>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Users size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  <span style={{ color: 'var(--color-text-secondary)' }}>
                    {course.student_count.toLocaleString()} students enrolled
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  <span style={{ color: 'var(--color-text-secondary)' }}>
                    {course.duration} duration
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Award size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  <span style={{ color: 'var(--color-text-secondary)' }}>
                    Certificate included
                  </span>
                </div>
              </div>

              <div className="border-t pt-4" style={{ borderColor: 'var(--color-glass-border)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Share2 size={18} />
                  <span className="font-semibold">Share this course</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 p-2 rounded hover:bg-white/10 transition-colors text-sm">
                    LinkedIn
                  </button>
                  <button className="flex-1 p-2 rounded hover:bg-white/10 transition-colors text-sm">
                    Twitter
                  </button>
                  <button className="flex-1 p-2 rounded hover:bg-white/10 transition-colors text-sm">
                    Email
                  </button>
                </div>
              </div>
            </div>

            {course.skills.length > 0 && (
              <div className="glass rounded-xl p-6 fade-in">
                <h3 className="font-semibold mb-3">Skills You'll Earn</h3>
                <div className="flex flex-wrap gap-2">
                  {course.skills.map((skill, index) => (
                    <button
                      key={index}
                      onClick={() => onNavigate(`/weemploy?skill=${encodeURIComponent(skill)}`)}
                      className="skill-pill hover:bg-green-500/20 transition-colors"
                      style={{ borderColor: '#1f7135', color: '#1f7135' }}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                <p className="text-xs mt-3" style={{ color: 'var(--color-text-tertiary)' }}>
                  Click a skill to see jobs requiring it
                </p>
              </div>
            )}

            {relatedCourses.length > 0 && (
              <div className="glass rounded-xl p-6 fade-in">
                <h3 className="font-semibold mb-4">Related Courses</h3>
                <div className="space-y-3">
                  {relatedCourses.map((relatedCourse) => (
                    <div
                      key={relatedCourse.id}
                      onClick={() => onNavigate(`/welearn/course/${relatedCourse.id}`)}
                      className="p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold text-sm mb-1 line-clamp-2">{relatedCourse.title}</h4>
                      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                        <div className="flex items-center gap-1">
                          <Star size={12} fill="#fbbf24" stroke="#fbbf24" />
                          <span>{relatedCourse.rating.toFixed(1)}</span>
                        </div>
                        <span className="font-semibold" style={{ color: 'var(--color-portal-accent)' }}>
                          {relatedCourse.price === 0 ? 'Free' : `$${relatedCourse.price / 100}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
