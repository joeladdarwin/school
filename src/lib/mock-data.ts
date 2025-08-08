
import type { NavLink, Department, AdmissionStep, KeyDate, FaqItem, AboutUsContent, Course, Event, Achievement, ContactInfo, TeacherClass, LeaveApplication, StaffMember, Timetable, MasterTimetable, ClassTimetable, SectionTimetable, ClassGrades, ResourceBooking, BudgetRequest } from "./types";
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
    totalUnits: 12,
    students: [
      { id: 'stud-1', name: 'Aarav Sharma', rollNumber: 1 },
      { id: 'stud-2', name: 'Diya Patel', rollNumber: 2 },
      { id: 'stud-3', name: 'Rohan Kumar', rollNumber: 3 },
      { id: 'stud-4', name: 'Priya Singh', rollNumber: 4 },
      { id: 'stud-5', name: 'Arjun Verma', rollNumber: 5 },
    ],
    units: [
        { name: "Prose: Two Gentlemen of Verona", plannedStartDate: "2025-06-10", plannedEndDate: "2025-06-20" },
        { name: "Poem: The Castle", plannedStartDate: "2025-06-21", plannedEndDate: "2025-06-28" },
        { name: "Supplementary: The Tempest", plannedStartDate: "2025-06-29", plannedEndDate: "2025-07-10" },
        { name: "Prose: In Celebration of Being Alive", plannedStartDate: "2025-07-11", plannedEndDate: "2025-07-22" },
        { name: "Poem: All the World’s a Stage", plannedStartDate: "2025-07-23", plannedEndDate: "2025-07-30" },
        { name: "Supplementary: The Story of a Winged-Car", plannedStartDate: "2025-08-01", plannedEndDate: "2025-08-12" },
        { name: "Prose: The Chair", plannedStartDate: "2025-08-13", plannedEndDate: "2025-08-23" },
        { name: "Poem: Is Life But a Dream?", plannedStartDate: "2025-08-24", plannedEndDate: "2025-08-31" },
        { name: "Supplementary: The First Patient", plannedStartDate: "2025-09-02", plannedEndDate: "2025-09-12" },
        { name: "Prose: The Accidental Tourist", plannedStartDate: "2025-09-13", plannedEndDate: "2025-09-24" },
        { name: "Poem: The Spider and the Fly", plannedStartDate: "2025-09-25", plannedEndDate: "2025-10-04" },
        { name: "Grammar & Composition", plannedStartDate: "2025-10-05", plannedEndDate: "2025-10-20" },
    ]
  },
  {
    id: 'class-11b',
    name: 'Std 11, B Section',
    subject: 'Physics',
    totalUnits: 10,
    students: [
      { id: 'stud-6', name: 'Aditi Gupta', rollNumber: 1 },
      { id: 'stud-7', name: 'Vikram Reddy', rollNumber: 2 },
      { id: 'stud-8', name: 'Isha Nair', rollNumber: 3 },
      { id: 'stud-9', name: 'Kabir Joshi', rollNumber: 4 },
    ],
    units: [
        { name: "Unit 1: Nature of Physical World and Measurement", plannedStartDate: "2025-06-10", plannedEndDate: "2025-06-25" },
        { name: "Unit 2: Kinematics", plannedStartDate: "2025-06-26", plannedEndDate: "2025-07-10" },
        { name: "Unit 3: Laws of Motion", plannedStartDate: "2025-07-11", plannedEndDate: "2025-07-25" },
        { name: "Unit 4: Work, Energy and Power", plannedStartDate: "2025-07-26", plannedEndDate: "2025-08-10" },
        { name: "Unit 5: Motion of System of Particles and Rigid Bodies", plannedStartDate: "2025-08-12", plannedEndDate: "2025-08-28" },
        { name: "Unit 6: Gravitation", plannedStartDate: "2025-08-29", plannedEndDate: "2025-09-15" },
        { name: "Unit 7: Properties of Bulk Matter", plannedStartDate: "2025-09-16", plannedEndDate: "2025-09-30" },
        { name: "Unit 8: Thermodynamics", plannedStartDate: "2025-10-01", plannedEndDate: "2025-10-18" },
        { name: "Unit 9: Behaviour of Perfect Gas and Kinetic Theory", plannedStartDate: "2025-10-21", plannedEndDate: "2025-11-05" },
        { name: "Unit 10: Oscillations and Waves", plannedStartDate: "2025-11-06", plannedEndDate: "2025-11-25" },
    ]
  },
];

