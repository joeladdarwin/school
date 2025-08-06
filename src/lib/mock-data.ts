
import type { NavLink, Department, AdmissionStep, KeyDate, FaqItem, AboutUsContent, Course, Event, Achievement, ContactInfo, TeacherClass, LeaveApplication, StaffMember, Timetable, MasterTimetable, ClassTimetable } from "./types";
import { Mail, Phone, Building, Users, Pencil, FileText, UserCheck, MapPin } from "lucide-react";

export const navLinks: NavLink[] = [
    { href: "/", label: "Home", labelKey: "home" },
    { href: "/about", label: "About Us", labelKey: "aboutUs" },
    { href: "/academics", label: "Academics", labelKey: "academics" },
    { href: "/achievements", label: "Achievements", labelKey: "achievements" },
    { href: "/admissions", label: "Admissions", labelKey: "admissions" },
    { 
        href: "/news", 
        label: "News & Events", 
        labelKey: "newsAndEvents",
        subLinks: [
            { href: "/news", label: "Existing Events", labelKey: "existingEvents" },
            { href: "/news/upcoming", label: "Upcoming Events", labelKey: "upcomingEvents" }
        ] 
    },
    { href: "/contact", label: "Contact", labelKey: "contact" },
    { href: "/faq", label: "FAQ", labelKey: "faq" },
];

export const mainContact: Department = {
    name: "Main Office",
    email: "office@campusconnect.edu",
    phone: "(123) 456-7890",
    address: "123 Education Lane, Knowledge City, 54321",
    icon: Building
};

export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: "Submit Application",
    description: "Complete and submit the online application form with all required documents.",
    icon: Pencil,
  },
  {
    step: 2,
    title: "Entrance Assessment",
    description: "Prospective students will be scheduled for an age-appropriate entrance assessment.",
    icon: FileText,
  },
  {
    step: 3,
    title: "Family Interview",
    description: "A meeting with the admissions team to discuss your child's needs and our school's philosophy.",
    icon: Users,
  },
  {
    step: 4,
    title: "Admission Decision",
    description: "Families will be notified of the admission decision via email within two weeks of the interview.",
    icon: UserCheck,
  },
];

export const keyDates: KeyDate[] = [
  { date: "October 1, 2024", event: "Application Period Opens" },
  { date: "January 15, 2025", event: "Application Deadline" },
  { date: "February 2025", event: "Assessments & Interviews" },
  { date: "March 10, 2025", event: "Admission Decisions Released" },
];

export const generalFaqs: FaqItem[] = [
  {
    id: "faq-acad-1",
    question: "academicsFaq1Question",
    answer: "academicsFaq1Answer"
  },
  {
    id: "faq-acad-2",
    question: "academicsFaq2Question",
    answer: "academicsFaq2Answer"
  },
   {
    id: "faq-admissions-1",
    question: "admissionsFaq1Question",
    answer: "admissionsFaq1Answer"
  },
  {
    id: "faq-admissions-2",
    question: "admissionsFaq2Question",
    answer: "admissionsFaq2Answer"
  },
  {
    id: "faq-admissions-3",
    question: "admissionsFaq3Question",
    answer: "admissionsFaq3Answer"
  },
  {
    id: "faq-admissions-4",
    question: "admissionsFaq4Question",
    answer: "admissionsFaq4Answer"
  }
];

export const academicsFaqs: FaqItem[] = [
  {
    id: "faq-acad-1",
    question: "academicsFaq1Question",
    answer: "academicsFaq1Answer"
  },
  {
    id: "faq-acad-2",
    question: "academicsFaq2Question",
    answer: "academicsFaq2Answer"
  },
  {
    id: "faq-acad-3",
    question: "academicsFaq3Question",
    answer: "academicsFaq3Answer"
  },
  {
    id: "faq-acad-4",
    question: "academicsFaq4Question",
    answer: "academicsFaq4Answer"
  }
];


// DEFAULT DATA FOR FIREBASE SEEDING

