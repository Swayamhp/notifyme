"use client";

import { useState, useCallback, ChangeEvent, useRef } from "react";
import { 
  DocumentTextIcon, 
  XMarkIcon, 
  PlusIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  LinkIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  UserIcon,
  BriefcaseIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

// Types
interface Experience {
  company: string;
  role: string; 
  years: string;
}

interface Education {
  school: string;
  degree: string;
  year: string;
}

interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  location: string;
  skills: string;
  coverLetter: string;
  resume: File | null;
  experiences: Experience[];
  education: Education[];
}

// Default values
const DEFAULT_EXPERIENCE: Experience = { company: "", role: "", years: "" };
const DEFAULT_EDUCATION: Education = { school: "", degree: "", year: "" };

const INITIAL_PROFILE: ProfileData = {
  fullName: "",
  email: "",
  phone: "",
  linkedin: "",
  github: "",
  portfolio: "",
  location: "",
  skills: "",
  coverLetter: "",
  resume: null,
  experiences: [{ ...DEFAULT_EXPERIENCE }],
  education: [{ ...DEFAULT_EDUCATION }]
};

export default function MyData() {
  const [profile, setProfile] = useState<ProfileData>(INITIAL_PROFILE);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle input changes
  const handleChange = useCallback((
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  }, []);

  // Handle file upload
  const handleResumeUpload = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (!validTypes.includes(file.type)) {
        alert('Please upload PDF or Word documents only');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }

      setProfile(prev => ({ ...prev, resume: file }));
    }
  }, []);

  const handleRemoveResume = useCallback(() => {
    setProfile(prev => ({ ...prev, resume: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  // Experience handlers
  const addExperience = useCallback(() => {
    setProfile(prev => ({
      ...prev,
      experiences: [...prev.experiences, { ...DEFAULT_EXPERIENCE }]
    }));
  }, []);

  const removeExperience = useCallback((index: number) => {
    setProfile(prev => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index)
    }));
  }, []);

  const handleExperienceChange = useCallback((
    index: number,
    field: keyof Experience,
    value: string
  ) => {
    setProfile(prev => ({
      ...prev,
      experiences: prev.experiences.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  }, []);

  // Education handlers
  const addEducation = useCallback(() => {
    setProfile(prev => ({
      ...prev,
      education: [...prev.education, { ...DEFAULT_EDUCATION }]
    }));
  }, []);

  const removeEducation = useCallback((index: number) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  }, []);

  const handleEducationChange = useCallback((
    index: number,
    field: keyof Education,
    value: string
  ) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  }, []);

  // Save handler
  const handleSave = useCallback(async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Profile saved:', profile);
      setSaveSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to save profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }, [profile]);

  return (
    <div 
      className="min-h-screen"
      style={{ backgroundColor: 'var(--color-bg-main)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with gradient using accent colors */}
        <div className="mb-8 relative">
          <div 
            className="absolute inset-0 rounded-2xl opacity-20"
            style={{ 
              background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%)'
            }}
          />
          <div className="relative py-6">
            <h1 
              className="text-4xl font-bold"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Application Profile
            </h1>
            <p 
              className="mt-2 text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Fill once. AI will automatically use this data for job applications.
            </p>
          </div>
        </div>

        {/* Success Toast */}
        {saveSuccess && (
          <div 
            className="mb-4 p-4 rounded-lg flex items-center gap-3 animate-slideDown"
            style={{ 
              backgroundColor: 'var(--color-success)',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <CheckCircleIcon className="w-5 h-5 text-white" />
            <span className="text-white font-medium">Profile saved successfully!</span>
          </div>
        )}

        <div className="space-y-6">
          {/* Personal Information */}
          <Section title="Personal Information">
            <Input
              label="Full Name"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              icon={<UserIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="john@example.com"
              icon={<EnvelopeIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={profile.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
              icon={<PhoneIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
            <Input
              label="Location"
              name="location"
              value={profile.location}
              onChange={handleChange}
              placeholder="San Francisco, CA"
              icon={<MapPinIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
          </Section>

          {/* Professional Links */}
          <Section title="Professional Links">
            <Input
              label="LinkedIn Profile"
              name="linkedin"
              value={profile.linkedin}
              onChange={handleChange}
              placeholder="linkedin.com/in/johndoe"
              icon={<LinkIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
            <Input
              label="GitHub Profile"
              name="github"
              value={profile.github}
              onChange={handleChange}
              placeholder="github.com/johndoe"
              icon={<LinkIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
            <Input
              label="Portfolio Website"
              name="portfolio"
              value={profile.portfolio}
              onChange={handleChange}
              placeholder="johndoe.com"
              icon={<LinkIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
            />
          </Section>

          {/* Work Experience */}
          <Section title="Work Experience">
            {profile.experiences.map((exp, index) => (
              <div key={index} className="col-span-2 relative group">
                <div 
                  className="rounded-xl p-5 transition-all hover:shadow-lg"
                  style={{ 
                    backgroundColor: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border-default)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      label="Company"
                      value={exp.company}
                      onChange={(e) => handleExperienceChange(index, "company", e.target.value)}
                      placeholder="Company name"
                      icon={<BuildingOfficeIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
                    />
                    <Input
                      label="Role"
                      value={exp.role}
                      onChange={(e) => handleExperienceChange(index, "role", e.target.value)}
                      placeholder="Job title"
                    />
                    <Input
                      label="Years"
                      value={exp.years}
                      onChange={(e) => handleExperienceChange(index, "years", e.target.value)}
                      placeholder="2020 - Present"
                    />
                  </div>
                  {profile.experiences.length > 1 && (
                    <button
                      onClick={() => removeExperience(index)}
                      className="absolute -top-2 -right-2 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                      style={{ 
                        backgroundColor: 'var(--color-danger)',
                        boxShadow: 'var(--shadow-md)'
                      }}
                      aria-label="Remove experience"
                    >
                      <XMarkIcon className="w-4 h-4 text-white" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={addExperience}
              className="col-span-2 flex items-center justify-center gap-2 py-3 px-4 border-2 border-dashed rounded-xl transition-all hover:scale-[1.02]"
              style={{ 
                borderColor: 'var(--color-border-strong)',
                color: 'var(--color-accent)'
              }}
            >
              <PlusIcon className="w-5 h-5" />
              <span className="font-medium">Add Experience</span>
            </button>
          </Section>

          {/* Education */}
          <Section title="Education">
            {profile.education.map((edu, index) => (
              <div key={index} className="col-span-2 relative group">
                <div 
                  className="rounded-xl p-5 transition-all hover:shadow-lg"
                  style={{ 
                    backgroundColor: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border-default)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      label="School / University"
                      value={edu.school}
                      onChange={(e) => handleEducationChange(index, "school", e.target.value)}
                      placeholder="Institution name"
                      icon={<AcademicCapIcon className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
                    />
                    <Input
                      label="Degree"
                      value={edu.degree}
                      onChange={(e) => handleEducationChange(index, "degree", e.target.value)}
                      placeholder="Bachelor's in CS"
                    />
                    <Input
                      label="Graduation Year"
                      value={edu.year}
                      onChange={(e) => handleEducationChange(index, "year", e.target.value)}
                      placeholder="2023"
                    />
                  </div>
                  {profile.education.length > 1 && (
                    <button
                      onClick={() => removeEducation(index)}
                      className="absolute -top-2 -right-2 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                      style={{ 
                        backgroundColor: 'var(--color-danger)',
                        boxShadow: 'var(--shadow-md)'
                      }}
                      aria-label="Remove education"
                    >
                      <XMarkIcon className="w-4 h-4 text-white" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={addEducation}
              className="col-span-2 flex items-center justify-center gap-2 py-3 px-4 border-2 border-dashed rounded-xl transition-all hover:scale-[1.02]"
              style={{ 
                borderColor: 'var(--color-border-strong)',
                color: 'var(--color-accent)'
              }}
            >
              <PlusIcon className="w-5 h-5" />
              <span className="font-medium">Add Education</span>
            </button>
          </Section>

          {/* Skills */}
          <Section title="Skills">
            <Textarea
              label="Skills (comma separated)"
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              placeholder="React, TypeScript, Node.js, Python, AWS..."
              className="col-span-2"
            />
          </Section>

          {/* Resume Upload */}
          <Section title="Resume Upload">
            <div className="col-span-2">
              <label 
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Upload Resume (PDF, DOC, DOCX - max 5MB)
              </label>
              <div 
                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-xl transition-colors"
                style={{ 
                  borderColor: 'var(--color-border-default)',
                  backgroundColor: 'var(--color-bg-muted)'
                }}
              >
                <div className="space-y-1 text-center">
                  <DocumentTextIcon 
                    className="mx-auto h-12 w-12" 
                    style={{ color: 'var(--color-text-muted)' }}
                  />
                  <div className="flex text-sm">
                    <label 
                      htmlFor="file-upload" 
                      className="relative cursor-pointer rounded-md font-medium hover:opacity-80 transition-opacity"
                      style={{ color: 'var(--color-accent)' }}
                    >
                      <span>Upload a file</span>
                      <input
                        id="file-upload"
                        ref={fileInputRef}
                        type="file"
                        className="sr-only"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeUpload}
                      />
                    </label>
                    <p style={{ color: 'var(--color-text-muted)' }} className="pl-1">
                      or drag and drop
                    </p>
                  </div>
                  {profile.resume && (
                    <div 
                      className="mt-2 flex items-center justify-between p-2 rounded-lg"
                      style={{ 
                        backgroundColor: 'var(--color-bg-surface)',
                        border: '1px solid var(--color-border-light)'
                      }}
                    >
                      <span 
                        className="text-sm truncate max-w-xs"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        {profile.resume.name}
                      </span>
                      <button
                        onClick={handleRemoveResume}
                        className="ml-2 hover:opacity-80 transition-opacity"
                        style={{ color: 'var(--color-danger)' }}
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Section>

          {/* Default Cover Letter */}
          <Section title="Default Cover Letter">
            <Textarea
              label="Cover Letter Template"
              name="coverLetter"
              value={profile.coverLetter}
              onChange={handleChange}
              placeholder="Write your default cover letter template here..."
              rows={6}
              className="col-span-2"
            />
          </Section>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-8 py-3 rounded-xl text-white font-semibold transition-all hover:scale-105 active:scale-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{ 
                backgroundColor: 'var(--color-accent)',
                boxShadow: 'var(--shadow-lg)',
                borderRadius: 'var(--radius-btn)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-accent)'}
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Saving...
                </span>
              ) : (
                'Save Application Profile'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Add animation keyframes */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

// Reusable Components
function Section({ 
  title, 
  children 
}: { 
  title: string; 
  children: React.ReactNode;
}) {
  return (
    <div 
      className="rounded-xl overflow-hidden"
      style={{ 
        backgroundColor: 'var(--color-bg-card)',
        border: '1px solid var(--color-border-default)',
        boxShadow: 'var(--shadow-md)'
      }}
    >
      <div 
        className="px-6 py-4"
        style={{ 
          backgroundColor: 'var(--color-primary)',
          borderBottom: '1px solid var(--color-border-light)'
        }}
      >
        <h3 
          className="text-lg font-semibold"
          style={{ color: 'var(--color-text-primary)' }}
        >
          {title}
        </h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {children}
        </div>
      </div>
    </div>
  );
}

function Input({ 
  label, 
  icon, 
  className = "",
  ...props 
}: { 
  label: string; 
  icon?: React.ReactNode; 
  className?: string;
  [key: string]: any;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label 
        className="text-xs font-medium uppercase tracking-wide flex items-center gap-1"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {icon}
        {label}
      </label>
      <input
        {...props}
        className="w-full px-4 py-2.5 text-sm rounded-lg outline-none transition-all focus:ring-2"
        style={{ 
          backgroundColor: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border-default)',
          color: 'var(--color-text-primary)',
          borderRadius: 'var(--radius-btn)'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'var(--color-accent)';
          e.target.style.boxShadow = '0 0 0 2px var(--color-accent-soft)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'var(--color-border-default)';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}

function Textarea({ 
  label, 
  className = "",
  ...props 
}: { 
  label: string; 
  className?: string;
  [key: string]: any;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label 
        className="text-xs font-medium uppercase tracking-wide"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {label}
      </label>
      <textarea
        {...props}
        className="w-full px-4 py-3 text-sm rounded-lg outline-none transition-all resize-none focus:ring-2"
        style={{ 
          backgroundColor: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border-default)',
          color: 'var(--color-text-primary)',
          borderRadius: 'var(--radius-btn)'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'var(--color-accent)';
          e.target.style.boxShadow = '0 0 0 2px var(--color-accent-soft)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'var(--color-border-default)';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}