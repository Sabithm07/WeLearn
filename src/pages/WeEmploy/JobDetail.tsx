import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { MapPin, DollarSign, Briefcase, Calendar, Users, Heart, Share2, CheckCircle, AlertCircle, XCircle, BookOpen, Star, Clock } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface Job {
  id: string;
  title: string;
  company_name: string;
  company_logo: string;
  description: string;
  responsibilities: string[];
  job_type: string;
  experience_level: string;
  salary_min: number;
  salary_max: number;
  location: string;
  remote: boolean;
  required_skills: string[];
  applicant_count: number;
  posted_date: string;
}

interface Course {
  id: string;
  title: string;
  duration: string;
  price: number;
  rating: number;
  student_count: number;
}

interface SkillStatus {
  skill: string;
  status: 'verified' | 'learning' | 'missing';
  courses: Course[];
}

interface JobDetailProps {
  jobId: string;
  onNavigate: (path: string) => void;
}

const JobDetail: React.FC<JobDetailProps> = ({ jobId, onNavigate }) => {
  const { user } = useApp();
  const [job, setJob] = useState<Job | null>(null);
  const [skillStatuses, setSkillStatuses] = useState<SkillStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    fetchJobAndSkills();
  }, [jobId, user]);

  const fetchJobAndSkills = async () => {
    const { data: jobData } = await supabase
      .from('jobs')
      .select('*')
      .eq('id', jobId)
      .maybeSingle();

    if (jobData) {
      setJob(jobData as Job);
      await analyzeSkills(jobData.required_skills);
    }

    if (user) {
      const { data: savedData } = await supabase
        .from('saved_jobs')
        .select('id')
        .eq('user_id', user.id)
        .eq('job_id', jobId)
        .maybeSingle();

      setIsSaved(!!savedData);

      const { data: appliedData } = await supabase
        .from('applications')
        .select('id')
        .eq('user_id', user.id)
        .eq('job_id', jobId)
        .maybeSingle();

      setHasApplied(!!appliedData);
    }

    setLoading(false);
  };

  const analyzeSkills = async (requiredSkills: string[]) => {
    if (!user) {
      const statuses = requiredSkills.map(skill => ({
        skill,
        status: 'missing' as const,
        courses: [],
      }));
      setSkillStatuses(statuses);
      return;
    }

    const { data: enrollments } = await supabase
      .from('enrollments')
      .select('course_id, completed')
      .eq('user_id', user.id);

    const { data: courses } = await supabase
      .from('courses')
      .select('*')
      .eq('status', 'published');

    const userCourseIds = new Set(enrollments?.map(e => e.course_id) || []);
    const userCompletedCourseIds = new Set(
      enrollments?.filter(e => e.completed).map(e => e.course_id) || []
    );

    const statuses: SkillStatus[] = [];

    for (const skill of requiredSkills) {
      let status: 'verified' | 'learning' | 'missing' = 'missing';
      const recommendedCourses: Course[] = [];

      if (courses) {
        for (const course of courses) {
          const courseSkills = course.skills as string[];
          if (courseSkills.some((s: string) => s.toLowerCase() === skill.toLowerCase())) {
            if (userCompletedCourseIds.has(course.id)) {
              status = 'verified';
            } else if (userCourseIds.has(course.id)) {
              status = status === 'verified' ? 'verified' : 'learning';
            }

            if (!userCompletedCourseIds.has(course.id) && recommendedCourses.length < 3) {
              recommendedCourses.push({
                id: course.id,
                title: course.title,
                duration: course.duration,
                price: course.price,
                rating: course.rating,
                student_count: course.student_count,
              });
            }
          }
        }
      }

      statuses.push({ skill, status, courses: recommendedCourses });
    }

    setSkillStatuses(statuses);
  };

  const toggleSaveJob = async () => {
    if (!user) {
      onNavigate('/auth/login');
      return;
    }

    if (isSaved) {
      await supabase
        .from('saved_jobs')
        .delete()
        .eq('user_id', user.id)
        .eq('job_id', jobId);
      setIsSaved(false);
    } else {
      await supabase.from('saved_jobs').insert({ user_id: user.id, job_id: jobId });
      setIsSaved(true);
    }
  };

  const applyToJob = async () => {
    if (!user) {
      onNavigate('/auth/login');
      return;
    }

    await supabase.from('applications').insert({
      user_id: user.id,
      job_id: jobId,
      status: 'applied',
    });

    await supabase.rpc('increment', {
      table_name: 'jobs',
      row_id: jobId,
      column_name: 'applicant_count',
    });

    setHasApplied(true);
  };

  if (loading || !job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  const matchedSkills = skillStatuses.filter(s => s.status === 'verified').length;
  const matchPercentage = Math.round((matchedSkills / skillStatuses.length) * 100);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-2xl p-8 mb-6 fade-in">
          <div className="flex items-start gap-6">
            <div className="text-6xl">{job.company_logo}</div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
                  <p className="text-xl" style={{ color: 'var(--color-text-secondary)' }}>
                    {job.company_name}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={toggleSaveJob} className="p-3 hover:bg-white/10 rounded-lg transition-colors">
                    <Heart size={24} fill={isSaved ? '#ef4444' : 'none'} stroke={isSaved ? '#ef4444' : 'currentColor'} />
                  </button>
                  <button className="p-3 hover:bg-white/10 rounded-lg transition-colors">
                    <Share2 size={24} />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="badge">{job.job_type}</span>
                <span className="badge">{job.experience_level}</span>
                <div className="flex items-center gap-1">
                  <DollarSign size={16} />
                  <span>${(job.salary_min / 1000).toFixed(0)}k - ${(job.salary_max / 1000).toFixed(0)}k/month</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{job.location}</span>
                  {job.remote && <span>(Remote)</span>}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>Posted {new Date(job.posted_date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={16} />
                  <span>{job.applicant_count} applicants</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-xl p-6 fade-in">
              <h2 className="text-2xl font-bold mb-4">About This Job</h2>
              <p style={{ color: 'var(--color-text-secondary)' }} className="whitespace-pre-line">
                {job.description}
              </p>
            </div>

            <div className="glass rounded-xl p-6 fade-in">
              <h2 className="text-2xl font-bold mb-4">Responsibilities</h2>
              <ul className="space-y-2">
                {job.responsibilities.map((resp, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle size={20} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-portal-accent)' }} />
                    <span style={{ color: 'var(--color-text-secondary)' }}>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-xl p-6 fade-in">
              <h2 className="text-2xl font-bold mb-4">Required Skills & Recommendations</h2>
              <div className="space-y-6">
                {skillStatuses.map((skillStatus, index) => (
                  <div key={index} className="border-b pb-6 last:border-b-0" style={{ borderColor: 'var(--color-glass-border)' }}>
                    <div className="flex items-center gap-3 mb-3">
                      {skillStatus.status === 'verified' && (
                        <CheckCircle size={24} className="text-green-500" />
                      )}
                      {skillStatus.status === 'learning' && (
                        <AlertCircle size={24} className="text-yellow-500" />
                      )}
                      {skillStatus.status === 'missing' && (
                        <XCircle size={24} className="text-red-500" />
                      )}
                      <div>
                        <div className="font-semibold text-lg">{skillStatus.skill}</div>
                        <div className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                          {skillStatus.status === 'verified' && 'You have this skill'}
                          {skillStatus.status === 'learning' && "You're learning this skill"}
                          {skillStatus.status === 'missing' && "You don't have this skill yet"}
                        </div>
                      </div>
                    </div>

                    {skillStatus.courses.length > 0 && (
                      <div className="ml-9">
                        <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                          Recommended courses to learn {skillStatus.skill}:
                        </p>
                        <div className="space-y-3">
                          {skillStatus.courses.map((course) => (
                            <div
                              key={course.id}
                              className="glass rounded-lg p-4 card-hover"
                              onClick={() => onNavigate(`/course/${course.id}`)}
                            >
                              <div className="flex items-start gap-3">
                                <BookOpen size={20} style={{ color: 'var(--color-portal-accent)' }} className="flex-shrink-0 mt-1" />
                                <div className="flex-1">
                                  <h4 className="font-semibold mb-1 hover:underline cursor-pointer">{course.title}</h4>
                                  <div className="flex flex-wrap items-center gap-3 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                    <div className="flex items-center gap-1">
                                      <Clock size={14} />
                                      <span>{course.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
                                      <span>{course.rating.toFixed(1)}</span>
                                    </div>
                                    <span className="font-semibold" style={{ color: 'var(--color-portal-accent)' }}>
                                      {course.price === 0 ? 'Free' : `$${course.price / 100}`}
                                    </span>
                                  </div>
                                </div>
                                <button className="btn-primary px-4 py-2 text-sm">Enroll</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-xl p-6 sticky top-24 fade-in">
              <div className="text-3xl font-bold mb-2">
                ${(job.salary_min / 1000).toFixed(0)}k - ${(job.salary_max / 1000).toFixed(0)}k
              </div>
              <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                per month
              </p>

              {hasApplied ? (
                <div className="w-full py-3 px-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-400 text-center font-semibold mb-4">
                  Already Applied
                </div>
              ) : (
                <button onClick={applyToJob} className="btn-primary w-full justify-center mb-4">
                  Apply Now
                </button>
              )}

              <button onClick={toggleSaveJob} className="btn-secondary w-full justify-center">
                {isSaved ? 'Saved' : 'Save Job'}
              </button>

              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--color-glass-border)' }}>
                <h3 className="font-semibold mb-3">Skills Match</h3>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span>Your match:</span>
                    <span className="font-semibold">{matchPercentage}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${matchPercentage}%` }}
                    />
                  </div>
                </div>
                <div className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
                  <p>✓ {matchedSkills} skills matched</p>
                  <p>• {skillStatuses.filter(s => s.status === 'learning').length} skills in progress</p>
                  <p>✗ {skillStatuses.filter(s => s.status === 'missing').length} skills needed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
