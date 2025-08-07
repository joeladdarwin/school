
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

const timeSlots = [
    "09:00 - 09:45",
    "09:45 - 10:30",
    "10:30 - 10:45", // Tea Break
    "10:45 - 11:30",
    "11:30 - 12:15",
    "12:15 - 12:30", // Short period before lunch
    "12:30 - 13:00", // Lunch Break
    "13:00 - 13:45",
    "13:45 - 14:30",
    "14:30 - 14:45", // Tea Break
    "14:45 - 15:30",
    "15:30 - 16:15",
];

const days = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;

function createEmptyTimetable(): Timetable[] {
  return timeSlots.map(time => {
    const row: any = { time };
    days.forEach(day => row[day] = {});
    if (time === "10:30 - 10:45") {
      row.isBreak = true;
      days.forEach(day => row[day] = { subject: 'Tea Break' });
    }
    if (time === "12:30 - 13:00") {
      row.isBreak = true;
      days.forEach(day => row[day] = { subject: 'Lunch Break' });
    }
     if (time === "14:30 - 14:45") {
      row.isBreak = true;
      days.forEach(day => row[day] = { subject: 'Tea Break' });
    }
    return row;
  });
}

function assignPeriod(timetable: Timetable[], day: (typeof days)[number], time: string, subject: string, className: string) {
  const timeIndex = timeSlots.indexOf(time);
  if (timeIndex !== -1) {
    if (!timetable[timeIndex][day].subject) {
      timetable[timeIndex][day] = { subject, class: className };
      return true;
    }
  }
  return false;
}

const subjects = {
  'Teacher1': 'English', 
  'Teacher2': 'Tamil', 
  'Teacher3': 'Maths', 
  'Teacher4': 'Physics',
  'Teacher5': ['English', 'Social'], 
  'Teacher6': 'Tamil', 
  'Teacher7': 'Maths', 
  'Teacher8': 'Chemistry',
  'Teacher9': 'Computer Sci', 
  'Teacher10': 'Computer Sci'
};

const teacherAssignments: Record<string, any[]> = {};

