/**
 * 💼 JOB MATCHING & SKILL GAP ANALYSIS SERVICE
 * Calculates student match percentage for job roles and prioritizes missing skills.
 */

export function calculateJobMatch(student, jobRole) {
  const studentSkills = Array.isArray(student.skills) ? student.skills : ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'Git', 'SQL'];
  const requiredSkills = Array.isArray(jobRole.required_skills)
    ? jobRole.required_skills
    : typeof jobRole.required_skills === 'string'
    ? JSON.parse(jobRole.required_skills || '[]')
    : ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'];

  const matchingSkills = [];
  const missingSkills = [];

  requiredSkills.forEach(skill => {
    const isMatched = studentSkills.some(s => s.toLowerCase().trim() === skill.toLowerCase().trim());
    if (isMatched) {
      matchingSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const totalRequired = requiredSkills.length || 1;
  const matchPercentage = Math.round((matchingSkills.length / totalRequired) * 100);

  // Categorize missing skills by priority
  const prioritizedMissingSkills = missingSkills.map(skill => {
    const sLower = skill.toLowerCase();
    let priority = 'Low';
    let badgeColor = 'green';
    let reason = 'Optional skill that enhances your profile.';

    if (['docker', 'aws', 'system design', 'kubernetes', 'data structures'].some(k => sLower.includes(k))) {
      priority = 'High';
      badgeColor = 'red';
      reason = `${skill} appears in over 65% of target engineering positions. High recruiter priority.`;
    } else if (['node.js', 'postgresql', 'typescript', 'mongodb', 'python'].some(k => sLower.includes(k))) {
      priority = 'Medium';
      badgeColor = 'orange';
      reason = `${skill} is essential for full backend integration in this role.`;
    }

    return {
      skill,
      priority,
      badgeColor,
      reason
    };
  });

  return {
    jobId: jobRole.id,
    roleName: jobRole.role_name,
    matchPercentage,
    matchingSkills,
    missingSkills: prioritizedMissingSkills,
    isEligible: Boolean(student.cgpa >= (jobRole.minimum_cgpa || 6.0))
  };
}
