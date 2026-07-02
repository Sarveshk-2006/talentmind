/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface JobDescription {
  id: string;
  title: string;
  company: string;
  rawText: string;
  parsedData?: {
    seniority: string;
    requiredSkills: string[];
    preferredSkills: string[];
    responsibilities: string[];
    leadershipTraits: string[];
    domain: string;
    certifications: string[];
    softSkills: string[];
    experienceRequiredYears: number;
    educationRequired: string;
  };
}

export interface SkillGap {
  required: string[];
  existing: string[];
  missing: string[];
  roadmap: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: "Technical" | "Behavioral" | "Scenario" | "Coding" | "Project";
  difficulty: "Easy" | "Medium" | "Hard";
  expectedAnswer: string;
}

export interface Explanation {
  strengths: string[];
  weaknesses: string[];
  missingSkills: string[];
  whySelected: string;
  whyRejected?: string;
  improvementSuggestions: string[];
  biasCheck?: string;
}

export interface MatchScores {
  overallScore: number;
  technicalScore: number;
  experienceScore: number;
  educationScore: number;
  leadershipScore: number;
  domainScore: number;
  cultureFitScore: number;
  confidenceScore: number;
  fairHiringScore: number;
}

export interface CandidateParsedData {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  experience: {
    role: string;
    company: string;
    duration: string;
    responsibilities: string[];
    achievements: string[];
  }[];
  projects: {
    name: string;
    description: string;
    technologies: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
  certifications: string[];
  languages: string[];
  leadershipExperience: string;
  careerGrowthTrend: string; // e.g. "Accelerated Progression", "Steady", etc.
  salaryExpectationEstimate?: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  rawText: string;
  parsedData: CandidateParsedData;
  scores?: MatchScores;
  explanation?: Explanation;
  skillGap?: SkillGap;
  interviewQuestions?: InterviewQuestion[];
  isDuplicate?: boolean;
  fakeResumeFlags?: string[];
  resumeQualityScore?: number; // 0-100 rating of format, impact verbs, clarity
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface RecruiterInsights {
  keyTakeaway: string;
  recommendedNextSteps: string[];
  talentPoolSummary: string;
  hiringTrends: string[];
  skillDemandAnalytics: { skill: string; demandLevel: "High" | "Medium" | "Low"; count: number }[];
}
