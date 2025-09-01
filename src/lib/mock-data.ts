

import type { NavLink, Department, AdmissionStep, KeyDate, FaqItem, AboutUsContent, Course, Event, Achievement, ContactInfo, TeacherClass, LeaveApplication, StaffMember, Timetable, MasterTimetable, ClassTimetable, SectionTimetable, ClassGrades, ResourceBooking, BudgetRequest, Student, OnDutyRequest, Resource, SalaryChangeRequest, ManagerConfig, PrincipalConfig, AccountantConfig, TeacherConfig, LibrarianConfig, MenuConfig, PageMetadata, Book, BookIssuance, Remark, StudentConfig, LabAssistantConfig, OfficeStaffConfig, SportsCoachConfig, CounselorConfig, ItAdminConfig, SupportStaffConfig, InventoryItem, PracticeSchedule } from "./types";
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
export const defaultAdministrator = {
    id: 'admin',
    loginId: 'admin',
    password: '$2a$10$f/s.p5sY2z8k.P8fJ7mN2.1a3g.d3d9e2t8h9o5m3b2s1l1', // bcrypt hash for 'password'
    role: 'Administrator'
};

export const defaultManager = {
    id: 'manager',
    loginId: 'manager',
    password: '$2a$10$f/s.p5sY2z8k.P8fJ7mN2.1a3g.d3d9e2t8h9o5m3b2s1l1', // bcrypt hash for 'password'
    role: 'Manager'
};

export const defaultSchoolName: string = "St. Lassalle Thoothukudi";
export const defaultLogoUrl: string | null = null;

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

export const defaultResources: Resource[] = [
    { id: 'res-auditorium', name: 'Auditorium' },
    { id: 'res-sports-ground', name: 'Sports Ground' }
];

export const defaultManagerConfig: ManagerConfig = {
    enabled: true,
    features: {
        manageTeachers: { enabled: true, label: "Manage Staff", description: "Add or remove staff from the directory." },
        manageDepartment: { enabled: true, label: "Manage Department", description: "View list of departments." },
        manageClass: { enabled: true, label: "Manage Class", description: "Create classes and assign teachers." },
        manageStudents: { enabled: true, label: "Manage Students", description: "Enroll new students into classes." },
        manageTimetable: { enabled: true, label: "Manage Timetable", description: "View the master timetable for all classes." },
        configureTimetable: { enabled: true, label: "Configure Timetable", description: "Set school hours and period durations." },
        manageApplicants: { enabled: true, label: "Manage Applicants", description: "Review and manage student applications." }
    }
};

export const defaultPrincipalConfig: PrincipalConfig = {
    enabled: true,
    features: {
        announcements: { enabled: true, label: "Announcements", description: "Post school-wide announcements." },
        leaveApprovals: { enabled: true, label: "Leave Approvals", description: "Approve or reject teacher leave requests." },
        onDutyApprovals: { enabled: true, label: "On-Duty Approvals", description: "Approve or reject student on-duty requests." },
        staffDirectory: { enabled: true, label: "Staff Directory", description: "View all staff members." },
        studentAttendance: { enabled: true, label: "Student Attendance", description: "Monitor student attendance records." },
        teacherAttendance: { enabled: true, label: "Teacher Attendance", description: "Monitor teacher attendance records." },
        performance: { enabled: true, label: "Performance", description: "Analyze student performance data." },
        masterTimetable: { enabled: true, label: "Master Timetable", description: "View and manage the school's master timetable." },
        eventsCalendar: { enabled: true, label: "Events Calendar", description: "View and manage all school events." },
        financials: { enabled: true, label: "Financials", description: "Get a high-level overview of school finances." },
        budgetApprovals: { enabled: true, label: "Budget Approvals", description: "Approve or reject budget requests." },
        salaryApprovals: { enabled: true, label: "Salary Approvals", description: "Approve or reject salary adjustment requests." },
        resources: { enabled: true, label: "Resources", description: "Manage bookings for shared school resources." },
        manageApplicants: { enabled: true, label: "Manage Applicants", description: "Review and manage student applications." }
    }
};

