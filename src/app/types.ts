export type UserRole = 'voter' | 'artist' | 'admin';

export type Region = 'West Africa' | 'East Africa' | 'North Africa' | 'Central Africa' | 'Southern Africa';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  country: string;
  createdAt: string;
}

export interface ArtistProfile extends User {
  role: 'artist';
  stageName: string;
  region: Region;
  bio: string;
  profileImage?: string;
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
}

export type SubmissionStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected';

export type LevelOfEntry = 'National' | 'Regional' | 'Continental';

export interface VideoSubmission {
  id: string;
  artistId: string;
  artistName: string;
  songTitle: string;
  videoUrl: string;
  videoType: 'upload' | 'youtube';
  category: string;
  levelOfEntry: LevelOfEntry;
  releaseDate: string;
  description: string;
  status: SubmissionStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewNotes?: string;
  thumbnailUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export const AFRICAN_COUNTRIES = [
  // North Africa
  'Algeria', 'Egypt', 'Libya', 'Morocco', 'Sudan', 'Tunisia',
  // West Africa
  'Benin', 'Burkina Faso', 'Cape Verde', 'Côte d\'Ivoire', 'Gambia', 'Ghana', 'Guinea',
  'Guinea-Bissau', 'Liberia', 'Mali', 'Mauritania', 'Niger', 'Nigeria', 'Senegal',
  'Sierra Leone', 'Togo',
  // Central Africa
  'Cameroon', 'Central African Republic', 'Chad', 'Congo', 'Democratic Republic of the Congo',
  'Equatorial Guinea', 'Gabon', 'São Tomé and Príncipe',
  // East Africa
  'Burundi', 'Comoros', 'Djibouti', 'Eritrea', 'Ethiopia', 'Kenya', 'Madagascar',
  'Malawi', 'Mauritius', 'Mozambique', 'Rwanda', 'Seychelles', 'Somalia', 'South Sudan',
  'Tanzania', 'Uganda', 'Zambia', 'Zimbabwe',
  // Southern Africa
  'Angola', 'Botswana', 'Eswatini', 'Lesotho', 'Namibia', 'South Africa'
];

export const CATEGORIES = [
  { id: 'best-artist', name: 'Best Artist of the Year', description: 'Overall excellence in African music' },
  { id: 'best-male', name: 'Best Male Artist', description: 'Outstanding male artist performance' },
  { id: 'best-female', name: 'Best Female Artist', description: 'Outstanding female artist performance' },
  { id: 'best-video', name: 'Best Music Video', description: 'Most creative and impactful music video' },
  { id: 'best-newcomer', name: 'Best Newcomer', description: 'Breakthrough artist of the year' },
  { id: 'best-collaboration', name: 'Best Collaboration', description: 'Best collaborative work' },
];
