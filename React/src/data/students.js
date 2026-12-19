import avatarBishal from '../assets/avatar-bishal.svg';
import avatarDhrubo from '../assets/avatar-dhrubo.svg';
import avatarNazmus from '../assets/avatar-nazmus.svg';
import avatarFarhan from '../assets/avatar-farhan.svg';
import avatarMehreen from '../assets/avatar-mehreen.svg';
import avatarSakib from '../assets/avatar-sakib.svg';

/**
 * Static student data for Lab 01.
 * In Lab 02 this will move into component state and be "fetched" via useEffect.
 */
export const students = [
  {
    id: '23-53478-3',
    name: 'Bishal Kumar Paul',
    avatar: avatarBishal,
    gpa: 3.92,
    major: 'Computer Science & Engineering',
    courses: [
      { courseName: 'Advanced Web Tech', color: '#4f46e5' },
      { courseName: 'Data Structures', color: '#0d9488' },
      { courseName: 'Machine Learning', color: '#b45309' },
    ],
  },
  {
    id: '23-53492-3',
    name: 'Dhrubo Roy',
    avatar: avatarDhrubo,
    gpa: 3.64,
    major: 'Computer Science & Engineering',
    courses: [
      { courseName: 'Advanced Web Tech', color: '#4f46e5' },
      { courseName: 'Database Systems', color: '#0ea5e9' },
      { courseName: 'Operating Systems', color: '#7c3aed' },
    ],
  },
  {
    id: '23-53249-3',
    name: 'Nazmus Sadat',
    avatar: avatarNazmus,
    gpa: 3.78,
    major: 'Computer Science & Engineering',
    courses: [
      { courseName: 'Advanced Web Tech', color: '#4f46e5' },
      { courseName: 'Computer Networks', color: '#0891b2' },
      { courseName: 'Software Engineering', color: '#db2777' },
    ],
  },
  {
    id: '23-53120-3',
    name: 'Farhan Ahmed',
    avatar: avatarFarhan,
    gpa: 3.35,
    major: 'Electrical & Electronic Engineering',
    courses: [
      { courseName: 'Circuit Analysis', color: '#0ea5e9' },
      { courseName: 'Signals & Systems', color: '#7c3aed' },
    ],
  },
  {
    id: '22-51765-2',
    name: 'Mehreen Tasnim',
    avatar: avatarMehreen,
    gpa: 3.81,
    major: 'Business Administration',
    courses: [
      { courseName: 'Marketing Management', color: '#db2777' },
      { courseName: 'Financial Accounting', color: '#0891b2' },
      { courseName: 'Business Analytics', color: '#4f46e5' },
    ],
  },
  {
    id: '23-53601-3',
    name: 'Sakib Hasan',
    avatar: avatarSakib,
    gpa: 3.42,
    major: 'English Literature',
    courses: [
      { courseName: 'Victorian Poetry', color: '#b45309' },
      { courseName: 'Modern Drama', color: '#be185d' },
    ],
  },
];
