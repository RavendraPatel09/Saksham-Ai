export interface JobScore {
  skillsMatch: number;
  accommodationMatch: number;
  fitScore: number;
}

/**
 * Calculate job fit score based on user skills & accommodations
 * @param userSkills Array of skills the user has
 * @param requiredSkills Array of required job skills
 * @param userAccommodations User's required accommodations
 * @param jobAccommodations Accommodations offered by job
 * @returns Scored object with breakdown
 */
export function calculateJobScore(
  userSkills: string[] = [],
  requiredSkills: string[] = [],
  userAccommodations: string[] = [],
  jobAccommodations: string[] = []
): JobScore {
  const safeRequiredSkills = requiredSkills.length > 0 ? requiredSkills : ['general'];
  const safeUserAccommodations = userAccommodations.length > 0 ? userAccommodations : ['flexible_hours'];

  const matchedSkills = userSkills.filter(s =>
    safeRequiredSkills.some(req => req.toLowerCase() === s.toLowerCase())
  );
  const skillsMatch = Math.round((matchedSkills.length / safeRequiredSkills.length) * 100);

  const matchedAccommodations = jobAccommodations.filter(a =>
    safeUserAccommodations.some(userAcc => userAcc.toLowerCase() === a.toLowerCase())
  );
  const accommodationMatch = Math.round(
    (matchedAccommodations.length / safeUserAccommodations.length) * 100
  );

  const fitScore = Math.round(skillsMatch * 0.6 + accommodationMatch * 0.4);

  return {
    skillsMatch,
    accommodationMatch,
    fitScore: Math.min(100, Math.max(0, fitScore)),
  };
}