export const defaultAboutUsContent: AboutUsContent = {
    mission: "To provide a high-quality, comprehensive, and meaningful education for all students. We are committed to fostering a supportive and dynamic learning environment.",
    vision: "To empower students to acquire, demonstrate, articulate, and value knowledge and skills that will support them as life-long learners.",
    values: "We value integrity, respect, collaboration, and excellence. These principles guide our actions and decisions every day.",
    history: "Founded in 1985, St. Lassalle started as a small community school with a passion for innovative education. Our founders envisioned a place where technology and tradition could blend to create a unique learning experience.\\n\\nOver the decades, we have grown into a leading institution, known for our academic achievements, strong community involvement, and commitment to student success. We continually adapt to the changing educational landscape while holding firm to our founding principles.",
    historyImage: "https://placehold.co/600x400.png"
};

export const defaultAcademicsContent: Course[] = [
    {
        id: "dept-english",
        title: "Department of English",
        description: "Fostering a love for language and literature through comprehensive study and critical analysis.",
        faculty: [
            { name: "Mr. Ramesh Kumar", title: "Std 12, A Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" },
            { name: "Mrs. Priya Sharma", title: "Std 11, B Section", avatar: "https://placehold.co/100x100.png", avatarHint: "female teacher" },
        ]
    },
    {
        id: "dept-tamil",
        title: "Department of Tamil",
        description: "Dedicated to the study of Tamil language, its rich literary history, and cultural significance.",
        faculty: [
            { name: "திரு. முருகன்", title: "Std 12, B Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male instructor" },
        ]
    },
];

export const defaultEvents: Event[] = [
    {
        id: 1,
        title: "Annual Science Fair",
        date: "2024-10-15",
        description: "Join us for a day of discovery and innovation as students from all grades showcase their scientific talents. A fantastic learning experience for the whole family.",
        image: "https://placehold.co/600x400.png",
        imageHint: "science fair"
    },
    {
        id: 2,
        title: "Sports Day",
        date: "2024-08-30",
        description: "Join us for a day of athletic competition, teamwork, and fun. Events include track and field, team sports, and activities for all ages. Come and cheer for your house!",
        image: "https://placehold.co/600x400.png",
        imageHint: "sports day"
    },
    {
        id: 3,
        title: "Christmas Celebration",
        date: "2024-12-24",
        description: "Join us for a festive celebration of Christmas with carols, a school play, and special treats for everyone.",
        image: "https://placehold.co/600x400.png",
        imageHint: "christmas celebration"
    },
    {
        id: 4,
        title: "New Year Celebration",
        date: "2024-12-30",
        description: "The school will be closed for New Year's Day. We wish all our students and their families a happy and prosperous new year.",
        image: "https://placehold.co/600x400.png",
        imageHint: "new year celebration"
    }
];

export const defaultAchievements: Achievement[] = [
    {
        id: "ach-1",
        category: "Educational",
        title: "National Science Olympiad",
        studentName: "Priya Sharma, Grade 11",
        date: "2024-05-20",
        description: "Secured the 1st rank in the National Science Olympiad, showcasing exceptional scientific aptitude.",
        image: "https://placehold.co/600x400.png"
    },
    {
        id: "ach-2",
        category: "Sports",
        title: "Regional Basketball Champions",
        studentName: "School Basketball Team",
        date: "2024-04-15",
        description: "Our school basketball team emerged as the champions in the regional tournament after a thrilling final match.",
        image: "https://placehold.co/600x400.png"
    },
];

export const defaultContactInfo: ContactInfo = {
    name: "St. Lassalle Main Office",
    email: "office@stlassalle.edu",
    phone: "(+91) 461-234-5678",
    address: "123 Beach Road, Thoothukudi, Tamil Nadu 628001"
};