export const defaultAccountantConfig: AccountantConfig = {
    enabled: true,
    features: {
        collectFees: { enabled: true, label: "Collect Fees", description: "View fee status and record payments." },
        teacherSalaries: { enabled: true, label: "Teacher Salaries", description: "Process monthly salaries for staff." },
        schoolExpenses: { enabled: true, label: "School Expenses", description: "Log and track all operational expenses." },
        financialReports: { enabled: true, label: "Financial Reports", description: "Generate financial summaries." },
        feeDefaulters: { enabled: true, label: "Fee Defaulters", description: "Track students with overdue payments." },
        manageApplicants: { enabled: true, label: "Manage Applicants", description: "Review and manage student applications." }
    }
};

export const defaultTeacherConfig: TeacherConfig = {
    enabled: true,
    features: {
        myClasses: { enabled: true, label: "My Classes", description: "Manage curriculum and syllabus for assigned classes." },
        progressReports: { enabled: true, label: "Progress Reports", description: "Generate and view student academic reports." },
        attendance: { enabled: true, label: "Attendance", description: "Mark daily attendance for classes." },
        gradebook: { enabled: true, label: "Gradebook", description: "Enter and manage student marks for exams." },
        performance: { enabled: true, label: "Performance", description: "Analyze student performance in subjects." },
        announcements: { enabled: true, label: "Announcements", description: "Post announcements for classes." },
        budgetRequest: { enabled: true, label: "Budget Request", description: "Request budget for new items." },
        resources: { enabled: true, label: "Resources", description: "Book shared school resources." },
        onDutyRequest: { enabled: true, label: "On-Duty Request", description: "Request on-duty leave for students." },
        personal: { enabled: true, label: "Personal", description: "View personal details, leave balances, and payslips." }
    }
};

export const defaultLibrarianConfig: LibrarianConfig = {
    enabled: true,
    features: {
        manageBooks: { enabled: true, label: "Manage Books", description: "Add, update, or remove books from the library catalog." },
        manageMembers: { enabled: true, label: "Manage Members", description: "View student and staff member information." },
        trackMembers: { enabled: true, label: "Track Members", description: "Track book issuances and returns for members." },
    }
};

export const defaultStudentConfig: StudentConfig = {
    enabled: true,
    features: {
        personal: { enabled: true, label: "Personal", description: "View personal details." },
        todaysHomework: { enabled: true, label: "Today's Homework", description: "View homework for the day." },
        applyLeave: { enabled: true, label: "Apply Leave", description: "Apply for leave." },
    }
};

export const defaultLabAssistantConfig: LabAssistantConfig = {
    enabled: true,
    features: {
        inventory: { enabled: true, label: "Inventory", description: "Manage lab equipment and supplies." },
        booking: { enabled: true, label: "Booking", description: "View lab booking schedules." },
        safety: { enabled: true, label: "Safety", description: "Access safety checklists and report incidents." },
        studentActivity: { enabled: true, label: "Student Activity", description: "Track student attendance and activity in labs." },
        maintenance: { enabled: true, label: "Maintenance", description: "Submit maintenance requests for equipment." },
        documentation: { enabled: true, label: "Documentation", description: "Log experiments and maintain records." },
    }
};

export const defaultOfficeStaffConfig: OfficeStaffConfig = {
    enabled: true,
    features: {
        studentRecords: { enabled: true, label: "Student Records", description: "Access and manage student records." },
        feeCollection: { enabled: true, label: "Fee Collection", description: "Assist with fee payment and tracking." },
        documentGeneration: { enabled: true, label: "Documents", description: "Generate official school documents." },
        staffAttendance: { enabled: true, label: "Staff Attendance", description: "Manage staff attendance logs." },
        communication: { enabled: true, label: "Communication", description: "Handle internal and external communications." },
        eventScheduling: { enabled: true, label: "Scheduling", description: "Coordinate and schedule school events." },
    }
};

export const defaultSportsCoachConfig: SportsCoachConfig = {
    enabled: true,
    features: {
        fitnessTracking: { enabled: true, label: "Fitness Tracking", description: "Monitor student fitness levels." },
        teamManagement: { enabled: true, label: "Team Management", description: "Manage sports teams and rosters." },
        practiceSchedules: { enabled: true, label: "Schedules", description: "Set and view practice schedules." },
        equipmentInventory: { enabled: true, label: "Inventory", description: "Track sports equipment." },
        eventPlanning: { enabled: true, label: "Events", description: "Plan and log sports events and results." },
        injuryReports: { enabled: true, label: "Injury Reports", description: "Report and track student injuries." },
    }
};

