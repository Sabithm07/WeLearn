import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Search, MapPin, Briefcase, DollarSign, Heart } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface Job {
  id: string;
  title: string;
  company_name: string;
  company_logo: string;
  description: string;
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

interface JobListingsProps {
  onNavigate: (path: string) => void;
}

const JobListings: React.FC<JobListingsProps> = ({ onNavigate }) => {
  const { user } = useApp();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchJobs();
    if (user) {
      fetchSavedJobs();
    }
  }, [user]);

  useEffect(() => {
    filterJobs();
  }, [jobs, searchTerm, jobTypeFilter, experienceFilter]);

  const fetchJobs = async () => {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('status', 'active')
      .order('posted_date', { ascending: false });

    if (!error && data) {
      setJobs(data as Job[]);
    }
    setLoading(false);
  };

  const fetchSavedJobs = async () => {
    const { data } = await supabase
      .from('saved_jobs')
      .select('job_id')
      .eq('user_id', user!.id);

    if (data) {
      setSavedJobs(new Set(data.map(s => s.job_id)));
    }
  };

  const filterJobs = () => {
    let filtered = [...jobs];

    if (searchTerm) {
      filtered = filtered.filter(j =>
        j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.required_skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (jobTypeFilter !== 'all') {
      filtered = filtered.filter(j => j.job_type.toLowerCase() === jobTypeFilter.toLowerCase());
    }

    if (experienceFilter !== 'all') {
      filtered = filtered.filter(j => j.experience_level.toLowerCase() === experienceFilter.toLowerCase());
    }

    setFilteredJobs(filtered);
  };

  const toggleSaveJob = async (jobId: string) => {
    if (!user) {
      onNavigate('/auth/login');
      return;
    }

    const isSaved = savedJobs.has(jobId);

    if (isSaved) {
      await supabase
        .from('saved_jobs')
        .delete()
        .eq('user_id', user.id)
        .eq('job_id', jobId);

      setSavedJobs(prev => {
        const newSet = new Set(prev);
        newSet.delete(jobId);
        return newSet;
      });
    } else {
      await supabase
        .from('saved_jobs')
        .insert({ user_id: user.id, job_id: jobId });

      setSavedJobs(prev => new Set([...prev, jobId]));
    }
  };

  const formatSalary = (min: number, max: number) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const getDaysAgo = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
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
          <h1 className="text-4xl font-bold mb-2">Find Your Next Opportunity</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Browse jobs and get personalized skill recommendations
          </p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2"
              size={20}
              style={{ color: 'var(--color-text-tertiary)' }}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search jobs, companies, skills..."
              className="pl-12"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="glass rounded-xl p-6 space-y-6 sticky top-24">
              <div>
                <h3 className="font-semibold mb-3">Filters</h3>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Job Type</label>
                <select value={jobTypeFilter} onChange={(e) => setJobTypeFilter(e.target.value)}>
                  <option value="all">All Types</option>
                  <option value="full-time">Full-Time</option>
                  <option value="part-time">Part-Time</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Experience Level</label>
                <select value={experienceFilter} onChange={(e) => setExperienceFilter(e.target.value)}>
                  <option value="all">All Levels</option>
                  <option value="entry">Entry</option>
                  <option value="mid">Mid</option>
                  <option value="senior">Senior</option>
                </select>
              </div>
            </div>
          </aside>

          <main className="flex-1 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center">
                <Briefcase size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-tertiary)' }} />
                <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Try adjusting your filters or search term
                </p>
              </div>
            ) : (
              filteredJobs.map((job, index) => (
                <div
                  key={job.id}
                  className="glass rounded-xl p-6 card-hover fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                  onClick={() => onNavigate(`/job/${job.id}`)}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">{job.company_logo}</div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-1 hover:underline cursor-pointer">
                            {job.title}
                          </h3>
                          <p className="text-sm mb-2" style={{ color: 'var(--color-text-tertiary)' }}>
                            {job.company_name}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaveJob(job.id);
                          }}
                          className="p-2 hover:bg-white/10 rounded transition-colors"
                        >
                          <Heart
                            size={20}
                            fill={savedJobs.has(job.id) ? '#ef4444' : 'none'}
                            stroke={savedJobs.has(job.id) ? '#ef4444' : 'currentColor'}
                          />
                        </button>
                      </div>

                      <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.required_skills.slice(0, 4).map((skill, i) => (
                          <span key={i} className="skill-pill text-xs">
                            {skill}
                          </span>
                        ))}
                        {job.required_skills.length > 4 && (
                          <span className="skill-pill text-xs">+{job.required_skills.length - 4}</span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        <span className="badge">{job.job_type}</span>
                        <span className="badge">{job.experience_level}</span>
                        <div className="flex items-center gap-1">
                          <DollarSign size={16} />
                          <span>{formatSalary(job.salary_min, job.salary_max)}/month</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span>{job.location}</span>
                          {job.remote && <span>(Remote)</span>}
                        </div>
                        <span>{getDaysAgo(job.posted_date)}</span>
                        <span>{job.applicant_count} applicants</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default JobListings;