// TEACHER DASHBOARD MOCK DATA
export const mockTeacherClasses: TeacherClass[] = [
  {
    id: 'class-10a',
    name: 'Std 10, A Section',
    subject: 'English',
    students: [
      { id: 'stud-1', name: 'Aarav Sharma', rollNumber: 1 },
      { id: 'stud-2', name: 'Diya Patel', rollNumber: 2 },
      { id: 'stud-3', name: 'Rohan Kumar', rollNumber: 3 },
      { id: 'stud-4', name: 'Priya Singh', rollNumber: 4 },
      { id: 'stud-5', name: 'Arjun Verma', rollNumber: 5 },
    ],
  },
  {
    id: 'class-11b',
    name: 'Std 11, B Section',
    subject: 'Physics',
    students: [
      { id: 'stud-6', name: 'Aditi Gupta', rollNumber: 1 },
      { id: 'stud-7', name: 'Vikram Reddy', rollNumber: 2 },
      { id: 'stud-8', name: 'Isha Nair', rollNumber: 3 },
      { id: 'stud-9', name: 'Kabir Joshi', rollNumber: 4 },
    ],
  },
];

// PRINCIPAL DASHBOARD MOCK DATA
export const mockLeaveApplications: LeaveApplication[] = [
    {
        id: 'leave-1',
        teacherName: 'Mr. Ramesh Kumar',
        teacherId: 'teacher-101',
        startDate: '2024-07-29',
        endDate: '2024-07-29',
        duration: 'full-day',
        status: 'Pending',
    },
    {
        id: 'leave-2',
        teacherName: 'Mrs. Priya Sharma',
        teacherId: 'teacher-102',
        startDate: '2024-07-30',
        endDate: '2024-07-30',
        duration: 'first-half',
        status: 'Pending',
    },
    {
        id: 'leave-3',
        teacherName: 'Dr. Olivia Chen',
        teacherId: 'teacher-201',
        startDate: '2024-08-01',
        endDate: '2024-08-02',
        duration: 'full-day',
        status: 'Approved',
    },
    {
        id: 'leave-4',
        teacherName: 'திரு. முருகன்',
        teacherId: 'teacher-103',
        startDate: '2024-07-28',
        endDate: '2024-07-28',
        duration: 'full-day',
        status: 'Rejected',
    }
];

export const mockStaffDirectory: StaffMember[] = [
    {
        id: 'staff-1',
        name: 'Dr. Evelyn Reed',
        role: 'Principal',
        department: 'Administration',
        contact: 'principal@stlassalle.edu',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-2',
        name: 'Mr. Ramesh Kumar',
        role: 'Teacher',
        department: 'English',
        contact: 'ramesh.k@stlassalle.edu',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-3',
        name: 'Mrs. Priya Sharma',
        role: 'Teacher',
        department: 'English',
        contact: 'priya.s@stlassalle.edu',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-4',
        name: 'Dr. Olivia Chen',
        role: 'Teacher',
        department: 'Physics',
        contact: 'olivia.c@stlassalle.edu',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-5',
        name: 'Mr. Frank Miller',
        role: 'Librarian',
        department: 'Library',
        contact: 'frank.m@stlassalle.edu',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-6',
        name: 'Mr. Tom King',
        role: 'Physical Director',
        department: 'Sports',
        contact: 'tom.k@stlassalle.edu',
        avatar: 'https://placehold.co/100x100.png'
    }
];

// TIMETABLE MOCK DATA

const englishTeacherTimetable: Timetable[] = [
    { time: '09:00 - 09:45', mon: { subject: 'English', class: 'X A' }, tue: { subject: 'English', class: 'IX B' }, wed: { subject: 'English', class: 'X A' }, thu: { subject: 'English', class: 'IX B' }, fri: { subject: 'English', class: 'X A' } },
    { time: '09:45 - 10:30', mon: { subject: 'English', class: 'VI C' }, tue: {}, wed: { subject: 'English', class: 'VI C' }, thu: {}, fri: { subject: 'English', class: 'VI C' } },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'English', class: 'IX B' }, tue: { subject: 'English', class: 'X A' }, wed: { subject: 'English', class: 'IX B' }, thu: { subject: 'English', class: 'X A' }, fri: { subject: 'English', class: 'IX B' } },
    { time: '11:25 - 12:10', mon: {}, tue: { subject: 'Correction Work' }, wed: {}, thu: { subject: 'Correction Work' }, fri: {} },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: { subject: 'Correction Work' }, tue: {}, wed: { subject: 'Correction Work' }, thu: {}, fri: { subject: 'Correction Work' } },
    { time: '01:25 - 02:10', mon: {}, tue: { subject: 'English', class: 'VI C' }, wed: {}, thu: { subject: 'English', class: 'VI C' }, fri: {} },
];

