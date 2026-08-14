import React, { useState } from 'react';

/**
 * Reusable ProfileAvatar Component
 * Handles image rendering with automatic fallback to student/admin initials.
 */
export function getInitials(name = '') {
  if (!name || typeof name !== 'string') return 'AK';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function ProfileAvatar({ src, name = 'Afnan Khan', size = 'md', className = '' }) {
  const [hasError, setHasError] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs font-bold border',
    md: 'w-10 h-10 text-sm font-bold border-2',
    lg: 'w-12 h-12 text-base font-bold border-2',
    xl: 'w-24 h-24 text-2xl font-black border-4'
  };

  const currentSizeClass = sizeClasses[size] || sizeClasses.md;
  const initials = getInitials(name);

  // If no source provided or previous image loading error occurred, display initials fallback
  if (!src || hasError) {
    return (
      <div
        className={`${currentSizeClass} rounded-full bg-[#211827] text-[#C9824B] border-[#C9824B] flex items-center justify-center shadow-md select-none transition-transform hover:scale-105 ${className}`}
        title={name}
        aria-label={`${name} avatar initials ${initials}`}
      >
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setHasError(true)}
      className={`${currentSizeClass} rounded-full object-cover border-[#C9824B] shadow-md transition-transform hover:scale-105 ${className}`}
    />
  );
}
