export interface Profile {
  // Personal
  fullName: string;
  email: string; // Read-only (from User model)
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  country: string;

  // Professional
  currentRole: string;
  desiredRole: string;
  currentCompany: string;
  yearsOfExperience: number;
  employmentType: string;
  highestQualification: string;
  preferredLocation: string;
  noticePeriod: string;

  // Professional Links
  linkedin: string;
  github: string;
  portfolio: string;
  leetcode: string;
  hackerrank: string;
  otherLink: string;

  // Skills
  skills: string[];
}

export const initialProfile: Profile = {
  // Personal
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  city: "",
  country: "",

  // Professional
  currentRole: "",
  desiredRole: "",
  currentCompany: "",
  yearsOfExperience: 0,
  employmentType: "",
  highestQualification: "",
  preferredLocation: "",
  noticePeriod: "",

  // Professional Links
  linkedin: "",
  github: "",
  portfolio: "",
  leetcode: "",
  hackerrank: "",
  otherLink: "",

  // Skills
  skills: [],
};