const socialScienceTeacherTimetable: Timetable[] = [
    { time: '09:00 - 09:45', mon: { subject: 'English', class: 'VII A' }, tue: { subject: 'Social Science', class: 'VI B' }, wed: { subject: 'English', class: 'VII A' }, thu: { subject: 'Social Science', class: 'VI B' }, fri: { subject: 'English', class: 'VII A' } },
    { time: '09:45 - 10:30', mon: {}, tue: { subject: 'English', class: 'VIII C' }, wed: {}, thu: { subject: 'English', class: 'VIII C' }, fri: {} },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'Social Science', class: 'VI B' }, tue: {}, wed: { subject: 'Social Science', class: 'VI B' }, thu: {}, fri: { subject: 'Social Science', class: 'VI B' } },
    { time: '11:25 - 12:10', mon: { subject: 'English', class: 'VIII C' }, tue: { subject: 'English', class: 'VII A' }, wed: { subject: 'English', class: 'VIII C' }, thu: { subject: 'English', class: 'VII A' }, fri: { subject: 'English', class: 'VIII C' } },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: {}, tue: { subject: 'Correction Work' }, wed: {}, thu: { subject: 'Correction Work' }, fri: {} },
    { time: '01:25 - 02:10', mon: { subject: 'Correction Work' }, tue: {}, wed: { subject: 'Correction Work' }, thu: {}, fri: { subject: 'Correction Work' } },
];

const tamilTeacherTimetable: Timetable[] = [
    { time: '09:00 - 09:45', mon: {}, tue: { subject: 'Tamil', class: 'X B' }, wed: {}, thu: { subject: 'Tamil', class: 'X B' }, fri: {} },
    { time: '09:45 - 10:30', mon: { subject: 'Tamil', class: 'IX A' }, tue: {}, wed: { subject: 'Tamil', class: 'IX A' }, thu: {}, fri: { subject: 'Tamil', class: 'IX A' } },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'Tamil', class: 'X B' }, tue: { subject: 'Tamil', class: 'IX A' }, wed: { subject: 'Tamil', class: 'X B' }, thu: { subject: 'Tamil', class: 'IX A' }, fri: { subject: 'Tamil', class: 'X B' } },
    { time: '11:25 - 12:10', mon: { subject: 'Correction Work' }, tue: {}, wed: { subject: 'Correction Work' }, thu: {}, fri: { subject: 'Correction Work' } },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: {}, tue: { subject: 'Tamil', class: 'VIII C' }, wed: {}, thu: { subject: 'Tamil', class: 'VIII C' }, fri: {} },
    { time: '01:25 - 02:10', mon: { subject: 'Tamil', class: 'VIII C' }, tue: {}, wed: { subject: 'Tamil', class: 'VIII C' }, thu: {}, fri: { subject: 'Tamil', class: 'VIII C' } },
];

const mathsTeacherTimetable: Timetable[] = [
    // Add a realistic schedule for a maths teacher here
    { time: '09:00 - 09:45', mon: { subject: 'Maths', class: 'XII A' }, tue: { subject: 'Maths', class: 'XI B' }, wed: { subject: 'Maths', class: 'XII A' }, thu: { subject: 'Maths', class: 'XI B' }, fri: { subject: 'Maths', class: 'XII A' } },
    { time: '09:45 - 10:30', mon: {}, tue: { subject: 'Maths', class: 'X C' }, wed: {}, thu: { subject: 'Maths', class: 'X C' }, fri: {} },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'Maths', class: 'XI B' }, tue: { subject: 'Maths', class: 'XII A' }, wed: { subject: 'Maths', class: 'XI B' }, thu: { subject: 'Maths', class: 'XII A' }, fri: { subject: 'Maths', class: 'XI B' } },
    { time: '11:25 - 12:10', mon: { subject: 'Maths', class: 'X C' }, tue: {}, wed: { subject: 'Maths', class: 'X C' }, thu: {}, fri: { subject: 'Correction Work' } },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: {}, tue: { subject: 'Correction Work' }, wed: {}, thu: { subject: 'Correction Work' }, fri: {} },
    { time: '01:25 - 02:10', mon: { subject: 'Correction Work' }, tue: {}, wed: { subject: 'Correction Work' }, thu: {}, fri: {} },
];

