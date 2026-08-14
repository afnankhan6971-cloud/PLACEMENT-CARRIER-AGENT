/**
 * 🎓 PLACEMENT ELIGIBILITY ENGINE (CORE HACKATHON LOGIC)
 * Evaluates student profiles against company rules deterministically.
 * Provides granular passed & failed criteria breakdowns with explicit human-readable reasons.
 */

export function evaluateStudentEligibility(student, companyRule, companyName = 'Target Company') {
  const passedCriteria = [];
  const failedCriteria = [];
  const reasons = [];

  // 1. CGPA Criterion
  const minCGPA = Number(companyRule.min_cgpa || companyRule.minimum_cgpa || 7.0);
  const studentCGPA = Number(student.cgpa || 0);
  if (studentCGPA >= minCGPA) {
    passedCriteria.push({
      key: 'cgpa',
      label: 'CGPA Requirement',
      studentValue: studentCGPA,
      requiredValue: minCGPA,
      message: `CGPA ${studentCGPA} meets the minimum requirement of ${minCGPA}.`
    });
  } else {
    failedCriteria.push({
      key: 'cgpa',
      label: 'CGPA Requirement',
      studentValue: studentCGPA,
      requiredValue: minCGPA,
      message: `CGPA ${studentCGPA} is below the required ${minCGPA}.`
    });
    reasons.push(`CGPA ${studentCGPA} is below the required ${minCGPA}.`);
  }

  // 2. Active Backlogs Criterion
  const maxBacklogs = Number(companyRule.max_backlogs ?? 0);
  const studentBacklogs = Number(student.backlogs ?? 0);
  if (studentBacklogs <= maxBacklogs) {
    passedCriteria.push({
      key: 'backlogs',
      label: 'Active Backlogs',
      studentValue: studentBacklogs,
      requiredValue: maxBacklogs,
      message: `Active backlogs (${studentBacklogs}) is within allowed maximum (${maxBacklogs}).`
    });
  } else {
    failedCriteria.push({
      key: 'backlogs',
      label: 'Active Backlogs',
      studentValue: studentBacklogs,
      requiredValue: maxBacklogs,
      message: `Has ${studentBacklogs} active backlogs, but maximum allowed is ${maxBacklogs}.`
    });
    reasons.push(`Has ${studentBacklogs} active backlogs, but maximum allowed is ${maxBacklogs}.`);
  }

  // 3. Branch Criterion
  const eligibleBranches = Array.isArray(companyRule.eligible_branches)
    ? companyRule.eligible_branches
    : typeof companyRule.eligible_branches === 'string'
    ? JSON.parse(companyRule.eligible_branches || '[]')
    : [];

  const studentBranch = student.branch || '';
  const isBranchEligible = eligibleBranches.length === 0 || 
    eligibleBranches.includes('All Engineering Branches') ||
    eligibleBranches.some(b => b.toLowerCase().trim() === studentBranch.toLowerCase().trim());

  if (isBranchEligible) {
    passedCriteria.push({
      key: 'branch',
      label: 'Branch Eligibility',
      studentValue: studentBranch,
      requiredValue: eligibleBranches.join(', '),
      message: `Branch "${studentBranch}" is eligible.`
    });
  } else {
    failedCriteria.push({
      key: 'branch',
      label: 'Branch Eligibility',
      studentValue: studentBranch,
      requiredValue: eligibleBranches.join(', '),
      message: `Branch "${studentBranch}" is not in the eligible branches list: (${eligibleBranches.join(', ')}).`
    });
    reasons.push(`Branch "${studentBranch}" is not eligible for ${companyName}.`);
  }

  // 4. 10th Percentage Criterion
  const min10th = Number(companyRule.min_10th || companyRule.percentage_10 || 60);
  const student10th = Number(student.percentage_10 || 0);
  if (student10th >= min10th) {
    passedCriteria.push({
      key: '10th',
      label: '10th Marks (%)',
      studentValue: `${student10th}%`,
      requiredValue: `${min10th}%`,
      message: `10th percentage (${student10th}%) meets minimum cutoff (${min10th}%).`
    });
  } else {
    failedCriteria.push({
      key: '10th',
      label: '10th Marks (%)',
      studentValue: `${student10th}%`,
      requiredValue: `${min10th}%`,
      message: `10th percentage ${student10th}% is below required ${min10th}%.`
    });
    reasons.push(`10th percentage ${student10th}% is below required ${min10th}%.`);
  }

  // 5. 12th / Diploma Percentage Criterion
  const min12th = Number(companyRule.min_12th || companyRule.percentage_12 || 60);
  const student12th = Number(student.percentage_12 || 0);
  if (student12th >= min12th) {
    passedCriteria.push({
      key: '12th',
      label: '12th / Diploma Marks (%)',
      studentValue: `${student12th}%`,
      requiredValue: `${min12th}%`,
      message: `12th percentage (${student12th}%) meets minimum cutoff (${min12th}%).`
    });
  } else {
    failedCriteria.push({
      key: '12th',
      label: '12th / Diploma Marks (%)',
      studentValue: `${student12th}%`,
      requiredValue: `${min12th}%`,
      message: `12th percentage ${student12th}% is below required ${min12th}%.`
    });
    reasons.push(`12th percentage ${student12th}% is below required ${min12th}%.`);
  }

  // 6. Graduation Year Criterion
  const eligibleGradYears = Array.isArray(companyRule.graduation_years)
    ? companyRule.graduation_years
    : typeof companyRule.graduation_years === 'string'
    ? JSON.parse(companyRule.graduation_years || '[]')
    : [];

  const studentGradYear = Number(student.graduation_year || 2026);
  const isYearEligible = eligibleGradYears.length === 0 || eligibleGradYears.includes(studentGradYear);

  if (isYearEligible) {
    passedCriteria.push({
      key: 'gradYear',
      label: 'Graduation Year',
      studentValue: studentGradYear,
      requiredValue: eligibleGradYears.join(', '),
      message: `Graduation year ${studentGradYear} is eligible.`
    });
  } else {
    failedCriteria.push({
      key: 'gradYear',
      label: 'Graduation Year',
      studentValue: studentGradYear,
      requiredValue: eligibleGradYears.join(', '),
      message: `Graduation year ${studentGradYear} is not in eligible batches (${eligibleGradYears.join(', ')}).`
    });
    reasons.push(`Graduation year ${studentGradYear} does not match target batch (${eligibleGradYears.join(', ')}).`);
  }

  const isEligible = failedCriteria.length === 0;

  // Calculate readiness match score (0 - 100)
  const totalCriteria = passedCriteria.length + failedCriteria.length;
  const matchScore = Math.round((passedCriteria.length / totalCriteria) * 100);

  return {
    companyName,
    eligible: isEligible,
    matchScore,
    passedCriteria,
    failedCriteria,
    reasons,
    summary: isEligible
      ? `🎉 Congratulations! You satisfy all ${passedCriteria.length} placement criteria for ${companyName}.`
      : `❌ Not Eligible for ${companyName}. Failed ${failedCriteria.length} out of ${totalCriteria} criteria.`
  };
}