function generateFullSchoolTimetable() {
    const fullTimetable: Record<string, Timetable[]> = {};
    for (let i = 1; i <= 10; i++) {
        teacherAssignments[`Teacher${i}`] = [];
        fullTimetable[`Teacher${i}`] = createEmptyTimetable();
    }

    const classes = ["VI", "VII", "VIII", "IX", "X", "XI", "XII"];
    const sections = ["A", "B", "C", "D"];
    const allClassSections = classes.flatMap(cls => sections.map(sec => `${cls} ${sec}`));

    days.forEach(day => {
        timeSlots.forEach(time => {
             if (["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time)) return; // Skip breaks

            // Keep track of assigned teachers and classes for this timeslot
            const assignedTeachersThisSlot: Set<string> = new Set();
            const assignedClassesThisSlot: Set<string> = new Set();

            allClassSections.forEach(className => {
                if (assignedClassesThisSlot.has(className)) return;

                 // Simple round-robin for demonstration. A real implementation would be more complex.
                let teacherId = `Teacher${(Math.floor(Math.random() * 10) + 1)}`;
                let attempts = 0;
                // Find an unassigned teacher
                while (assignedTeachersThisSlot.has(teacherId) && attempts < 10) {
                    teacherId = `Teacher${(Math.floor(Math.random() * 10) + 1)}`;
                    attempts++;
                }

                if (!assignedTeachersThisSlot.has(teacherId)) {
                    let subject: string;
                    if(Array.isArray(subjects[teacherId as keyof typeof subjects])) {
                        const s = subjects[teacherId as keyof typeof subjects] as string[];
                        subject = s[Math.floor(Math.random() * s.length)];
                    } else {
                        subject = subjects[teacherId as keyof typeof subjects] as string;
                    }

                    // Attempt to assign period, if teacher is free
                    const assigned = assignPeriod(fullTimetable[teacherId], day, time, subject, className);
                    if(assigned){
                        teacherAssignments[teacherId].push({ day, time, class: className, subject });
                        assignedTeachersThisSlot.add(teacherId);
                        assignedClassesThisSlot.add(className);
                    }
                }
            });
        });
    });

    return fullTimetable;
}

const teacherIdToTimetableMap: Record<string, Timetable[]> = generateFullSchoolTimetable();

// Specific overrides for demonstration
const physicsTeacherTimetable: Timetable[] = createEmptyTimetable();
assignPeriod(physicsTeacherTimetable, 'mon', '09:00 - 09:45', 'Physics', 'XII A');
assignPeriod(physicsTeacherTimetable, 'mon', '09:45 - 10:30', 'Physics', 'XII B');
assignPeriod(physicsTeacherTimetable, 'mon', '11:30 - 12:15', 'General Science', 'IX C');
assignPeriod(physicsTeacherTimetable, 'tue', '10:45 - 11:30', 'Physics', 'XI A');
assignPeriod(physicsTeacherTimetable, 'wed', '13:00 - 13:45', 'Physics', 'XII A');
assignPeriod(physicsTeacherTimetable, 'thu', '13:45 - 14:30', 'Physics', 'XI B');
assignPeriod(physicsTeacherTimetable, 'fri', '15:30 - 16:15', 'General Science', 'IX D');
teacherIdToTimetableMap['Teacher4'] = physicsTeacherTimetable;


const socialScienceTeacherTimetable: Timetable[] = createEmptyTimetable();
assignPeriod(socialScienceTeacherTimetable, 'mon', '09:00 - 09:45', 'English', 'VII A');
assignPeriod(socialScienceTeacherTimetable, 'mon', '10:45 - 11:30', 'Social', 'VIII B');
assignPeriod(socialScienceTeacherTimetable, 'tue', '09:45 - 10:30', 'English', 'VII B');
assignPeriod(socialScienceTeacherTimetable, 'tue', '13:00 - 13:45', 'Social', 'IX A');
assignPeriod(socialScienceTeacherTimetable, 'wed', '09:00 - 09:45', 'Social', 'X C');
assignPeriod(socialScienceTeacherTimetable, 'thu', '11:30 - 12:15', 'English', 'VI A');
assignPeriod(socialScienceTeacherTimetable, 'fri', '13:45 - 14:30', 'Social', 'VIII A');
teacherIdToTimetableMap['Teacher5'] = socialScienceTeacherTimetable;


export function getTimetableByTeacher(teacherId: string): Timetable[] | null {
    return teacherIdToTimetableMap[teacherId] || null;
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
                            // Initialize the section with empty days and times
                             masterTimetable[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                             timeSlots.forEach(t => {
                                 days.forEach(d => {
                                      if(!masterTimetable[className][section][d]?.[t]) {
                                        if(!masterTimetable[className][section][d]) masterTimetable[className][section][d] = {};
                                        masterTimetable[className][section][d][t] = {};
                                      }
                                 })
                             })
                        }
                        
                        masterTimetable[className][section][day][row.time] = {
                            subject: session.subject,
                            teacher: teacherId
                        };
                    }

                    if(row.isBreak) {
                        for (const standard of ["VI", "VII", "VIII", "IX", "X", "XI", "XII"]) {
                            const className = `Class ${standard}`;
                            for (const section of ["A", "B", "C", "D"]) {
                                if (!masterTimetable[className]) masterTimetable[className] = {};
                                if (!masterTimetable[className][section]) masterTimetable[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                                if (!masterTimetable[className][section][day]) masterTimetable[className][section][day] = {};
                                
                                masterTimetable[className][section][day][row.time] = { subject: row[day].subject, isBreak: true };
                            }
                        }
                    }
                });
            });
        }
    });

    return masterTimetable;
}