const physicsTeacherTimetable: Timetable[] = [
    { time: '09:00 - 09:45', mon: { subject: 'Physics', class: 'XII A' }, tue: {}, wed: { subject: 'Physics', class: 'XII A' }, thu: {}, fri: { subject: 'Physics', class: 'XII A' } },
    { time: '09:45 - 10:30', mon: {}, tue: { subject: 'Physics', class: 'XI B' }, wed: {}, thu: { subject: 'Physics', class: 'XI B' }, fri: {} },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'Physics', class: 'XI B' }, tue: { subject: 'Physics', class: 'XII A' }, wed: { subject: 'Physics', class: 'XI B' }, thu: { subject: 'Physics', class: 'XII A' }, fri: { subject: 'Physics', class: 'XI B' } },
    { time: '11:25 - 12:10', mon: { subject: 'Science', class: 'IX C' }, tue: {}, wed: { subject: 'Science', class: 'IX C' }, thu: {}, fri: { subject: 'Correction Work' } },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: {}, tue: { subject: 'Science', class: 'IX C' }, wed: {}, thu: { subject: 'Science', class: 'IX C' }, fri: {} },
    { time: '01:25 - 02:10', mon: { subject: 'Correction Work' }, tue: { subject: 'Physics', class: 'XII A' }, wed: { subject: 'Correction Work' }, thu: { subject: 'Physics', class: 'XI B' }, fri: { subject: 'Physics', class: 'XII A' } },
];

const chemistryTeacherTimetable: Timetable[] = [
    // Add a realistic schedule for a chemistry teacher here
    { time: '09:00 - 09:45', mon: { subject: 'Chemistry', class: 'XI A' }, tue: { subject: 'Chemistry', class: 'XII B' }, wed: { subject: 'Chemistry', class: 'XI A' }, thu: { subject: 'Chemistry', class: 'XII B' }, fri: { subject: 'Chemistry', class: 'XI A' } },
    { time: '09:45 - 10:30', mon: { subject: 'Science', class: 'X A' }, tue: {}, wed: { subject: 'Science', class: 'X A' }, thu: {}, fri: { subject: 'Science', class: 'X A' } },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'Chemistry', class: 'XII B' }, tue: { subject: 'Chemistry', class: 'XI A' }, wed: { subject: 'Chemistry', class: 'XII B' }, thu: { subject: 'Chemistry', class: 'XI A' }, fri: { subject: 'Chemistry', class: 'XII B' } },
    { time: '11:25 - 12:10', mon: {}, tue: { subject: 'Correction Work' }, wed: {}, thu: { subject: 'Correction Work' }, fri: {} },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: { subject: 'Correction Work' }, tue: {}, wed: { subject: 'Correction Work' }, thu: {}, fri: { subject: 'Correction Work' } },
    { time: '01:25 - 02:10', mon: {}, tue: { subject: 'Science', class: 'X A' }, wed: {}, thu: { subject: 'Science', class: 'X A' }, fri: {} },
];

