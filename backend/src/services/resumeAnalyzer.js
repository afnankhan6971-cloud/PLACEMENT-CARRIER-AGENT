/**
 * 📄 RESUME ANALYZER & IMPROVEMENT ENGINE
 * Generates ATS breakdown, truthful suggestions, and section scoring.
 * Strict Rule: Never invent false credentials, skills, or experience.
 */

export function analyzeResumeContent(fileContentText = '', fileName = 'Resume.pdf', studentProfile = {}) {
  // Mock parser / text analysis algorithm
  const textLower = fileContentText.toLowerCase();

  // Section Checks
  const hasContact = textLower.includes('@') || textLower.includes('phone') || textLower.includes('email');
  const hasSkillsSection = textLower.includes('skill') || textLower.includes('technologies');
  const hasProjectsSection = textLower.includes('project') || textLower.includes('built');
  const hasEducationSection = textLower.includes('education') || textLower.includes('b.tech') || textLower.includes('cgpa');
  const hasExperienceSection = textLower.includes('experience') || textLower.includes('internship') || textLower.includes('work');
  const hasMetrics = /\d+%/g.test(fileContentText) || /\$\d+/g.test(fileContentText) || /increased|reduced|improved|built/gi.test(fileContentText);
  const hasGitHub = textLower.includes('github.com') || Boolean(studentProfile.github);
  const hasLinkedIn = textLower.includes('linkedin.com') || Boolean(studentProfile.linkedin);

  // Calculate section scores
  const sectionScores = {
    ats: Math.min(100, Math.max(50, 60 + (hasContact ? 15 : 0) + (hasSkillsSection ? 15 : 0) + (hasProjectsSection ? 10 : 0))),
    skills: hasSkillsSection ? 85 : 55,
    projects: hasProjectsSection ? (hasMetrics ? 88 : 72) : 50,
    experience: hasExperienceSection ? 80 : 60,
    education: hasEducationSection ? 90 : 65,
    achievements: hasMetrics ? 82 : 62,
    links: (hasGitHub ? 10 : 0) + (hasLinkedIn ? 10 : 0) + 70,
    formatting: 85
  };

  const totalScore = Math.round(
    (sectionScores.ats * 0.25) +
    (sectionScores.skills * 0.20) +
    (sectionScores.projects * 0.20) +
    (sectionScores.education * 0.15) +
    (sectionScores.links * 0.10) +
    (sectionScores.formatting * 0.10)
  );

  const problemsFound = [];
  const suggestions = [];

  if (!hasMetrics) {
    problemsFound.push({
      type: 'warning',
      title: 'Missing Measurable Achievements',
      description: 'Project descriptions lack quantifiable impact metrics (e.g. "% performance improvement", "users handled").'
    });
    suggestions.push({
      category: 'Projects',
      action: 'Quantify your existing project contributions by stating exact numbers, e.g. "Optimized API load time by 35%".'
    });
  }

  if (!hasGitHub || !hasLinkedIn) {
    problemsFound.push({
      type: 'warning',
      title: 'Missing Professional Web Links',
      description: 'GitHub repository or LinkedIn profile URL was not detected.'
    });
    suggestions.push({
      category: 'Links',
      action: 'Include clickable hyperlinks to your GitHub profile and LinkedIn network at the header of your resume.'
    });
  }

  if (sectionScores.skills < 80) {
    problemsFound.push({
      type: 'warning',
      title: 'Weak Tech Keyword Density',
      description: 'Core industry skills (e.g. REST API, Git, SQL) are missing explicit keyword highlights.'
    });
    suggestions.push({
      category: 'Skills',
      action: 'Organize tech stack into clear categories: Programming Languages, Frameworks, Databases, Tools.'
    });
  }

  if (problemsFound.length === 0) {
    suggestions.push({
      category: 'General',
      action: 'Your resume is well-formatted and ATS optimized! Ensure you tailor job title keywords for each specific company application.'
    });
  }

  return {
    fileName,
    score: totalScore,
    sectionScores,
    problemsFound,
    suggestions
  };
}