export const exams = ["Quarterly Exam", "Half-Yearly Exam", "Final Exam"];
export const allSubjects = ["English", "Physics", "Chemistry", "Maths", "Tamil", "Social", "Computer Sci"];


export const mockGradeData: ClassGrades[] = [
  {
    classId: 'class-10a',
    subject: 'English',
    results: [
      {
        examName: "Quarterly Exam",
        grades: [
          { studentId: 'stud-1', marks: 85 },
          { studentId: 'stud-2', marks: 92 },
          { studentId: 'stud-3', marks: 78 },
          { studentId: 'stud-4', marks: 64 },
          { studentId: 'stud-5', marks: 88 },
        ]
      },
      {
        examName: "Half-Yearly Exam",
        grades: [
          { studentId: 'stud-1', marks: 82 },
          { studentId: 'stud-2', marks: 95 },
          { studentId: 'stud-3', marks: 81 },
          { studentId: 'stud-4', marks: 70 },
          { studentId: 'stud-5', marks: 90 },
        ]
      },
      {
        examName: "Final Exam",
        grades: [
          { studentId: 'stud-1', marks: 88 },
          { studentId: 'stud-2', marks: 94 },
          { studentId: 'stud-3', marks: 85 },
          { studentId: 'stud-4', marks: 72 },
          { studentId: 'stud-5', marks: 91 },
        ]
      }
    ]
  },
  {
    classId: 'class-11b',
    subject: 'Physics',
    results: [
      {
        examName: "Quarterly Exam",
        grades: [
          { studentId: 'stud-6', marks: 75 },
          { studentId: 'stud-7', marks: 81 },
          { studentId: 'stud-8', marks: 68 },
          { studentId: 'stud-9', marks: 90 },
        ]
      },
      {
        examName: "Half-Yearly Exam",
        grades: [
          { studentId: 'stud-6', marks: 79 },
          { studentId: 'stud-7', marks: 85 },
          { studentId: 'stud-8', marks: 65 },
          { studentId: 'stud-9', marks: 93 },
        ]
      },
      {
        examName: "Final Exam",
        grades: [
          { studentId: 'stud-6', marks: 82 },
          { studentId: 'stud-7', marks: 83 },
          { studentId: 'stud-8', marks: 70 },
          { studentId: 'stud-9', marks: 95 },
        ]
      }
    ]
  }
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
        contact: '9876543210',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-2',
        name: 'Mr. Ramesh Kumar',
        role: 'Teacher',
        department: 'English',
        contact: '9876543211',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-3',
        name: 'Mrs. Priya Sharma',
        role: 'Teacher',
        department: 'English',
        contact: '9876543212',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-4',
        name: 'Dr. Olivia Chen',
        role: 'Teacher',
        department: 'Physics',
        contact: '9876543213',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-5',
        name: 'Mr. Frank Miller',
        role: 'Librarian',
        department: 'Library',
        contact: '9876543214',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-6',
        name: 'Mr. Tom King',
        role: 'Physical Director',
        department: 'Sports',
        contact: '9876543215',
        avatar: 'https://placehold.co/100x100.png'
    }
];

export const mockResourceBookings: ResourceBooking[] = [
    {
        id: 'res-1',
        resource: 'Auditorium',
        teacherName: 'Mr. Ramesh Kumar',
        date: '2024-08-15',
        time: '10:00 AM - 12:00 PM',
        purpose: 'Annual Day Practice',
        status: 'Approved'
    },
    {
        id: 'res-2',
        resource: 'Sports Ground',
        teacherName: 'Mr. Tom King',
        date: '2024-08-20',
        time: '02:00 PM - 04:00 PM',
        purpose: 'Inter-house Football Match',
        status: 'Approved'
    },
    {
        id: 'res-3',
        resource: 'Auditorium',
        teacherName: 'Mrs. Priya Sharma',
        date: '2024-08-22',
        time: '09:00 AM - 11:00 AM',
        purpose: 'Debate Club Finals',
        status: 'Pending'
    },
    {
        id: 'res-4',
        resource: 'Auditorium',
        teacherName: 'Dr. Olivia Chen',
        date: '2024-09-01',
        time: '11:00 AM - 01:00 PM',
        purpose: 'Science Exhibition Setup',
        status: 'Approved'
    },
];