const computerTeacherTimetable: Timetable[] = [
    // Add a realistic schedule for a computer teacher here
    { time: '09:00 - 09:45', mon: { subject: 'Computer Sci', class: 'XI C' }, tue: { subject: 'Computer Sci', class: 'XII A' }, wed: { subject: 'Computer Sci', class: 'XI C' }, thu: { subject: 'Computer Sci', class: 'XII A' }, fri: { subject: 'Computer Sci', class: 'XI C' } },
    { time: '09:45 - 10:30', mon: {}, tue: { subject: 'Computer Sci', class: 'IX A' }, wed: {}, thu: { subject: 'Computer Sci', class: 'IX A' }, fri: {} },
    { time: '10:30 - 10:40', mon: { subject: 'Tea Break' }, tue: { subject: 'Tea Break' }, wed: { subject: 'Tea Break' }, thu: { subject: 'Tea Break' }, fri: { subject: 'Tea Break' }, isBreak: true },
    { time: '10:40 - 11:25', mon: { subject: 'Computer Sci', class: 'XII A' }, tue: { subject: 'Computer Sci', class: 'XI C' }, wed: { subject: 'Computer Sci', class: 'XII A' }, thu: { subject: 'Computer Sci', class: 'XI C' }, fri: { subject: 'Computer Sci', class: 'XII A' } },
    { time: '11:25 - 12:10', mon: { subject: 'Computer Sci', class: 'IX A' }, tue: {}, wed: { subject: 'Computer Sci', class: 'IX A' }, thu: {}, fri: { subject: 'Lab Session' } },
    { time: '12:10 - 12:40', mon: { subject: 'Lunch Break' }, tue: { subject: 'Lunch Break' }, wed: { subject: 'Lunch Break' }, thu: { subject: 'Lunch Break' }, fri: { subject: 'Lunch Break' }, isBreak: true },
    { time: '12:40 - 01:25', mon: { subject: 'Lab Session' }, tue: {}, wed: { subject: 'Lab Session' }, thu: {}, fri: { subject: 'Lab Session' } },
    { time: '01:25 - 02:10', mon: {}, tue: { subject: 'Correction Work' }, wed: {}, thu: { subject: 'Correction Work' }, fri: {} },
];

const teacherIdToTimetableMap: Record<string, Timetable[]> = {
    'Teacher1': englishTeacherTimetable,
    'Teacher2': tamilTeacherTimetable,
    'Teacher3': mathsTeacherTimetable,
    'Teacher4': physicsTeacherTimetable,
    'Teacher5': socialScienceTeacherTimetable,
    'Teacher6': tamilTeacherTimetable,
    'Teacher7': mathsTeacherTimetable,
    'Teacher8': chemistryTeacherTimetable,
    'Teacher9': computerTeacherTimetable,
    'Teacher10': computerTeacherTimetable,
};


export function getTimetableByTeacher(teacherId: string): Timetable[] | null {
    return teacherIdToTimetableMap[teacherId] || physicsTeacherTimetable; // Default timetable
}

const teacherIds = Object.keys(teacherIdToTimetableMap);
const daysOfWeek = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;

export function getMasterTimetable(): MasterTimetable {
    const masterTimetable: MasterTimetable = {};

    teacherIds.forEach(teacherId => {
        const teacherTimetable = getTimetableByTeacher(teacherId);
        if (teacherTimetable) {
            teacherTimetable.forEach(row => {
                daysOfWeek.forEach(day => {
                    const session = row[day];
                    if (session?.class) {
                        const [standard, section] = session.class.split(' ');
                        const className = `Class ${standard}`;
                        
                        if (!masterTimetable[className]) {
                            masterTimetable[className] = {};
                        }
                        if (!masterTimetable[className][section]) {
                            // Initialize the section with empty days
                            masterTimetable[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                        }
                        
                        masterTimetable[className][section][day][row.time] = {
                            subject: session.subject,
                            teacher: teacherId
                        };
                    }

                    if(row.isBreak) {
                         // This is inefficient but ensures breaks are added.
                         // A better approach would be to have a base timetable structure.
                        for(const c of Object.values(masterTimetable)) {
                            for(const s of Object.keys(c)) {
                                c[s][day][row.time] = { subject: session.subject, isBreak: true };
                            }
                        }
                    }
                });
            });
        }
    });

    return masterTimetable;
}