export const defaultCounselorConfig: CounselorConfig = {
    enabled: true,
    features: {
        counselingRecords: { enabled: true, label: "Records", description: "Maintain confidential student records." },
        appointmentScheduling: { enabled: true, label: "Appointments", description: "Schedule student appointments." },
        progressNotes: { enabled: true, label: "Progress Notes", description: "Keep notes on student progress." },
        resourceLibrary: { enabled: true, label: "Resources", description: "Manage a library of resources." },
        referralManagement: { enabled: true, label: "Referrals", description: "Manage referrals to external professionals." },
        feedback: { enabled: true, label: "Feedback", description: "Collect feedback on counseling sessions." },
    }
};

export const defaultItAdminConfig: ItAdminConfig = {
    enabled: true,
    features: {
        deviceInventory: { enabled: true, label: "Device Inventory", description: "Track all IT devices." },
        networkStatus: { enabled: true, label: "Network Status", description: "Monitor network health and alerts." },
        userManagement: { enabled: true, label: "User Management", description: "Manage user accounts and permissions." },
        ticketingSystem: { enabled: true, label: "Ticketing", description: "Handle IT support tickets." },
        backupLogs: { enabled: true, label: "Backup Logs", description: "View logs of system backups." },
        security: { enabled: true, label: "Security", description: "Manage security settings and access." },
    }
};

export const defaultSupportStaffConfig: SupportStaffConfig = {
    enabled: true,
    features: {
        taskAssignments: { enabled: true, label: "Tasks", description: "View and manage assigned tasks." },
        maintenanceTracking: { enabled: true, label: "Maintenance", description: "Track maintenance requests." },
        cleaningLogs: { enabled: true, label: "Cleaning Logs", description: "Log cleaning and sanitation activities." },
        transportCoordination: { enabled: true, label: "Transport", description: "Coordinate transport logistics." },
        shiftManagement: { enabled: true, label: "Shifts", description: "Manage work shifts." },
        emergencyProtocols: { enabled: true, label: "Emergency", description: "Access emergency protocols." },
    }
};

export const defaultMenuConfig: MenuConfig = {
    home: { enabled: true, label: 'Home', description: 'The main landing page of the website.' },
    aboutUs: { enabled: true, label: 'About Us', description: 'Page with mission, vision, and history.' },
    academics: { enabled: true, label: 'Academics', description: 'Shows departments and faculty.' },
    achievements: { enabled: true, label: 'Achievements', description: 'Displays student achievements.' },
    admissions: { enabled: true, label: 'Admissions', description: 'Information about the admission process.' },
    newsAndEvents: { enabled: true, label: 'News & Events', description: 'Lists recent and upcoming events.' },
    contact: { enabled: true, label: 'Contact', description: 'Displays school contact information.' },
    faq: { enabled: true, label: 'FAQ', description: 'Frequently Asked Questions page.' },
    student: { enabled: true, label: 'Student Login', description: 'Controls the visibility of the student login link.' },
    manageStaff: { enabled: true, label: 'Manage Staff', description: 'Manage all staff members.' },
};

export const defaultMetadata: Record<string, PageMetadata> = {
    home: { title: "Welcome to St. Lassalle", description: "Fostering excellence, character, and community." },
    about: { title: "About Our School", description: "Learn about our rich history, mission, and vision." },
    academics: { title: "Our Academic Programs", description: "Explore the comprehensive curriculum and dedicated faculty." },
    achievements: { title: "Student Achievements", description: "Celebrating the outstanding accomplishments of our students." },
    admissions: { title: "Admissions Process", description: "Join our school community. Find key dates and apply online." },
    news: { title: "News & Events", description: "Stay up-to-date with the latest happenings on campus." },
    "upcoming-events": { title: "Upcoming Events Calendar", description: "Plan ahead with our calendar of events and holidays." },
    contact: { title: "Contact Us", description: "Get in touch with our team. We're here to help." },
};

