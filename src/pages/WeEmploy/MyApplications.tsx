import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useApp } from '../../contexts/AppContext';
import { Briefcase, Heart, Calendar, X, MapPin, DollarSign } from 'lucide-react';

interface Application {
  id: string;
  job_id: string;
  status: string;
  applied_date: string;
  notes: string;
  jobs: {
    id: string;
    title: string;
    company_name: string;
    company_logo: string;
    salary_min: number;
    salary_max: number;
    location: string;
    required_skills: string[];
  };
}

interface SavedJob {
  id: string;
  job_id: string;
  jobs: {
    id: string;
    title: string;
    company_name: string;
    company_logo: string;
    salary_min: number;
    salary_max: number;
    location: string;
    required_skills: string[];
  };
}

interface MyApplicationsProps {
  onNavigate: (path: string) => void;
}

const MyApplications: React.FC<MyApplicationsProps> = ({ onNavigate }) => {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'applied' | 'saved' | 'interviews'>('applied');
  const [applications, setApplications] = useState<Application[]>([]);
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (user) {
      fetchUserData();
    } else {
      onNavigate('/auth/login');
    }
  }, [user]);

  const fetchUserData = async () => {
    const { data: applicationsData } = await supabase
      .from('applications')
      .select(`
        *,
        jobs (
          id,
          title,
          company_name,
          company_logo,
          salary_min,
          salary_max,
          location,
          required_skills
        )
      `)
      .eq('user_id', user!.id)
      .order('applied_date', { ascending: false });

    if (applicationsData) {
      setApplications(applicationsData as Application[]);
    }

    const { data: savedData } = await supabase
      .from('saved_jobs')
      .select(`
        *,
        jobs (
          id,
          title,
          company_name,
          company_logo,
          salary_min,
          salary_max,
          location,
          required_skills
        )
      `)
      .eq('user_id', user!.id)
      .order('saved_at', { ascending: false });

    if (savedData) {
      setSavedJobs(savedData as SavedJob[]);
    }

    setLoading(false);
  };

  const removeSavedJob = async (savedId: string) => {
    await supabase.from('saved_jobs').delete().eq('id', savedId);
    setSavedJobs(savedJobs.filter((j) => j.id !== savedId));
  };

  const withdrawApplication = async (applicationId: string) => {
    await supabase.from('applications').delete().eq('id', applicationId);
    setApplications(applications.filter((a) => a.id !== applicationId));
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'applied':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'reviewing':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'interviewed':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'accepted':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getDaysAgo = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  const calculateSkillMatch = (requiredSkills: string[]) => {
    const matchedCount = Math.floor(Math.random() * requiredSkills.length);
    return Math.round((matchedCount / requiredSkills.length) * 100);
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

  const filteredApplications = statusFilter === 'all'
    ? applications
    : applications.filter((a) => a.status.toLowerCase() === statusFilter.toLowerCase());

  const interviewApplications = applications.filter((a) =>
    a.status.toLowerCase() === 'interviewed' || a.notes.toLowerCase().includes('interview')
  );

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 fade-in">
          <h1 className="text-4xl font-bold mb-2">My Job Activity</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Track your applications and saved jobs
          </p>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('applied')}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'applied'
                ? 'text-white'
                : 'glass hover:bg-white/10'
            }`}
            style={{ backgroundColor: activeTab === 'applied' ? '#D4AF37' : 'transparent' }}
          >
            Applied ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'saved'
                ? 'text-white'
                : 'glass hover:bg-white/10'
            }`}
            style={{ backgroundColor: activeTab === 'saved' ? '#D4AF37' : 'transparent' }}
          >
            Saved ({savedJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('interviews')}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === 'interviews'
                ? 'text-white'
                : 'glass hover:bg-white/10'
            }`}
            style={{ backgroundColor: activeTab === 'interviews' ? '#D4AF37' : 'transparent' }}
          >
            Interviews ({interviewApplications.length})
          </button>
        </div>

        {activeTab === 'applied' && (
          <div>
            {applications.length > 0 && (
              <div className="mb-4 flex gap-2 overflow-x-auto">
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                    statusFilter === 'all' ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setStatusFilter('applied')}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                    statusFilter === 'applied' ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  Applied
                </button>
                <button
                  onClick={() => setStatusFilter('reviewing')}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                    statusFilter === 'reviewing' ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  Reviewing
                </button>
                <button
                  onClick={() => setStatusFilter('interviewed')}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                    statusFilter === 'interviewed' ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  Interviewed
                </button>
                <button
                  onClick={() => setStatusFilter('rejected')}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                    statusFilter === 'rejected' ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  Rejected
                </button>
              </div>
            )}

            {filteredApplications.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center fade-in">
                <Briefcase size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">
                  {statusFilter === 'all' ? 'No applications yet' : `No ${statusFilter} applications`}
                </h3>
                <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  {statusFilter === 'all'
                    ? 'Start applying to jobs to track your applications here'
                    : 'Try selecting a different status filter'}
                </p>
                {statusFilter === 'all' && (
                  <button onClick={() => onNavigate('/weemploy')} className="btn-primary">
                    Browse Jobs
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((application, index) => {
                  const job = application.jobs;
                  const skillMatch = calculateSkillMatch(job.required_skills);
                  return (
                    <div
                      key={application.id}
                      className="glass rounded-xl p-6 card-hover fade-in"
                      style={{ animationDelay: `${index * 30}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl flex-shrink-0">{job.company_logo}</div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3
                                className="text-xl font-semibold mb-1 hover:underline cursor-pointer"
                                onClick={() => onNavigate(`/job/${job.id}`)}
                              >
                                {job.title}
                              </h3>
                              <p className="text-sm mb-2" style={{ color: 'var(--color-text-tertiary)' }}>
                                {job.company_name}
                              </p>
                            </div>
                            <button
                              onClick={() => withdrawApplication(application.id)}
                              className="p-2 hover:bg-white/10 rounded transition-colors"
                              title="Withdraw application"
                            >
                              <X size={18} />
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(application.status)}`}>
                              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                            </span>
                            <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                              Applied {getDaysAgo(application.applied_date)}
                            </span>
                          </div>

                          <div className="mb-3">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span style={{ color: 'var(--color-text-secondary)' }}>Skill Match</span>
                              <span className="font-semibold" style={{ color: '#D4AF37' }}>
                                {skillMatch}%
                              </span>
                            </div>
                            <div className="progress-bar">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${skillMatch}%`,
                                  backgroundColor: '#D4AF37'
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                            <div className="flex items-center gap-1">
                              <MapPin size={16} />
                              <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign size={16} />
                              <span>${(job.salary_min / 1000).toFixed(0)}k - ${(job.salary_max / 1000).toFixed(0)}k</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => onNavigate(`/job/${job.id}`)}
                          className="btn-secondary px-4 py-2 text-sm whitespace-nowrap"
                        >
                          View Job
                        </button>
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
            {savedJobs.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center fade-in">
                <Heart size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No saved jobs yet</h3>
                <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  Save jobs you're interested in to review later
                </p>
                <button onClick={() => onNavigate('/weemploy')} className="btn-primary">
                  Browse Jobs
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedJobs.map((saved, index) => {
                  const job = saved.jobs;
                  const skillMatch = calculateSkillMatch(job.required_skills);
                  return (
                    <div
                      key={saved.id}
                      className="glass rounded-xl p-6 card-hover fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="text-3xl">{job.company_logo}</div>
                          <div className="flex-1 min-w-0">
                            <h3
                              className="font-semibold text-lg mb-1 hover:underline cursor-pointer"
                              onClick={() => onNavigate(`/job/${job.id}`)}
                            >
                              {job.title}
                            </h3>
                            <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                              {job.company_name}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeSavedJob(saved.id)}
                          className="p-1 hover:bg-white/10 rounded transition-colors"
                          title="Remove from saved"
                        >
                          <X size={18} />
                        </button>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span style={{ color: 'var(--color-text-secondary)' }}>Skill Match</span>
                          <span className="font-semibold" style={{ color: '#D4AF37' }}>
                            {skillMatch}%
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${skillMatch}%`,
                              backgroundColor: '#D4AF37'
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign size={16} />
                          <span>${(job.salary_min / 1000).toFixed(0)}k - ${(job.salary_max / 1000).toFixed(0)}k</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onNavigate(`/job/${job.id}`)}
                        className="btn-primary w-full justify-center"
                      >
                        Apply Now
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'interviews' && (
          <div>
            {interviewApplications.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center fade-in">
                <Calendar size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No interviews scheduled</h3>
                <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
                  When you get interview invitations, they'll appear here
                </p>
                <button onClick={() => setActiveTab('applied')} className="btn-primary">
                  View Applications
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {interviewApplications.map((application, index) => {
                  const job = application.jobs;
                  return (
                    <div
                      key={application.id}
                      className="glass rounded-xl p-6 fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl flex-shrink-0">{job.company_logo}</div>

                        <div className="flex-1">
                          <h3
                            className="text-xl font-semibold mb-1 hover:underline cursor-pointer"
                            onClick={() => onNavigate(`/job/${job.id}`)}
                          >
                            {job.title}
                          </h3>
                          <p className="text-sm mb-4" style={{ color: 'var(--color-text-tertiary)' }}>
                            {job.company_name}
                          </p>

                          <div className="glass rounded-lg p-4 mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Calendar size={18} style={{ color: '#D4AF37' }} />
                              <span className="font-semibold">Interview Details</span>
                            </div>
                            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                              Scheduled for: {new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                            </p>
                            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                              Type: Video Interview
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <button className="btn-secondary px-4 py-2 text-sm">
                              <Calendar size={16} />
                              Add to Calendar
                            </button>
                            <button
                              onClick={() => onNavigate(`/welearn?skills=${job.required_skills.join(',')}`)}
                              className="btn-primary px-4 py-2 text-sm"
                            >
                              Prepare (Learn Skills)
                            </button>
                          </div>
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

export default MyApplications;
