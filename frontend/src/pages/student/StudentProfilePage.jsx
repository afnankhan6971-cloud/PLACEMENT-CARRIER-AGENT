import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import ProfileAvatar from '../../components/common/ProfileAvatar';
import { supabase, isSupabaseConfigured } from '../../services/supabaseClient';
import {
  User,
  Mail,
  Phone,
  Building,
  BookOpen,
  Award,
  GitBranch,
  Share2,
  Globe,
  Save,
  CheckCircle2,
  AlertTriangle,
  UploadCloud,
  Trash2,
  Camera,
  X
} from 'lucide-react';

export default function StudentProfilePage() {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || 'Afnan Khan',
    email: user?.email || 'student@example.com',
    phone: user?.phone || '+91 98765 43210',
    college: user?.college || 'University Institute of Technology',
    branch: user?.branch || 'Computer Science & Engineering',
    cgpa: user?.cgpa || 8.2,
    backlogs: user?.backlogs || 0,
    percentage_10: user?.percentage_10 || 88.5,
    percentage_12: user?.percentage_12 || 86.0,
    graduation_year: user?.graduation_year || 2026,
    github: user?.github || 'https://github.com/aarav-sharma-dev',
    linkedin: user?.linkedin || 'https://linkedin.com/in/aarav-sharma',
    portfolio: user?.portfolio || ''
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);

  // Profile completion calculation
  const missingItems = [];
  if (!formData.portfolio) missingItems.push('Portfolio Website');
  if (!formData.github) missingItems.push('GitHub Profile Link');
  if (!formData.linkedin) missingItems.push('LinkedIn Network Link');

  const completionScore = Math.max(50, 100 - missingItems.length * 10);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const showError = (msg) => {
    setErrorMessage(msg);
    setTimeout(() => setErrorMessage(''), 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setSavedSuccess(true);
    showToast('Profile details updated successfully!');
    setTimeout(() => setSavedSuccess(false), 3500);
  };

  // Profile Image Upload Handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 1. File Type Validation
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      showError('Invalid file type! Please upload a JPG, JPEG, PNG, or WEBP image.');
      return;
    }

    // 2. File Size Validation (Max 5MB)
    const maxSizeInBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeInBytes) {
      showError('File size exceeds 5 MB limit! Please choose a smaller photo.');
      return;
    }

    setUploading(true);
    setErrorMessage('');

    try {
      let avatarUrl = null;

      // Upload to Supabase Storage if configured
      if (isSupabaseConfigured && user?.id) {
        const fileExt = file.name.split('.').pop();
        const filePath = `avatars/${user.id}_${Date.now()}.${fileExt}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('profile-images')
          .upload(filePath, file, { upsert: true });

        if (!uploadError && uploadData) {
          const { data: publicUrlData } = supabase.storage
            .from('profile-images')
            .getPublicUrl(filePath);
          avatarUrl = publicUrlData.publicUrl;
        }
      }

      // Local Base64 FileReader Fallback if Supabase storage is offline or unavailable
      if (!avatarUrl) {
        avatarUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = (err) => reject(err);
          reader.readAsDataURL(file);
        });
      }

      // Update AuthContext state immediately
      updateProfile({ avatar_url: avatarUrl });
      showToast('Profile picture updated successfully!');
    } catch (err) {
      showError('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  // Remove Photo Handler
  const handleConfirmRemovePhoto = () => {
    updateProfile({ avatar_url: null });
    setShowRemoveConfirm(false);
    showToast('Profile picture removed. Initials will be displayed as fallback.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[#211A24] dark:text-[#F8F3EA]">My Academic & Placement Profile</h1>
        <p className="text-xs text-[#625765] dark:text-[#A396A8] mt-1">
          Keep your CGPA, backlogs, profile picture, and project links updated for accurate eligibility validation.
        </p>
      </div>

      {/* Success Toast */}
      {toastMessage && (
        <div className="p-4 rounded-2xl bg-[#3FA37C]/15 border border-[#3FA37C]/40 text-[#3FA37C] text-xs font-bold flex items-center justify-between shadow-lg animate-in fade-in duration-300">
          <div className="flex items-center space-x-2">
            <CheckCircle2 size={18} />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage('')} className="p-1 hover:opacity-75">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Error Banner */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-[#B85C52]/15 border border-[#B85C52]/40 text-[#B85C52] text-xs font-bold flex items-center justify-between shadow-lg animate-in fade-in duration-300">
          <div className="flex items-center space-x-2">
            <AlertTriangle size={18} />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage('')} className="p-1 hover:opacity-75">
            <X size={14} />
          </button>
        </div>
      )}

      {/* PROFILE AVATAR MANAGEMENT CARD (Requirements #12-#19) */}
      <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-5">
          <div className="relative">
            <ProfileAvatar src={user?.avatar_url} name={user?.name || 'Afnan Khan'} size="xl" />
            <label
              htmlFor="avatar-file-input"
              className="absolute bottom-0 right-0 p-2 rounded-full bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] cursor-pointer shadow-lg transition-transform hover:scale-110"
              title="Upload new photo"
              aria-label="Upload profile picture"
            >
              <Camera size={16} />
              <input
                id="avatar-file-input"
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-base text-[#211A24] dark:text-[#F8F3EA]">{user?.name || 'Afnan Khan'}</h3>
            <p className="text-xs text-[#625765] dark:text-[#A396A8]">{user?.branch || 'Computer Science & Engineering'} • {user?.graduation_year || 2026}</p>
            <p className="text-[11px] text-[#C9824B] font-semibold">
              {user?.avatar_url ? 'Custom Profile Picture Active' : 'Fallback Initials Avatar Active'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor="avatar-file-input"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <UploadCloud size={16} />
            <span>{uploading ? 'Uploading...' : user?.avatar_url ? 'Change Photo' : 'Upload Photo'}</span>
          </label>

          {user?.avatar_url && (
            <button
              type="button"
              onClick={() => setShowRemoveConfirm(true)}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-[#B85C52]/10 hover:bg-[#B85C52]/20 border border-[#B85C52]/30 text-[#B85C52] font-bold text-xs transition-colors"
            >
              <Trash2 size={15} />
              <span>Remove Photo</span>
            </button>
          )}
        </div>
      </div>

      {/* Remove Photo Confirmation Modal */}
      {showRemoveConfirm && (
        <div className="fixed inset-0 z-50 bg-[#17121C]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] rounded-3xl p-6 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#B85C52]/10 text-[#B85C52] flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <h3 className="font-bold text-base text-[#211A24] dark:text-[#F8F3EA]">Remove Profile Picture?</h3>
            <p className="text-xs text-[#625765] dark:text-[#A396A8]">
              Your photo will be deleted and replaced with your initials fallback ({user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AK'}).
            </p>
            <div className="flex items-center justify-center space-x-3 pt-2">
              <button
                onClick={() => setShowRemoveConfirm(false)}
                className="px-4 py-2 rounded-xl bg-[#EFE6D8] dark:bg-[#17121C] text-[#211A24] dark:text-[#F8F3EA] text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRemovePhoto}
                className="px-5 py-2 rounded-xl bg-[#B85C52] hover:bg-[#B85C52]/90 text-white text-xs font-bold shadow-md"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Completion Animated Progress Card */}
      <div className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-lg space-y-4 text-[#F8F3EA]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-[#F8F3EA]">Profile Readiness Score</h3>
            <p className="text-xs text-[#A396A8]">Complete all profile sections for maximum job matches.</p>
          </div>
          <span className="text-xl font-black text-[#C9824B]">{completionScore}%</span>
        </div>

        {/* Progress bar */}
        <div className="h-3 w-full bg-[#17121C] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#C9824B] to-[#3FA37C] rounded-full transition-all duration-500"
            style={{ width: `${completionScore}%` }}
          ></div>
        </div>

        {missingItems.length > 0 && (
          <div className="p-3 rounded-xl bg-[#C9824B]/10 border border-[#C9824B]/30 text-xs text-[#E09A63] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle size={16} />
              <span>Missing: {missingItems.join(', ')}</span>
            </div>
          </div>
        )}
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] border-b border-[#D8CEC1] dark:border-[#3A2D40] pb-2">
            Personal & Contact Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Academic Details */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] border-b border-[#D8CEC1] dark:border-[#3A2D40] pb-2">
            Academic Performance Credentials
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Engineering Branch</label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
              >
                <option>Computer Science & Engineering</option>
                <option>Information Technology</option>
                <option>Electronics & Communication</option>
                <option>Electrical & Electronics</option>
                <option>Mechanical Engineering</option>
                <option>Civil Engineering</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Graduation Year</label>
              <select
                name="graduation_year"
                value={formData.graduation_year}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
              >
                <option value={2026}>2026 Batch</option>
                <option value={2027}>2027 Batch</option>
                <option value={2028}>2028 Batch</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Current CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#C9824B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Active Backlogs</label>
              <input
                type="number"
                min="0"
                name="backlogs"
                value={formData.backlogs}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#B85C52]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">10th Marks (%)</label>
              <input
                type="number"
                step="0.1"
                name="percentage_10"
                value={formData.percentage_10}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#211A24] dark:text-[#F8F3EA]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">12th Marks (%)</label>
              <input
                type="number"
                step="0.1"
                name="percentage_12"
                value={formData.percentage_12}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#211A24] dark:text-[#F8F3EA]"
              />
            </div>
          </div>
        </div>

        {/* Portfolio Links */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] border-b border-[#D8CEC1] dark:border-[#3A2D40] pb-2">
            Professional Web Profiles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">GitHub Profile</label>
              <div className="relative">
                <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
                <input
                  type="text"
                  name="github"
                  value={formData.github}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">LinkedIn Profile</label>
              <div className="relative">
                <Share2 className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
                <input
                  type="text"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Portfolio URL</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
                <input
                  type="text"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="https://yourportfolio.dev"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-md transition-all flex items-center space-x-2"
        >
          <Save size={16} />
          <span>Save Profile Changes</span>
        </button>
      </form>
    </div>
  );
}