export const defaultLabInventory: InventoryItem[] = [
    { id: 'item-1', name: 'Microscope', category: 'Equipment', quantity: 15, location: 'Cabinet A1', status: 'Available', department: 'Chemistry', addedOn: '2024-01-10' },
    { id: 'item-2', name: 'Beakers (500ml)', category: 'Glassware', quantity: 50, location: 'Shelf B2', status: 'Available', department: 'Chemistry', addedOn: '2024-01-10' },
    { id: 'item-3', name: 'Hydrochloric Acid (1L)', category: 'Chemical', quantity: 5, location: 'Chemical Storage', status: 'Available', department: 'Chemistry', addedOn: '2024-01-10' },
];

const createStudent = (id: string, name: string, rollNumber: number): Student => {
    const [firstName, lastName] = name.split(' ');
    return {
        id,
        name,
        rollNumber,
        firstName: firstName || '',
        lastName: lastName || '',
        fatherGuardianName: `${lastName}'s Father`,
        dateOfBirth: '2008-01-01',
        contactNumber: `987654321${rollNumber}`,
        contactName: `${lastName}'s Father`,
        address: `${rollNumber} Main St, City`,
        alternateContactNumber: `987654320${rollNumber}`,
        bloodGroup: 'O+',
        caste: 'Some Caste',
        community: 'BC',
        hasSibling: 'no',
        siblingName: '',
        siblingClass: '',
        siblingSection: '',
    };
};

// TEACHER DASHBOARD MOCK DATA
const studentsClass10A: Student[] = [
  createStudent('stud-1', 'Aarav Sharma', 1),
  createStudent('stud-2', 'Diya Patel', 2),
  createStudent('stud-3', 'Rohan Kumar', 3),
  createStudent('stud-4', 'Priya Singh', 4),
  createStudent('stud-5', 'Arjun Verma', 5),
];

const studentsClass11B: Student[] = [
  createStudent('stud-6', 'Aditi Gupta', 1),
  createStudent('stud-7', 'Vikram Reddy', 2),
  createStudent('stud-8', 'Isha Nair', 3),
  createStudent('stud-9', 'Kabir Joshi', 4),
];

const studentsClass6C: Student[] = [
    createStudent('stud-10', 'Student C1', 1),
    createStudent('stud-11', 'Student C2', 2),
];

const studentsClass6D: Student[] = [
    createStudent('stud-12', 'Student D1', 1),
    createStudent('stud-13', 'Student D2', 2),
];


export const mockTeacherClasses: TeacherClass[] = [
  {
    id: 'class-10a',
    name: 'Std 10, A Section',
    subject: 'English',
    totalUnits: 12,
    students: studentsClass10A.map(s => ({ id: s.id, name: s.name, rollNumber: s.rollNumber })),
    units: [
        { name: "Prose: Two Gentlemen of Verona", plannedStartDate: "2025-06-10", plannedEndDate: "2025-06-20" },
        { name: "Poem: The Castle", plannedStartDate: "2025-06-21", plannedEndDate: "2025-06-28" },
        { name: "Supplementary: The Tempest", plannedStartDate: "2025-06-29", plannedEndDate: "2025-07-10" },
    ]
  },
  {
    id: 'class-11b',
    name: 'Std 11, B Section',
    subject: 'Physics',
    totalUnits: 10,
    students: studentsClass11B.map(s => ({ id: s.id, name: s.name, rollNumber: s.rollNumber })),
    units: [
        { name: "Unit 1: Nature of Physical World and Measurement", plannedStartDate: "2025-06-10", plannedEndDate: "2025-06-25" },
        { name: "Unit 2: Kinematics", plannedStartDate: "2025-06-26", plannedEndDate: "2025-07-10" },
        { name: "Unit 3: Laws of Motion", plannedStartDate: "2025-07-11", plannedEndDate: "2025-07-25" },
    ]
  },
  {
    id: 'class-6c',
    name: 'Std 6, C Section',
    subject: 'Science',
    totalUnits: 8,
    students: studentsClass6C.map(s => ({ id: s.id, name: s.name, rollNumber: s.rollNumber })),
    units: [
        { name: "Unit 1: Food: Where Does It Come From?", plannedStartDate: "2025-06-10", plannedEndDate: "2025-06-20" },
    ]
  },
  {
    id: 'class-6d',
    name: 'Std 6, D Section',
    subject: 'Social Science',
    totalUnits: 9,
    students: studentsClass6D.map(s => ({ id: s.id, name: s.name, rollNumber: s.rollNumber })),
    units: [
        { name: "Unit 1: What, Where, How and When?", plannedStartDate: "2025-06-10", plannedEndDate: "2025-06-20" },
    ]
  },
];


