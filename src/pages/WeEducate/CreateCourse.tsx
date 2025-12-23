import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useApp } from '../../contexts/AppContext';
import { ChevronLeft, ChevronRight, Save, Eye, Plus, Trash2, Check } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  type: string;
  duration: number;
  content: string;
}

interface CourseFormData {
  title: string;
  description: string;
  fullDescription: string;
  category: string;
  difficulty: string;
  duration: string;
  price: number;
  language: string[];
  modules: Module[];
  skills: string[];
  learningOutcomes: string[];
  requirements: string;
  hasCertificate: boolean;
  hasDiscussion: boolean;
  hasQA: boolean;
  tags: string[];
  status: string;
}

interface CreateCourseProps {
  onNavigate: (path: string) => void;
  courseId?: string;
}

const CreateCourse: React.FC<CreateCourseProps> = ({ onNavigate, courseId }) => {
  const { user } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    fullDescription: '',
    category: 'Programming',
    difficulty: 'beginner',
    duration: '4',
    price: 0,
    language: ['English'],
    modules: [],
    skills: [],
    learningOutcomes: [''],
    requirements: '',
    hasCertificate: true,
    hasDiscussion: true,
    hasQA: true,
    tags: [],
    status: 'draft'
  });
  const [newSkill, setNewSkill] = useState('');
  const [newTag, setNewTag] = useState('');

  const categories = ['Programming', 'Data Science', 'Business', 'Design', 'Marketing', 'Other'];
  const availableSkills = ['Python', 'JavaScript', 'React', 'SQL', 'Data Analysis', 'Machine Learning', 'UI/UX', 'Project Management'];

  useEffect(() => {
    if (user && courseId) {
      fetchCourse();
    } else if (!user) {
      onNavigate('/auth/login');
    }
  }, [user, courseId]);

  const fetchCourse = async () => {
    const { data } = await supabase
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .single();

    if (data) {
      setFormData({
        title: data.title,
        description: data.description,
        fullDescription: data.description,
        category: data.category,
        difficulty: data.difficulty,
        duration: data.duration.replace(' weeks', ''),
        price: data.price / 100,
        language: data.language === 'both' ? ['English', 'Arabic'] : [data.language === 'en' ? 'English' : 'Arabic'],
        modules: data.modules || [],
        skills: data.skills || [],
        learningOutcomes: data.learning_outcomes || [''],
        requirements: data.requirements || '',
        hasCertificate: true,
        hasDiscussion: true,
        hasQA: true,
        tags: [],
        status: data.status
      });
    }
  };

  const addModule = () => {
    setFormData({
      ...formData,
      modules: [
        ...formData.modules,
        {
          id: Date.now().toString(),
          title: '',
          description: '',
          lessons: []
        }
      ]
    });
  };

  const removeModule = (moduleId: string) => {
    setFormData({
      ...formData,
      modules: formData.modules.filter(m => m.id !== moduleId)
    });
  };

  const updateModule = (moduleId: string, field: string, value: string) => {
    setFormData({
      ...formData,
      modules: formData.modules.map(m =>
        m.id === moduleId ? { ...m, [field]: value } : m
      )
    });
  };

  const addLesson = (moduleId: string) => {
    setFormData({
      ...formData,
      modules: formData.modules.map(m =>
        m.id === moduleId
          ? {
              ...m,
              lessons: [
                ...m.lessons,
                {
                  id: Date.now().toString(),
                  title: '',
                  type: 'video',
                  duration: 10,
                  content: ''
                }
              ]
            }
          : m
      )
    });
  };

  const removeLesson = (moduleId: string, lessonId: string) => {
    setFormData({
      ...formData,
      modules: formData.modules.map(m =>
        m.id === moduleId
          ? { ...m, lessons: m.lessons.filter(l => l.id !== lessonId) }
          : m
      )
    });
  };

  const updateLesson = (moduleId: string, lessonId: string, field: string, value: any) => {
    setFormData({
      ...formData,
      modules: formData.modules.map(m =>
        m.id === moduleId
          ? {
              ...m,
              lessons: m.lessons.map(l =>
                l.id === lessonId ? { ...l, [field]: value } : l
              )
            }
          : m
      )
    });
  };

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const addOutcome = () => {
    setFormData({ ...formData, learningOutcomes: [...formData.learningOutcomes, ''] });
  };

  const updateOutcome = (index: number, value: string) => {
    const outcomes = [...formData.learningOutcomes];
    outcomes[index] = value;
    setFormData({ ...formData, learningOutcomes: outcomes });
  };

  const removeOutcome = (index: number) => {
    setFormData({ ...formData, learningOutcomes: formData.learningOutcomes.filter((_, i) => i !== index) });
  };

  const addTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData({ ...formData, tags: [...formData.tags, newTag] });
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  const saveDraft = async () => {
    if (!formData.title) {
      alert('Please enter a course title');
      return;
    }

    setSaving(true);

    const { data: profile } = await supabase
      .from('profiles')
      .select('name')
      .eq('id', user!.id)
      .single();

    const courseData = {
      title: formData.title,
      description: formData.description || formData.fullDescription.slice(0, 200),
      instructor_id: user!.id,
      instructor_name: profile?.name || 'Unknown',
      category: formData.category,
      difficulty: formData.difficulty,
      duration: `${formData.duration} weeks`,
      price: Math.round(formData.price * 100),
      language: formData.language.includes('English') && formData.language.includes('Arabic') ? 'both' : formData.language.includes('English') ? 'en' : 'ar',
      modules: formData.modules,
      learning_outcomes: formData.learningOutcomes.filter(o => o.trim()),
      requirements: formData.requirements,
      skills: formData.skills,
      status: 'draft'
    };

    if (courseId) {
      await supabase.from('courses').update(courseData).eq('id', courseId);
    } else {
      await supabase.from('courses').insert([courseData]);
    }

    setSaving(false);
    alert('Course saved as draft');
  };

  const publishCourse = async () => {
    if (!formData.title || !formData.description || formData.modules.length === 0) {
      alert('Please complete all required fields:\n- Title\n- Description\n- At least one module');
      return;
    }

    setSaving(true);

    const { data: profile } = await supabase
      .from('profiles')
      .select('name')
      .eq('id', user!.id)
      .single();

    const courseData = {
      title: formData.title,
      description: formData.description || formData.fullDescription.slice(0, 200),
      instructor_id: user!.id,
      instructor_name: profile?.name || 'Unknown',
      category: formData.category,
      difficulty: formData.difficulty,
      duration: `${formData.duration} weeks`,
      price: Math.round(formData.price * 100),
      language: formData.language.includes('English') && formData.language.includes('Arabic') ? 'both' : formData.language.includes('English') ? 'en' : 'ar',
      modules: formData.modules,
      learning_outcomes: formData.learningOutcomes.filter(o => o.trim()),
      requirements: formData.requirements,
      skills: formData.skills,
      status: 'published'
    };

    if (courseId) {
      await supabase.from('courses').update(courseData).eq('id', courseId);
    } else {
      await supabase.from('courses').insert([courseData]);
    }

    setSaving(false);
    alert('Course published successfully!');
    onNavigate('/weeducate/courses');
  };

  const steps = [
    { number: 1, title: 'Basic Information' },
    { number: 2, title: 'Course Content' },
    { number: 3, title: 'Skills & Outcomes' },
    { number: 4, title: 'Requirements & Settings' },
    { number: 5, title: 'Preview & Publish' }
  ];

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 fade-in">
          <button
            onClick={() => onNavigate('/weeducate/courses')}
            className="flex items-center gap-2 mb-4 hover:underline"
            style={{ color: '#0052CC' }}
          >
            <ChevronLeft size={20} />
            Back to Courses
          </button>
          <h1 className="text-4xl font-bold mb-2">
            {courseId ? 'Edit Course' : 'Create New Course'}
          </h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Step {currentStep} of 5
          </p>
        </div>

        <div className="mb-8 fade-in" style={{ animationDelay: '50ms' }}>
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      currentStep >= step.number
                        ? 'text-white'
                        : 'bg-white/10'
                    }`}
                    style={{ backgroundColor: currentStep >= step.number ? '#0052CC' : undefined }}
                  >
                    {currentStep > step.number ? <Check size={20} /> : step.number}
                  </div>
                  <span className="text-xs mt-2 text-center hidden sm:block" style={{ color: 'var(--color-text-secondary)' }}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className="flex-1 h-1 mx-2 rounded"
                    style={{ backgroundColor: currentStep > step.number ? '#0052CC' : 'rgba(255, 255, 255, 0.1)' }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="glass rounded-xl p-6 sm:p-8 fade-in" style={{ animationDelay: '100ms' }}>
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Basic Information</h2>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Course Title <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input w-full"
                  placeholder="e.g., Python for Data Science"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Short Description <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input w-full"
                  rows={2}
                  placeholder="Brief description (1-2 lines)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Description
                </label>
                <textarea
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="input w-full"
                  rows={6}
                  placeholder="Detailed course description"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input w-full"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Difficulty Level</label>
                  <div className="flex gap-3">
                    {['beginner', 'intermediate', 'advanced'].map(level => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="difficulty"
                          value={level}
                          checked={formData.difficulty === level}
                          onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                          className="accent-blue-500"
                        />
                        <span className="text-sm capitalize">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Duration (weeks)</label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="input w-full"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Price ($USD)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className="input w-full"
                    min="0"
                    step="0.01"
                    placeholder="0 for free"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Language</label>
                <div className="flex gap-4">
                  {['English', 'Arabic'].map(lang => (
                    <label key={lang} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.language.includes(lang)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({ ...formData, language: [...formData.language, lang] });
                          } else {
                            setFormData({ ...formData, language: formData.language.filter(l => l !== lang) });
                          }
                        }}
                        className="accent-blue-500"
                      />
                      <span className="text-sm">{lang}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Course Content</h2>
                <button onClick={addModule} className="btn-primary text-sm" style={{ backgroundColor: '#0052CC' }}>
                  <Plus size={18} />
                  Add Module
                </button>
              </div>

              {formData.modules.length === 0 ? (
                <div className="text-center py-12">
                  <p style={{ color: 'var(--color-text-secondary)' }}>
                    No modules yet. Click "Add Module" to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {formData.modules.map((module, moduleIndex) => (
                    <div key={module.id} className="p-4 rounded-lg" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-lg font-semibold">Module {moduleIndex + 1}</h3>
                        <button
                          onClick={() => removeModule(module.id)}
                          className="p-1 hover:bg-white/10 rounded"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <input
                          type="text"
                          value={module.title}
                          onChange={(e) => updateModule(module.id, 'title', e.target.value)}
                          className="input w-full"
                          placeholder="Module title"
                        />

                        <textarea
                          value={module.description}
                          onChange={(e) => updateModule(module.id, 'description', e.target.value)}
                          className="input w-full"
                          rows={2}
                          placeholder="Module description"
                        />

                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <label className="text-sm font-semibold">Lessons</label>
                            <button
                              onClick={() => addLesson(module.id)}
                              className="text-sm flex items-center gap-1 hover:underline"
                              style={{ color: '#0052CC' }}
                            >
                              <Plus size={16} />
                              Add Lesson
                            </button>
                          </div>

                          <div className="space-y-3">
                            {module.lessons.map((lesson, lessonIndex) => (
                              <div key={lesson.id} className="p-3 rounded glass">
                                <div className="flex items-start gap-3">
                                  <div className="flex-1 space-y-2">
                                    <input
                                      type="text"
                                      value={lesson.title}
                                      onChange={(e) => updateLesson(module.id, lesson.id, 'title', e.target.value)}
                                      className="input w-full text-sm"
                                      placeholder={`Lesson ${lessonIndex + 1} title`}
                                    />

                                    <div className="grid grid-cols-2 gap-2">
                                      <select
                                        value={lesson.type}
                                        onChange={(e) => updateLesson(module.id, lesson.id, 'type', e.target.value)}
                                        className="input text-sm"
                                      >
                                        <option value="video">Video</option>
                                        <option value="text">Text</option>
                                        <option value="quiz">Quiz</option>
                                        <option value="assignment">Assignment</option>
                                      </select>

                                      <input
                                        type="number"
                                        value={lesson.duration}
                                        onChange={(e) => updateLesson(module.id, lesson.id, 'duration', parseInt(e.target.value))}
                                        className="input text-sm"
                                        placeholder="Duration (min)"
                                        min="1"
                                      />
                                    </div>
                                  </div>

                                  <button
                                    onClick={() => removeLesson(module.id, lesson.id)}
                                    className="p-1 hover:bg-white/10 rounded"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Skills & Learning Outcomes</h2>

              <div>
                <label className="block text-sm font-semibold mb-2">Skills Taught</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill(newSkill)}
                    className="input flex-1"
                    placeholder="Type skill name or select from list"
                  />
                  <button
                    onClick={() => addSkill(newSkill)}
                    className="btn-primary"
                    style={{ backgroundColor: '#0052CC' }}
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {availableSkills.map(skill => (
                    <button
                      key={skill}
                      onClick={() => addSkill(skill)}
                      className="px-3 py-1 rounded-full text-sm border hover:bg-white/10 transition-colors"
                      style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
                      disabled={formData.skills.includes(skill)}
                    >
                      {skill}
                    </button>
                  ))}
                </div>

                {formData.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2"
                        style={{ backgroundColor: '#0052CC', color: 'white' }}
                      >
                        {skill}
                        <button onClick={() => removeSkill(skill)}>
                          <Trash2 size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold">Learning Outcomes</label>
                  <button onClick={addOutcome} className="text-sm flex items-center gap-1 hover:underline" style={{ color: '#0052CC' }}>
                    <Plus size={16} />
                    Add Outcome
                  </button>
                </div>
                <p className="text-xs mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  What will students be able to do after completing this course?
                </p>

                <div className="space-y-3">
                  {formData.learningOutcomes.map((outcome, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={outcome}
                        onChange={(e) => updateOutcome(index, e.target.value)}
                        className="input flex-1"
                        placeholder={`Outcome ${index + 1}`}
                      />
                      {formData.learningOutcomes.length > 1 && (
                        <button
                          onClick={() => removeOutcome(index)}
                          className="p-2 hover:bg-white/10 rounded"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Requirements & Settings</h2>

              <div>
                <label className="block text-sm font-semibold mb-2">Prerequisites</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="input w-full"
                  rows={3}
                  placeholder="Any prerequisites or requirements? (Optional)"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-semibold">Course Features</label>

                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5">
                  <input
                    type="checkbox"
                    checked={formData.hasCertificate}
                    onChange={(e) => setFormData({ ...formData, hasCertificate: e.target.checked })}
                    className="accent-blue-500"
                  />
                  <div>
                    <p className="font-medium">Certificate Upon Completion</p>
                    <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      Students receive a certificate when they complete the course
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5">
                  <input
                    type="checkbox"
                    checked={formData.hasDiscussion}
                    onChange={(e) => setFormData({ ...formData, hasDiscussion: e.target.checked })}
                    className="accent-blue-500"
                  />
                  <div>
                    <p className="font-medium">Discussion Forum</p>
                    <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      Enable discussion forum for students
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-white/5">
                  <input
                    type="checkbox"
                    checked={formData.hasQA}
                    onChange={(e) => setFormData({ ...formData, hasQA: e.target.checked })}
                    className="accent-blue-500"
                  />
                  <div>
                    <p className="font-medium">Q&A Section</p>
                    <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      Students can ask questions directly
                    </p>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Course Tags (Optional)</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    className="input flex-1"
                    placeholder="Add tags to help students find your course"
                  />
                  <button onClick={addTag} className="btn-primary" style={{ backgroundColor: '#0052CC' }}>
                    Add
                  </button>
                </div>

                {formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-sm flex items-center gap-2 bg-white/10"
                      >
                        {tag}
                        <button onClick={() => removeTag(tag)}>
                          <Trash2 size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Preview & Publish</h2>

              <div className="p-6 rounded-lg" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <h3 className="text-2xl font-bold mb-2">{formData.title || 'Course Title'}</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  {formData.description || 'Course description'}
                </p>

                <div className="flex flex-wrap gap-4 mb-4 text-sm">
                  <span>📚 {formData.category}</span>
                  <span>📊 {formData.difficulty}</span>
                  <span>⏱️ {formData.duration} weeks</span>
                  <span>💰 {formData.price > 0 ? `$${formData.price}` : 'Free'}</span>
                  <span>🌐 {formData.language.join(', ')}</span>
                </div>

                {formData.skills.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map(skill => (
                        <span key={skill} className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#0052CC', color: 'white' }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {formData.modules.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold mb-2">Course Content:</p>
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      {formData.modules.length} modules • {formData.modules.reduce((sum, m) => sum + m.lessons.length, 0)} lessons
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-lg" style={{ backgroundColor: '#0052CC20', borderLeft: '4px solid #0052CC' }}>
                <p className="text-sm font-semibold mb-1">Ready to publish?</p>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Once published, your course will be visible to all students on WeLearn.
                </p>
              </div>

              {(!formData.title || !formData.description || formData.modules.length === 0) && (
                <div className="p-4 rounded-lg" style={{ backgroundColor: '#EF444420', borderLeft: '4px solid #EF4444' }}>
                  <p className="text-sm font-semibold mb-1">Missing required fields</p>
                  <ul className="text-sm list-disc list-inside" style={{ color: 'var(--color-text-secondary)' }}>
                    {!formData.title && <li>Course title</li>}
                    {!formData.description && <li>Course description</li>}
                    {formData.modules.length === 0 && <li>At least one module</li>}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <div className="flex gap-3">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="btn-secondary"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={saveDraft}
                disabled={saving}
                className="btn-secondary"
              >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save Draft'}
              </button>

              {currentStep < 5 ? (
                <button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="btn-primary"
                  style={{ backgroundColor: '#0052CC' }}
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  onClick={publishCourse}
                  disabled={saving}
                  className="btn-primary"
                  style={{ backgroundColor: '#0052CC' }}
                >
                  <Eye size={18} />
                  {saving ? 'Publishing...' : 'Publish Course'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCourse;