export const mockBudgetRequests: BudgetRequest[] = [
    {
        id: 'req-1',
        teacherId: 'teacher-101',
        teacherName: 'Mr. Ramesh Kumar',
        itemName: 'New Whiteboard Markers (Pack of 50)',
        quantity: 5,
        estimatedCost: 2500,
        reason: 'Current markers are running out, needed for all English classes.',
        status: 'Pending',
        date: '2024-07-28T10:00:00.000Z',
        dueDate: '2024-08-05'
    },
    {
        id: 'req-2',
        teacherId: 'teacher-201',
        teacherName: 'Dr. Olivia Chen',
        itemName: 'Beakers (500ml)',
        quantity: 20,
        estimatedCost: 8000,
        reason: 'To replace broken equipment in the physics lab for upcoming experiments.',
        status: 'Approved',
        date: '2024-07-25T14:30:00.000Z',
        dueDate: '2024-08-01'
    },
    {
        id: 'req-3',
        teacherId: 'teacher-102',
        teacherName: 'Mrs. Priya Sharma',
        itemName: 'Shakespeare Complete Works',
        quantity: 2,
        estimatedCost: 1500,
        reason: 'Additional reference books for the senior student library section.',
        status: 'Rejected',
        date: '2024-07-22T09:15:00.000Z',
        dueDate: '2024-07-30'
    }
];

// TIMETABLE MOCK DATA

let masterTimetable: MasterTimetable | null = null;

function generateMasterTimetable(): MasterTimetable {
    if (masterTimetable) return masterTimetable;
    
    const timeSlots = [
        "09:00 - 09:45", "09:45 - 10:30", "10:30 - 10:45", "10:45 - 11:30", "11:30 - 12:15",
        "12:15 - 12:30", "12:30 - 13:00", "13:00 - 13:45", "13:45 - 14:30", "14:30 - 14:45",
        "14:45 - 15:30", "15:30 - 16:15",
    ];
    const days: (keyof SectionTimetable)[] = ['mon', 'tue', 'wed', 'thu', 'fri'];
    const subjects: Record<string, string | string[]> = {
      'Teacher1': 'English', 'Teacher2': 'Tamil', 'Teacher3': 'Maths', 'Teacher4': 'Physics',
      'Teacher5': ['English', 'Social'], 'Teacher6': 'Tamil', 'Teacher7': 'Maths', 'Teacher8': 'Chemistry',
      'Teacher9': 'Computer Sci', 'Teacher10': 'Computer Sci'
    };
    const ALL_CLASSES = ["Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"];
    const ALL_TEACHERS = Object.keys(subjects);

    const generated: MasterTimetable = {};

    ALL_CLASSES.forEach(className => {
        generated[className] = {};
        ["A", "B", "C", "D"].forEach(section => {
            const sectionTimetable: SectionTimetable = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
            days.forEach(day => {
                sectionTimetable[day] = {};
                timeSlots.forEach(time => {
                    const isBreak = ["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time);
                    if (isBreak) {
                        sectionTimetable[day][time] = { subject: time === "12:30 - 13:00" ? "Lunch Break" : "Tea Break", isBreak: true };
                    }
                });
            });
            generated[className][section] = sectionTimetable;
        });
    });

    days.forEach(day => {
        timeSlots.forEach(time => {
            if (["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time)) return;

            const busyTeachers = new Set<string>();
            ALL_CLASSES.forEach(className => {
                ["A", "B", "C", "D"].forEach(section => {
                    if (generated[className][section][day][time]?.subject) return;

                    const freePeriodChance = className === 'Class VI' ? 0.3 : 0.15;
                    if (Math.random() < freePeriodChance) {
                        generated[className][section][day][time] = { subject: 'Free' };
                        return;
                    }

                    const availableTeachers = ALL_TEACHERS.filter(t => !busyTeachers.has(t));
                    if (availableTeachers.length > 0) {
                        const teacherId = availableTeachers[Math.floor(Math.random() * availableTeachers.length)];
                        const teacherSubjects = subjects[teacherId];
                        const subject = Array.isArray(teacherSubjects) ? teacherSubjects[Math.floor(Math.random() * teacherSubjects.length)] : teacherSubjects;
                        
                        generated[className][section][day][time] = { subject, teacher: teacherId };
                        busyTeachers.add(teacherId);
                    } else {
                         generated[className][section][day][time] = { subject: 'Free' };
                    }
                });
            });
        });
    });
    masterTimetable = generated;
    return generated;
}

export function getMasterTimetable(): MasterTimetable {
    if (!masterTimetable) {
        masterTimetable = generateMasterTimetable();
    }
    return masterTimetable;
}