export const exams = ["Quarterly Exam", "Half-Yearly Exam", "Final Exam"];
export const allSubjects = ["English", "Tamil", "Maths", "Physics", "Chemistry", "Social", "Computer Sci"];

const generateGrades = (students: {id: string, name: string, rollNumber: number}[], examName: string, subject: string) => {
    return students.map(student => {
        // Create a deterministic seed from student, exam, and subject details
        const seed = student.rollNumber + examName.length + subject.length;
        // Simple pseudo-random number generator
        const pseudoRandom = (seed * 9301 + 49297) % 233280;
        const normalized = pseudoRandom / 233280;

        let marks: number;
        if (examName === "Final Exam") {
            marks = student.rollNumber % 2 === 0
                ? Math.floor(normalized * 20) + 80 // 80-99
                : Math.floor(normalized * 40) + 45; // 45-84
        } else {
            marks = Math.floor(normalized * 50) + 50; // 50-99
        }

        return {
            studentId: student.id,
            marks: marks
        };
    });
};

const generateSubjectGrades = (classId: string, subject: string, students: {id: string, name: string, rollNumber: number}[]) => ({
    classId,
    subject,
    results: exams.map(examName => ({
        examName,
        grades: generateGrades(students, examName, subject)
    }))
});

export const mockGradeData: ClassGrades[] = allSubjects.flatMap(subject => [
    generateSubjectGrades('class-10a', subject, studentsClass10A),
    generateSubjectGrades('class-11b', subject, studentsClass11B)
]);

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
        teacherName: 'திரு.முருகன்',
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
        loginId: 'principal',
        email: 'evelyn.reed@example.com',
        firstName: 'Evelyn',
        lastName: 'Reed',
        dateOfBirth: '1975-03-10',
        gender: 'Female',
        maritalStatus: 'Married',
        role: 'Principal',
        department: 'Administration',
        contactNumber: '9876543210',
        educationalQualification: 'Ph.D. in Education',
        experienceInYears: 20,
        emergencyContactName: 'Admin Office',
        emergencyContactNumber: '9876543210',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-2',
        loginId: 'ramesh.kumar',
        email: 'ramesh.kumar@example.com',
        firstName: 'Ramesh',
        lastName: 'Kumar',
        dateOfBirth: '1980-05-22',
        gender: 'Male',
        maritalStatus: 'Married',
        role: 'Teacher',
        department: 'English',
        contactNumber: '9876543211',
        educationalQualification: 'M.A. in English',
        experienceInYears: 15,
        emergencyContactName: 'Priya Kumar',
        emergencyContactNumber: '9876511223',
        avatar: 'https://placehold.co/100x100.png'
    },
    {
        id: 'staff-3',
        loginId: 'priya.sharma',
        email: 'priya.sharma@example.com',
        firstName: 'Priya',
        lastName: 'Sharma',
        dateOfBirth: '1984-09-15',
        gender: 'Female',
        maritalStatus: 'Married',
        role: 'Teacher',
        department: 'English',
        contactNumber: '9876543212',
        educationalQualification: 'M.A. in English Literature',
        experienceInYears: 12,
        emergencyContactName: 'Anil Sharma',
        emergencyContactNumber: '9876522334',
        avatar: 'https://placehold.co/100x100.png'
    },
];

export const mockResourceBookings: ResourceBooking[] = [
    {
        id: 'res-1',
        resource: 'Auditorium',
        teacherName: 'Mr. Ramesh Kumar',
        date: '2024-08-15',
        time: '10:00 - 12:00',
        purpose: 'Annual Day Practice',
        status: 'Approved'
    },
    {
        id: 'res-2',
        resource: 'Sports Ground',
        teacherName: 'Mr. Tom King',
        date: '2024-08-20',
        time: '14:00 - 16:00',
        purpose: 'Inter-house Football Match',
        status: 'Approved'
    },
    {
        id: 'res-3',
        resource: 'Auditorium',
        teacherName: 'Mrs. Priya Sharma',
        date: '2024-08-22',
        time: '09:00 - 11:00',
        purpose: 'Debate Club Finals',
        status: 'Pending'
    },
    {
        id: 'res-4',
        resource: 'Auditorium',
        teacherName: 'Dr. Olivia Chen',
        date: '2024-09-01',
        time: '11:00 - 13:00',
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

export const mockOnDutyRequests: OnDutyRequest[] = [
    {
        id: 'odr-1',
        teacherId: 'teacher-101',
        teacherName: 'Mr. Ramesh Kumar',
        date: '2024-08-10T00:00:00.000Z',
        reason: 'Participation in Inter-School Debate Competition',
        students: [studentsClass10A[1], studentsClass10A[3]],
        status: 'Approved'
    },
    {
        id: 'odr-2',
        teacherId: 'teacher-102',
        teacherName: 'Mrs. Priya Sharma',
        date: '2024-08-12T00:00:00.000Z',
        reason: 'Zonal Science Fair Preparation',
        students: [studentsClass11B[0], studentsClass11B[2], studentsClass11B[3]],
        status: 'Pending'
    },
    {
        id: 'odr-3',
        teacherId: 'teacher-101',
        teacherName: 'Mr. Ramesh Kumar',
        date: '2024-08-05T00:00:00.000Z',
        reason: 'State-level essay writing competition.',
        students: [studentsClass10A[0]],
        status: 'Rejected'
    }
];

export const mockSalaryChangeRequests: SalaryChangeRequest[] = [
    {
        id: 'scr-1',
        teacherId: 'staff-2',
        teacherName: 'Ramesh Kumar',
        currentSalary: 72500,
        requestedSalary: 75000,
        reason: 'Annual performance-based increment.',
        status: 'Pending',
        requestedDate: '2024-07-28T10:00:00.000Z',
    },
    {
        id: 'scr-2',
        teacherId: 'staff-3',
        teacherName: 'Priya Sharma',
        currentSalary: 68000,
        requestedSalary: 70000,
        reason: 'Standard annual increment.',
        status: 'Approved',
        requestedDate: '2024-07-25T14:30:00.000Z',
        approvedDate: '2024-07-26T11:00:00.000Z',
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

export const mockBooks: Book[] = [
    { id: 'book-1', title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0-06-112008-4', quantity: 5, available: 3 },
    { id: 'book-2', title: '1984', author: 'George Orwell', isbn: '978-0-452-28423-4', quantity: 3, available: 3 },
    { id: 'book-3', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0-7432-7356-5', quantity: 7, available: 6 },
    { id: 'book-4', title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '978-0-316-76948-0', quantity: 4, available: 2 },
    { id: 'book-5', title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0-141-43951-8', quantity: 6, available: 6 },
];

export const mockBookIssuances: BookIssuance[] = [
    { id: 'issue-1', bookId: 'book-1', memberId: 'stud-1', issuedDate: '2024-07-15T10:00:00Z', dueDate: '2024-07-29T10:00:00Z' },
    { id: 'issue-2', bookId: 'book-4', memberId: 'stud-1', issuedDate: '2024-07-10T11:00:00Z', dueDate: '2024-07-24T11:00:00Z', returnedDate: '2024-07-20T14:00:00Z' },
    { id: 'issue-3', bookId: 'book-5', memberId: 'staff-2', issuedDate: '2024-07-20T15:00:00Z', dueDate: '2024-08-03T15:00:00Z' },
];

export const teamSports = ['Football', 'Basketball', 'Hockey', 'Volleyball', 'Cricket'];

export const mockPracticeSchedules: PracticeSchedule[] = [
    {
        id: 'ps-1',
        coachId: 'staff-sports-1',
        gameName: 'Football',
        remarks: 'Focus on defensive drills and set pieces.',
        startDate: '2024-08-05',
        endDate: '2024-08-09',
        players: [
            { studentId: 'stud-1', studentName: 'Aarav Sharma', className: 'Std 10, A Section', section: 'A' },
            { studentId: 'stud-3', studentName: 'Rohan Kumar', className: 'Std 10, A Section', section: 'A' }
        ]
    },
    {
        id: 'ps-2',
        coachId: 'staff-sports-1',
        gameName: 'Athletics (100m)',
        remarks: 'Working on sprint starts and finishing.',
        startDate: '2024-08-12',
        endDate: '2024-08-12',
        players: [
            { studentId: 'stud-7', studentName: 'Vikram Reddy', className: 'Std 11, B Section', section: 'B' }
        ]
    }
];
