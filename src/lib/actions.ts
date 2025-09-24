

'use server';

import {z} from 'zod';
import {revalidatePath} from 'next/cache';
import { db, storage } from './firebase';
import { doc, getDoc, setDoc, collection, getDocs, deleteDoc, writeBatch, query, where, updateDoc, arrayUnion } from 'firebase/firestore';
import { 
    ref as storageRef, 
    uploadBytes, 
    getDownloadURL,
    deleteObject
} from 'firebase/storage';
import * as admin from 'firebase-admin';
import { initializeAdminApp } from './firebaseAdmin';
import type { AboutUsContent, Course, Faculty, Event, Achievement, AchievementCategory, ContactInfo, Resource, ManagerConfig, PrincipalConfig, AccountantConfig, TeacherConfig, LibrarianConfig, StudentConfig, MenuConfig, PageMetadata, Book, BookIssuance, Remark, StaffMember, TeacherClass, BudgetRequest, OnDutyRequest, ClassTimetable, MasterTimetable, LabAssistantConfig, OfficeStaffConfig, SportsCoachConfig, ItAdminConfig, SupportStaffConfig, InventoryItem, LabExperiment, LabMaintenance, PracticeSchedule, Announcement, Unit, LeaveApplication, BulkStaffUploadData, SubjectTeacher, LanguageConfig, CmsConfig, FaqItem, AdmissionsContent, GtmConfig } from "./types";
import * as bcrypt from 'bcryptjs';
import { headers } from 'next/headers';
import { format } from 'date-fns';

// Default data for seeding
const defaultSchoolName = 'St. Lassalle School';
const defaultLogoUrl = null;
const defaultAboutUsContent: AboutUsContent = {
    mission: "Our mission is to provide a nurturing and challenging environment that encourages students to become lifelong learners and responsible citizens.",
    vision: "To be a leading educational institution recognized for our commitment to excellence and innovation in education.",
    values: "We value integrity, respect, collaboration, and a passion for learning.",
    history: "Founded in 1985, our school has a rich history of academic excellence and community service. We have grown from a small institution to a cornerstone of the community, continually adapting to provide the best possible education for our students.",
    historyImage: 'https://picsum.photos/600/400',
    mission_hi: "हमारा मिशन छात्रों को आजीवन सीखने वाले और जिम्मेदार नागरिक बनने के लिए प्रोत्साहित करने वाला एक पोषण और चुनौतीपूर्ण वातावरण प्रदान करना है।",
    vision_hi: "शिक्षा में उत्कृष्टता और नवीनता के प्रति हमारी प्रतिबद्धता के लिए मान्यता प्राप्त एक अग्रणी शैक्षणिक संस्थान बनना।",
    values_hi: "हम ईमानदारी, सम्मान, सहयोग और सीखने के जुनून को महत्व देते हैं।",
    history_hi: "1985 में स्थापित, हमारे स्कूल का अकादमिक उत्कृष्टता और सामुदायिक सेवा का एक समृद्ध इतिहास है। हम एक छोटी संस्था से समुदाय की आधारशिला बन गए हैं, जो हमारे छात्रों के लिए सर्वोत्तम संभव शिक्षा प्रदान करने के लिए लगातार अनुकूलन कर रहे हैं।",
    mission_ta: "மாணவர்கள் வாழ்நாள் முழுவதும் கற்பவர்களாகவும் பொறுப்பான குடிமக்களாகவும் மாற ஊக்குவிக்கும் ஒரு வளமான மற்றும் சவாலான சூழலை வழங்குவதே எங்கள் நோக்கம்.",
    vision_ta: "கல்வியில் சிறந்து விளங்குவதற்கும் புதுமைக்கும் எங்கள் அர்ப்பணிப்புக்காக அங்கீகரிக்கப்பட்ட ஒரு முன்னணி கல்வி நிறுவனமாக இருக்க வேண்டும்.",
    values_ta: "நாங்கள் ஒருமைப்பாடு, மரியாதை, ஒத்துழைப்பு மற்றும் கற்றல் மீதான ஆர்வத்தை மதிக்கிறோம்.",
    history_ta: "1985 இல் நிறுவப்பட்ட எங்கள் பள்ளி கல்விசார் சிறப்பு மற்றும் சமூக சேவையின் வளமான வரலாற்றைக் கொண்டுள்ளது. நாங்கள் ஒரு சிறிய நிறுவனத்திலிருந்து சமூகத்தின் மூலக்கல்லாக வளர்ந்துள்ளோம், எங்கள் மாணவர்களுக்கு சிறந்த கல்வியை வழங்க தொடர்ந்து மாற்றியமைத்து வருகிறோம்.",
    mission_ml: "വിദ്യാർത്ഥികൾക്ക് ആജീവനാന്ത പഠിതാക്കളും ഉത്തരവാദിത്തമുള്ള പൗരന്മാരുമായി മാറാൻ പ്രോത്സാഹിപ്പിക്കുന്ന ഒരു പരിപോഷിപ്പിക്കുകയും വെല്ലുവിളിക്കുകയും ചെയ്യുന്ന അന്തരീക്ഷം നൽകുക എന്നതാണ് ഞങ്ങളുടെ ദൗത്യം.",
    vision_ml: "വിദ്യാഭ്യാസത്തിലെ മികവിനും നൂതനത്വത്തിനുമുള്ള ഞങ്ങളുടെ പ്രതിബദ്ധതയ്ക്ക് അംഗീകാരം ലഭിച്ച ഒരു പ്രമുഖ വിദ്യാഭ്യാസ സ്ഥാപനമായി മാറുക.",
    values_ml: "ഞങ്ങൾ സമഗ്രത, ബഹുമാനം, സഹകരണം, പഠനത്തോടുള്ള അഭിനിവേശം എന്നിവയെ വിലമതിക്കുന്നു.",
    history_ml: "1985-ൽ സ്ഥാപിതമായ ഞങ്ങളുടെ സ്കൂളിന് അക്കാദമിക് മികവിന്റെയും സാമൂഹിക സേവനത്തിന്റെയും സമ്പന്നമായ ചരിത്രമുണ്ട്. ഞങ്ങൾ ഒരു ചെറിയ സ്ഥാപനത്തിൽ നിന്ന് സമൂഹത്തിന്റെ ഒരു മൂലക്കല്ലായി വളർന്നു, ഞങ്ങളുടെ വിദ്യാർത്ഥികൾക്ക് സാധ്യമായ ഏറ്റവും മികച്ച വിദ്യാഭ്യാസം നൽകുന്നതിന് നിരന്തരം പൊരുത്തപ്പെടുന്നു.",
};
const defaultContactInfo: ContactInfo = {
    name: "St. Lassalle School Office",
    email: "contact@stlassalle.edu",
    phone: "+91-123-456-7890",
    address: "123 Education Lane, Thoothukudi, Tamil Nadu",
    name_hi: "सेंट लासेल स्कूल कार्यालय",
    address_hi: "123 एजुकेशन लेन, தூத்துக்குடி, தமிழ்நாடு",
    name_ta: "செயின்ட் லாசல்லே பள்ளி அலுவலகம்",
    address_ta: "123 கல்விச் சாலை, தூத்துக்குடி, தமிழ்நாடு",
    name_ml: "സെന്റ് ലസാലെ സ്കൂൾ ഓഫീസ്",
    address_ml: "123 എഡ്യൂക്കേഷൻ ലെയ്ൻ, തൂത്തുക്കുടി, തമിഴ്നാട്",
};
const defaultAdministrator = {
    id: "admin",
    loginId: "admin",
    password: "password", // Changed default password for consistency
    role: "Administrator",
};

const defaultMenuConfig: MenuConfig = {
    home: { enabled: true, label: "Home", description: "The main landing page of the website." },
    aboutUs: { enabled: true, label: "About Us", description: "Page containing information about the school's mission, vision, and history." },
    academics: { enabled: true, label: "Academics", description: "Page detailing the academic programs and departments." },
    achievements: { enabled: true, label: "Achievements", description: "Showcases student achievements in various fields." },
    admissions: { enabled: true, label: "Admissions", description: "Provides information on the admission process and key dates." },
    newsAndEvents: { enabled: true, label: "News & Events", description: "Displays latest news and upcoming events." },
    contact: { enabled: true, label: "Contact", description: "Shows school contact information and a contact form." },
    faq: { enabled: true, label: "FAQ", description: "A page for frequently asked questions." },
};

const defaultCmsConfig: CmsConfig = {
    enabled: true,
};

const defaultManagerConfig: ManagerConfig = {
    enabled: true,
    features: {
        manageStaff: { enabled: true, label: "Manage Staff", description: "Add, edit, or remove staff accounts and details." },
        manageDepartment: { enabled: true, label: "Manage Department", description: "Define and manage academic departments." },
        manageClass: { enabled: true, label: "Manage Class", description: "Create new classes, sections, and assign class teachers." },
        manageStudents: { enabled: true, label: "Manage Students", description: "Enroll new students and manage student records." },
        manageTimetable: { enabled: true, label: "Manage Timetable", description: "View the master timetable for all classes." },
        configureTimetable: { enabled: true, label: "Configure Timetable", description: "Set up the basic structure of the school timetable." },
        manageApplicants: { enabled: true, label: "Manage Applicants", description: "Manage approved student applications and enroll them." }
    }
};

const defaultPrincipalConfig: PrincipalConfig = {
    enabled: true,
    features: {
        announcements: { enabled: true, label: "Announcements", description: "Post school-wide announcements." },
        leaveApprovals: { enabled: true, label: "Leave Approvals", description: "Approve or reject leave requests from staff." },
        onDutyApprovals: { enabled: true, label: "On-Duty Approvals", description: "Approve or reject student on-duty requests from teachers." },
        staffDirectory: { enabled: true, label: "Staff Directory", description: "View a directory of all staff members." },
        studentAttendance: { enabled: true, label: "Student Attendance", description: "Monitor student attendance records." },
        teacherAttendance: { enabled: true, label: "Teacher Attendance", description: "Monitor teacher attendance records." },
        performance: { enabled: true, label: "Performance", description: "Analyze student academic performance." },
        masterTimetable: { enabled: true, label: "Master Timetable", description: "View the master timetable for the entire school." },
        eventsCalendar: { enabled: true, label: "Events Calendar", description: "View and manage the school-wide events calendar." },
        financials: { enabled: true, label: "Financials", description: "Get a high-level overview of school finances." },
        budgetApprovals: { enabled: true, label: "Budget Approvals", description: "Approve or reject budget requests." },
        salaryApprovals: { enabled: true, label: "Salary Approvals", description: "Approve or reject salary change requests." },
        resources: { enabled: true, label: "Resources", description: "View schedules for shared school resources." },
        manageApplicants: { enabled: true, label: "Manage Applicants", description: "Manage new student applications." },
        inventory: { enabled: true, label: "Inventory", description: "View inventory for all departments." }
    }
};

const defaultAccountantConfig: AccountantConfig = {
    enabled: true,
    features: {
        collectFees: { enabled: true, label: "Collect Fees", description: "Manage and collect student fees." },
        teacherSalaries: { enabled: true, label: "Teacher Salaries", description: "Process monthly salaries for teachers." },
        schoolExpenses: { enabled: true, label: "School Expenses", description: "Log and track school-wide expenses." },
        financialReports: { enabled: true, label: "Financial Reports", description: "Generate various financial reports." },
        feeDefaulters: { enabled: true, label: "Fee Defaulters", description: "Track and manage students with overdue fees." },
        manageApplicants: { enabled: true, label: "Manage Applicants", description: "Manage fee payments for approved applicants." },
    }
};

const defaultTeacherConfig: TeacherConfig = {
    enabled: true,
    features: {
        myClasses: { enabled: true, label: "My Classes", description: "Manage syllabus and lesson plans for assigned classes." },
        progressReports: { enabled: true, label: "Progress Reports", description: "Generate and view student progress reports." },
        attendance: { enabled: true, label: "Attendance", description: "Take daily attendance for classes." },
        gradebook: { enabled: true, label: "Gradebook", description: "Enter and manage student marks." },
        performance: { enabled: true, label: "Performance", description: "Analyze student performance in subjects." },
        announcements: { enabled: true, label: "Announcements", description: "Post announcements for specific classes." },
        budgetRequest: { enabled: true, label: "Budget Request", description: "Request budget for classroom needs." },
        resources: { enabled: true, label: "Resources", description: "Book and manage shared school resources." },
        onDutyRequest: { enabled: true, label: "On-Duty Request", description: "Request on-duty leave for students." },
        personal: { enabled: true, label: "Personal", description: "View personal details, leave balance, and payslips." }
    }
};

const defaultLibrarianConfig: LibrarianConfig = {
    enabled: true,
    features: {
        manageBooks: { enabled: true, label: "Manage Books", description: "Add, edit, or remove books from the library catalog." },
        manageMembers: { enabled: true, label: "Manage Members", description: "View all student and staff library members." },
        trackMembers: { enabled: true, label: "Track Members", description: "Track book borrowing history and overdue books." }
    }
};

const defaultStudentConfig: StudentConfig = {
    enabled: true,
    features: {
        personal: { enabled: true, label: "Personal", description: "View personal profile and details." },
        todaysHomework: { enabled: true, label: "Today's Homework", description: "View homework assigned for the day." },
        applyLeave: { enabled: true, label: "Apply Leave", description: "Submit leave applications." }
    }
};

const defaultLabAssistantConfig: LabAssistantConfig = {
    enabled: true,
    features: {
        inventory: { enabled: true, label: "Inventory", description: "Manage lab equipment and consumables." },
        booking: { enabled: true, label: "Booking", description: "View lab booking schedules." },
        safety: { enabled: true, label: "Safety", description: "Access safety checklists and report incidents." },
        studentActivity: { enabled: true, label: "Student Activity", description: "Log student experiments and lab usage." },
        maintenance: { enabled: true, label: "Maintenance", description: "Log and track maintenance of lab equipment." },
        documentation: { enabled: true, label: "Documentation", description: "Manage lab-related documents and SOPs." }
    }
};

const defaultOfficeStaffConfig: OfficeStaffConfig = {
    enabled: true,
    features: {
        studentRecords: { enabled: true, label: "Student Records", description: "Access and manage student records." },
        feeCollection: { enabled: true, label: "Fee Collection", description: "Assist with fee collection and receipt generation." },
        documentGeneration: { enabled: true, label: "Document Generation", description: "Generate bonafide certificates, etc." },
        staffAttendance: { enabled: true, label: "Staff Attendance", description: "Manage attendance records for non-teaching staff." },
        communication: { enabled: true, label: "Communication", description: "Handle inquiries and parent communications." },
        eventScheduling: { enabled: true, label: "Event Scheduling", description: "Assist in scheduling school events." }
    }
};

const defaultSportsCoachConfig: SportsCoachConfig = {
    enabled: true,
    features: {
        fitnessTracking: { enabled: true, label: "Fitness Tracking", description: "Track and manage student fitness data." },
        teamManagement: { enabled: true, label: "Team Management", description: "Manage sports teams and player rosters." },
        practiceSchedules: { enabled: true, label: "Schedules", description: "Plan and view practice schedules." },
        equipmentInventory: { enabled: true, label: "Inventory", description: "Manage sports equipment inventory." },
        eventPlanning: { enabled: true, label: "Events", description: "Plan and manage sports events and matches." },
        injuryReports: { enabled: true, label: "Injury Reports", description: "Log and manage student injuries during sports activities." }
    }
};

const defaultItAdminConfig: ItAdminConfig = {
    enabled: true,
    features: {
        deviceInventory: { enabled: true, label: "Device Inventory", description: "Manage all IT hardware and software inventory." },
        networkStatus: { enabled: true, label: "Network Status", description: "Monitor the status of the school network." },
        userManagement: { enabled: true, label: "User Management", description: "Manage user accounts and permissions for school systems." },
        ticketingSystem: { enabled: true, label: "Ticketing System", description: "Handle IT support requests from staff and students." },
        backupLogs: { enabled: true, label: "Backup Logs", description: "Monitor and manage system backup logs." },
        security: { enabled: true, label: "Security", description: "Oversee security alerts and system updates." }
    }
};

const defaultSupportStaffConfig: SupportStaffConfig = {
    enabled: true,
    features: {
        taskAssignments: { enabled: true, label: "Task Assignments", description: "View and manage daily tasks and assignments." },
        maintenanceTracking: { enabled: true, label: "Maintenance Tracking", description: "Track and report maintenance issues." },
        cleaningLogs: { enabled: true, label: "Cleaning Logs", description: "Maintain logs of cleaning and sanitation schedules." },
        transportCoordination: { enabled: true, label: "Transport", description: "Coordinate with school transport services." },
        shiftManagement: { enabled: true, label: "Shift Management", description: "View and manage work shifts." },
        emergencyProtocols: { enabled: true, label: "Emergency Protocols", description: "Access emergency contact lists and protocols." }
    }
};

const defaultLanguageConfig: LanguageConfig = {
    enabled: false,
    secondLanguage: null,
};

const defaultGtmConfig: GtmConfig = {
    enabled: false,
    headScript: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MJKSTW32');`,
    bodyScript: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MJKSTW32"
height="0" width="0" style="display:none;visibility:hidden"></iframe>`
};

const defaultMetadata: { [key: string]: PageMetadata } = {
  home: { title: 'St. Lassalle School - Nurturing Future Leaders', description: "Welcome to St. Lassalle School, a place for quality education and holistic development. Explore our programs, campus, and admission process." },
  about: { title: 'About Us | St. Lassalle School', description: "Learn about the rich history, mission, and vision of St. Lassalle School. Discover our commitment to excellence in education." },
  academics: { title: 'Academics | St. Lassalle School', description: 'Explore the comprehensive academic programs at St. Lassalle School, designed to foster intellectual curiosity and a love for learning.' },
  achievements: { title: 'Achievements | St. Lassalle School', description: 'Celebrate the outstanding achievements of our students in various fields, from academics to sports and arts.' },
  admissions: { title: 'Admissions | St. Lassalle School', description: 'Begin your journey with St. Lassalle School. Find information on our admission process, key dates, and download our brochure.' },
  contact: { title: 'Contact Us | St. Lassalle School', description: 'Get in touch with St. Lassalle School. Find our address, phone number, email, and contact details for various departments.' },
  news: { title: 'News & Events | St. Lassalle School', description: 'Stay updated with the latest news, events, and happenings at St. Lassalle School. See what our students and faculty are up to.' },
  'upcoming-events': { title: 'Upcoming Events | St. Lassalle School', description: 'View our school calendar for upcoming events, holidays, and important academic dates at St. Lassalle School.' },
  faq: { title: 'FAQ | St. Lassalle School', description: 'Find answers to common questions about our school, admissions, academic programs, and more.'}
};

const defaultAdmissionsContent: AdmissionsContent = {
    description: "Join our vibrant community. Discover the application process, key dates, and what makes our school unique.",
    processTitle: "Our Admissions Process",
    keyDatesTitle: "Key Dates",
    readyToApplyTitle: "Ready to Apply?",
    readyToApplyDescription: "We look forward to welcoming you to our community. Begin your journey with us today.",
    admissionSteps: [
        { step: 1, icon: "Pencil", title: "Submit Application", description: "Complete and submit the online application form with all required documents." },
        { step: 2, icon: "FileText", title: "Entrance Assessment", description: "Prospective students will be scheduled for an age-appropriate entrance assessment." },
        { step: 3, icon: "Users", title: "Family Interview", description: "A meeting with the admissions team to discuss your child's needs and our school's philosophy." },
        { step: 4, icon: "UserCheck", title: "Admission Decision", description: "Families will be notified of the admission decision via email within two weeks of the interview." },
    ],
    keyDates: [
        { date: "October 1, 2024", event: "Application Period Opens" },
        { date: "January 15, 2025", event: "Application Deadline" },
        { date: "February 2025", event: "Assessments & Interviews" },
        { date: "March 10, 2025", event: "Admission Decisions Released" },
    ]
};

// Helper function to seed a single document if it doesn't exist
async function seedDocument<T>(collectionPath: string, docId: string, defaultData: T): Promise<T> {
    const docRef = doc(db, collectionPath, docId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
        await setDoc(docRef, defaultData);
        return defaultData;
    }
    return docSnap.data() as T;
}

// Helper function to seed a collection if it's empty
async function seedCollection<T extends { id: string | number }>(collectionPath: string, defaultData: T[]): Promise<T[]> {
    const collectionRef = collection(db, collectionPath);
    const snapshot = await getDocs(collectionRef);
    if (snapshot.empty && defaultData.length > 0) {
        const batch = writeBatch(db);
        defaultData.forEach((item) => {
            const docRef = doc(db, collectionPath, String(item.id));
            batch.set(docRef, item);
        });
        await batch.commit();
        return defaultData;
    }
    return snapshot.docs.map(doc => doc.data() as T);
}

// FAQ Actions
export async function getFaqs(): Promise<FaqItem[]> {
  const defaultFaqs: FaqItem[] = [
    { id: '1', question: 'What are the school hours?', answer: 'The school operates from 8:30 AM to 3:30 PM, Monday to Friday.' },
    { id: '2', question: 'What is the student-teacher ratio?', answer: 'Our average student-teacher ratio is 15:1, ensuring personalized attention for every student.' },
    { id: '3', question: 'Do you offer financial aid?', answer: 'Yes, we offer need-based financial aid. Please visit our financial aid page for more information and to apply.'},
    { id: '4', question: 'What extracurricular activities are available?', answer: 'We offer a wide range of extracurriculars, including sports teams, arts clubs, music programs, and academic competitions. A full list is available in our student handbook.'}
  ];
  return seedCollection<FaqItem>('faq', defaultFaqs);
}

const faqSchema = z.object({
  question: z.string().min(1, 'Question is required.'),
  answer: z.string().min(1, 'Answer is required.'),
  question_ta: z.string().optional(),
  answer_ta: z.string().optional(),
  question_hi: z.string().optional(),
  answer_hi: z.string().optional(),
  question_ml: z.string().optional(),
  answer_ml: z.string().optional(),
  question_mr: z.string().optional(),
  answer_mr: z.string().optional(),
});

export async function addFaqAction(prevState: any, formData: FormData) {
  const validatedFields = faqSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors, message: 'Validation failed.' };
  }
  try {
    const id = `faq-${Date.now()}`;
    await setDoc(doc(db, 'faq', id), { id, ...validatedFields.data });
    revalidatePath('/admin/dashboard/faq');
    revalidatePath('/faq');
    return { message: 'FAQ added successfully.', errors: null };
  } catch (e) {
    return { message: 'Failed to add FAQ.', errors: null };
  }
}

const updateFaqSchema = faqSchema.extend({
  id: z.string().min(1, 'ID is required.'),
});

export async function updateFaqAction(prevState: any, formData: FormData) {
  const validatedFields = updateFaqSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors, message: 'Validation failed.' };
  }
  const { id, ...dataToUpdate } = validatedFields.data;
  try {
    await setDoc(doc(db, 'faq', id), dataToUpdate, { merge: true });
    revalidatePath('/admin/dashboard/faq');
    revalidatePath('/faq');
    return { message: 'FAQ updated successfully.', errors: null };
  } catch (e) {
    return { message: 'Failed to update FAQ.', errors: null };
  }
}

export async function deleteFaqAction(id: string) {
  try {
    await deleteDoc(doc(db, 'faq', id));
    revalidatePath('/admin/dashboard/faq');
    revalidatePath('/faq');
    return { success: true };
  } catch (e) {
    return { success: false };
  }
}

const loginSchema = z.object({
  role: z.string().min(1, "Role is required"),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export async function loginAction(prevState: any, formData: FormData) {
    const validatedFields = loginSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return { message: "Validation failed.", role: null, loginId: null };
    }

    const { role, username, password } = validatedFields.data;
    const providedRole = role.toLowerCase();

    try {
        let userDocData: any = null;
        let userRole: string | null = null;
        
        if (providedRole === 'administrator' && username === 'admin') {
            const adminDoc = await getDoc(doc(db, 'administrator', 'admin'));
            if (adminDoc.exists()) {
                userDocData = adminDoc.data();
                userRole = 'administrator';
            }
        } else {
            const q = query(collection(db, "staff"), where("loginId", "==", username));
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                userDocData = querySnapshot.docs[0].data();
                userRole = userDocData.role.toLowerCase();
            }
        }

        if (!userDocData) {
            return { message: "Invalid username or password.", role: null, loginId: null };
        }
        
        if (userRole !== providedRole) {
            return { message: "Role does not match the provided username.", role: null, loginId: null };
        }

        const isPasswordValid = await bcrypt.compare(password, userDocData.password || "");
        if (!isPasswordValid) {
            return { message: "Invalid username or password.", role: null, loginId: null };
        }
        
        return { message: "Login successful!", role: userRole, loginId: userDocData.loginId };

    } catch (error) {
        console.error("Login Error: ", error);
        return { message: "An unexpected error occurred during login.", role: null, loginId: null };
    }
}


// School Name Actions
export async function getSchoolName(): Promise<string> {
    const configDoc = await seedDocument<{ name: string }>('config', 'school', { name: defaultSchoolName });
    return configDoc.name;
}

const schoolNameSchema = z.object({
  schoolName: z.string().min(3, 'School name must be at least 3 characters long.'),
});

export async function updateSchoolNameAction(prevState: any, formData: FormData) {
  const validatedFields = schoolNameSchema.safeParse({
    schoolName: formData.get('schoolName'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    await setDoc(doc(db, 'config', 'school'), { name: validatedFields.data.schoolName });
    revalidatePath('/', 'layout'); // Revalidate all pages to update metadata and components
    return { message: 'School name updated successfully!' };
  } catch (error) {
    console.error('Failed to update school name:', error);
    return { message: 'Failed to update school name.', errors: {} };
  }
}

// Logo Actions
export async function getLogoUrl(): Promise<string | null> {
    const configDoc = await seedDocument<{ url: string | null }>('config', 'logo', { url: defaultLogoUrl });
    return configDoc.url;
}

const logoUploadSchema = z.object({
  logo: z.instanceof(File)
    .refine((file) => file.size > 0, 'Image is required.')
    .refine((file) => file.size < 2 * 1024 * 1024, 'Image must be less than 2MB.')
});

export async function updateLogoAction(prevState: any, formData: FormData) {
    const validatedFields = logoUploadSchema.safeParse({
        logo: formData.get('logo'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    try {
        const url = await saveFileAndGetURL(validatedFields.data.logo, 'logo');
        await setDoc(doc(db, 'config', 'logo'), { url });

        revalidatePath('/', 'layout');
        return { message: 'Logo updated successfully!', url };
    } catch (error) {
        console.error('Failed to update logo:', error);
        return { message: 'Failed to update logo.', errors: {} };
    }
}



// Welcome Message Actions
const welcomeMessageSchema = z.object({
  welcomeMessage: z.string().min(10, 'Message must be at least 10 characters'),
  welcomeMessage_ta: z.string().optional(),
  welcomeMessage_hi: z.string().optional(),
  welcomeMessage_ml: z.string().optional(),
  welcomeMessage_mr: z.string().optional(),
});

const defaultWelcomeMessage = {
  message: "Welcome to St. Lassalle Thoothukudi! We're dedicated to fostering a vibrant learning community where students can achieve their full potential through academic excellence, a vibrant community, and innovative programs.",
  message_ta: "செயின்ட் லாசல்லே தூத்துக்குடிக்கு வரவேற்கிறோம்! கல்விசார் சிறப்பு, ஒரு துடிப்பான சமூகம் மற்றும் புதுமையான திட்டங்கள் மூலம் மாணவர்கள் தங்கள் முழு திறனை அடையக்கூடிய ஒரு துடிப்பான கற்றல் சமூகத்தை வளர்ப்பதற்கு நாங்கள் அர்ப்பணித்துள்ளோம்.",
  message_hi: "सेंट लासाले थूथुकुडी में आपका स्वागत है! हम एक जीवंत शिक्षण समुदाय को बढ़ावा देने के लिए समर्पित हैं, जहाँ छात्र अकादमिक उत्कृष्टता, एक जीवंत समुदाय और नवीन कार्यक्रमों के माध्यम से अपनी पूरी क्षमता हासिल कर सकते हैं।",
  message_ml: "സെന്റ് ലസാലെ തൂത്തുക്കുടിയിലേക്ക് സ്വാഗതം! അക്കാദമിക് മികവ്, ഊർജ്ജസ്വലമായ ഒരു സമൂഹം, നൂതനമായ പ്രോഗ്രാമുകൾ എന്നിവയിലൂടെ വിദ്യാർത്ഥികൾക്ക് അവരുടെ മുഴുവൻ കഴിവുകളും കൈവരിക്കാൻ കഴിയുന്ന ഒരു ഊർജ്ജസ്വലമായ പഠന സമൂഹം വളർത്തുന്നതിന് ഞങ്ങൾ പ്രതിജ്ഞാബദ്ധരാണ്.",
};

export async function getWelcomeMessage(): Promise<any> {
    return seedDocument('config', 'welcomeMessage', defaultWelcomeMessage);
}

export async function updateWelcomeMessageAction(prevState: any, formData: FormData) {
   const langConfig = await getLanguageConfig();
   const schemaEntries: any = { welcomeMessage: formData.get('welcomeMessage') };
   
   if (langConfig.enabled && langConfig.secondLanguage) {
        const key = `welcomeMessage_${langConfig.secondLanguage}`;
        schemaEntries[key] = formData.get(key);
   }

   const validatedFields = welcomeMessageSchema.safeParse(schemaEntries);
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    const dataToSave: { [key: string]: any } = { message: validatedFields.data.welcomeMessage };

    if (langConfig.enabled && langConfig.secondLanguage) {
        const messageKey = `message_${langConfig.secondLanguage}`;
        const formKey = `welcomeMessage_${langConfig.secondLanguage}`;
        const translatedMessage = validatedFields.data[formKey as keyof typeof validatedFields.data];
        if (translatedMessage) {
            dataToSave[messageKey] = translatedMessage;
        }
    }
    
    await setDoc(doc(db, 'config', 'welcomeMessage'), dataToSave, { merge: true });
    
    revalidatePath('/');
    revalidatePath('/admin/dashboard/home');
    return { message: 'Welcome message updated successfully!' };
  } catch (error) {
    console.error('Failed to save welcome message:', error);
    return { message: 'Failed to update welcome message.', errors: {} };
  }
}

// Banner Image Actions
const bannerUploadSchema = z.object({
  bannerImage: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.'),
});

async function saveFileAndGetURL(file: File, folder: string): Promise<string> {
    const fileName = `${Date.now()}-${file.name}`;
    const fileRef = storageRef(storage, `${folder}/${fileName}`);
    await uploadBytes(fileRef, file);
    return await getDownloadURL(fileRef);
}


export async function uploadBannerImageAction(prevState: any, formData: FormData) {
  const validatedFields = bannerUploadSchema.safeParse({
    bannerImage: formData.get('bannerImage'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }
  
  try {
    const imageUrl = await saveFileAndGetURL(validatedFields.data.bannerImage, 'banners');
    
    const bannerDocRef = doc(db, 'config', 'bannerImages');
    const docSnap = await getDoc(bannerDocRef);
    const currentImages = docSnap.exists() ? docSnap.data().urls : [];
    
    await setDoc(bannerDocRef, { urls: [...currentImages, imageUrl] });

    revalidatePath('/');
    revalidatePath('/admin/dashboard/home');
    return { message: 'Banner image uploaded successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to upload banner image:', error);
    return { message: 'Failed to upload image.', errors: {} };
  }
}

export async function getBannerImages(): Promise<string[]> {
    const docSnap = await getDoc(doc(db, 'config', 'bannerImages'));
    if (docSnap.exists()) {
        return docSnap.data().urls || [];
    }
    return [];
}

// About Us Page Actions
export async function getAboutUsContent(): Promise<AboutUsContent> {
  return seedDocument<AboutUsContent>('pages', 'aboutUs', defaultAboutUsContent);
}

const aboutUsSchema = z.object({
  mission: z.string().min(10, 'Mission statement is required.'),
  vision: z.string().min(10, 'Vision statement is required.'),
  values: z.string().min(10, 'Values statement is required.'),
  history: z.string().min(20, 'History is required.'),
  mission_hi: z.string().optional(),
  vision_hi: z.string().optional(),
  values_hi: z.string().optional(),
  history_hi: z.string().optional(),
  mission_ta: z.string().optional(),
  vision_ta: z.string().optional(),
  values_ta: z.string().optional(),
  history_ta: z.string().optional(),
  mission_ml: z.string().optional(),
  vision_ml: z.string().optional(),
  values_ml: z.string().optional(),
  history_ml: z.string().optional(),
  mission_mr: z.string().optional(),
  vision_mr: z.string().optional(),
  values_mr: z.string().optional(),
  history_mr: z.string().optional(),
});

const aboutUsImageSchema = z.object({
    historyImage: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.'),
});

export async function updateAboutUsContentAction(prevState: any, formData: FormData) {
  const langConfig = await getLanguageConfig();
  const schemaEntries: any = {
      mission: formData.get('mission'),
      vision: formData.get('vision'),
      values: formData.get('values'),
      history: formData.get('history'),
  };

  if (langConfig.enabled && langConfig.secondLanguage) {
      const lang = langConfig.secondLanguage;
      schemaEntries[`mission_${lang}`] = formData.get(`mission_${lang}`);
      schemaEntries[`vision_${lang}`] = formData.get(`vision_${lang}`);
      schemaEntries[`values_${lang}`] = formData.get(`values_${lang}`);
      schemaEntries[`history_${lang}`] = formData.get(`history_${lang}`);
  }

  const validatedFields = aboutUsSchema.safeParse(schemaEntries);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    await setDoc(doc(db, 'pages', 'aboutUs'), validatedFields.data, { merge: true });
    revalidatePath('/about');
    revalidatePath('/admin/dashboard/about');
    return { message: 'About Us content updated successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to update About Us content:', error);
    return { message: 'Failed to update content.', errors: {} };
  }
}

export async function updateAboutUsImageAction(prevState: any, formData: FormData) {
    const validatedFields = aboutUsImageSchema.safeParse({
        historyImage: formData.get('historyImage'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    try {
        const imageUrl = await saveFileAndGetURL(validatedFields.data.historyImage, 'about');
        await setDoc(doc(db, 'pages', 'aboutUs'), { historyImage: imageUrl }, { merge: true });

        revalidatePath('/about');
        revalidatePath('/admin/dashboard/about');
        return { message: 'History image updated successfully!', errors: {} };
    } catch (error) {
        console.error('Failed to update history image:', error);
        return { message: 'Failed to update image.', errors: {} };
    }
}

// Academics Page Actions
export async function getAcademicsContent(): Promise<Course[]> {
  return seedCollection<Course>('academics', []);
}

const addDepartmentSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export async function addDepartmentAction(prevState: any, formData: FormData) {
    const validatedFields = addDepartmentSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    try {
        const id = `dept-${validatedFields.data.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
        const newDepartment: Course = {
            id,
            title: validatedFields.data.title,
            description: validatedFields.data.description,
            faculty: [],
        };
        
        await setDoc(doc(db, 'academics', id), newDepartment);
        
        revalidatePath('/academics');
        revalidatePath('/admin/dashboard/academics');
        return { message: 'Department added successfully!', errors: {} };
    } catch (error) {
        console.error('Failed to add department:', error);
        return { message: 'Failed to add department.', errors: {} };
    }
}

export async function deleteDepartmentAction(deptId: string) {
    await deleteDoc(doc(db, 'academics', deptId));
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
}

const saveStaffSchema = z.object({
  deptId: z.string(),
  name: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  originalName: z.string().optional(),
  staffId: z.string().optional(),
});

export async function saveStaffAction(prevState: any, formData: FormData) {
    const validatedFields = saveStaffSchema.safeParse({
        deptId: formData.get('deptId'),
        name: formData.get('name'),
        title: formData.get('title'),
        originalName: formData.get('originalName'),
        staffId: formData.get('staffId'),
    });
    
    if (!validatedFields.success) { return; }

    const { deptId, name, title, originalName, staffId } = validatedFields.data;
    
    const deptRef = doc(db, 'academics', deptId);
    const deptSnap = await getDoc(deptRef);

    if(!deptSnap.exists()) return;

    let faculty: Faculty[] = deptSnap.data().faculty || [];
    let staffName = name;

    if (staffId) {
        const staffDoc = await getDoc(doc(db, 'staff', staffId));
        if (staffDoc.exists()) {
            const staffData = staffDoc.data() as StaffMember;
            staffName = `${staffData.firstName} ${staffData.lastName}`;
        }
    }
    
    if (!staffName) return;

    if (originalName) { // Editing
        const staffIndex = faculty.findIndex((s: Faculty) => s.name === originalName);
        if(staffIndex !== -1) {
            faculty[staffIndex] = { ...faculty[staffIndex], name: staffName, title };
        }
    } else { // Adding
        faculty.push({ name: staffName, title, avatar: "https://placehold.co/100x100.png", avatarHint: "person portrait" });
    }
    
    await setDoc(deptRef, { faculty }, { merge: true });
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
}

export async function deleteStaffAction(deptId: string, staffName: string) {
    const deptRef = doc(db, 'academics', deptId);
    const deptSnap = await getDoc(deptRef);
    if (!deptSnap.exists()) return;

    let faculty = deptSnap.data().faculty || [];
    const updatedFaculty = faculty.filter((staff: Faculty) => staff.name !== staffName);
    
    await setDoc(deptRef, { faculty: updatedFaculty }, { merge: true });
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
}

// Admissions Page Actions
export async function getAdmissionsContent(): Promise<AdmissionsContent> {
  return seedDocument<AdmissionsContent>('pages', 'admissionsContent', defaultAdmissionsContent);
}

export async function updateAdmissionsContent(content: AdmissionsContent): Promise<{ success: boolean; message: string }> {
  try {
    await setDoc(doc(db, 'pages', 'admissionsContent'), content, { merge: true });
    revalidatePath('/admissions');
    revalidatePath('/admin/dashboard/admissions');
    return { success: true, message: 'Admissions content updated successfully.' };
  } catch (error) {
    console.error('Error updating admissions content:', error);
    return { success: false, message: 'Failed to update admissions content.' };
  }
}


// News & Events Actions
export async function getEvents(): Promise<Event[]> {
    return seedCollection<Event>('events', []);
}


const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title cannot exceed 100 characters'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  image: z.instanceof(File).refine(file => file.size > 0, 'Image is required for a full event post.').optional(),
  otherImages: z.array(z.instanceof(File)).optional(),
  eventType: z.enum(['Sports', 'Academic', 'General']).optional(),
  sportsList: z.array(z.string()).optional(),
  addedBy: z.string().optional(),
});

const updateEventSchema = eventSchema.extend({
  id: z.coerce.number(),
  image: z.instanceof(File).optional(),
});


export async function addEventAction(prevState: any, formData: FormData) {
  const rawData = {
      title: formData.get('title'),
      date: formData.get('date'),
      description: formData.get('description'),
      image: formData.get('image'),
      otherImages: formData.getAll('otherImages').filter((f: FormDataEntryValue): f is File => f instanceof File && f.size > 0),
      eventType: formData.get('eventType'),
      sportsList: formData.get('sportsList') ? JSON.parse(formData.get('sportsList') as string) : undefined,
      addedBy: formData.get('addedBy'),
  };
  
  let finalData = {...rawData};
  // Make image optional
  if (!rawData.image || (rawData.image instanceof File && rawData.image.size === 0)) {
    delete finalData.image; 
  }

  const validatedFields = eventSchema.safeParse(finalData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the form for errors.',
    };
  }
  const { title, date, description, image, otherImages, ...rest } = validatedFields.data;
  
  try {
    const imagePath = image ? await saveFileAndGetURL(image, 'events') : 'https://placehold.co/600x400.png';
    const otherImagePaths = await Promise.all(otherImages?.map(file => saveFileAndGetURL(file, 'events')) || []);

    const id = Date.now();
    const newEvent: Event = {
      id,
      title,
      date,
      description,
      image: imagePath,
      imageHint: 'school event',
      otherImages: otherImagePaths,
      ...rest,
      addedOn: new Date().toISOString(),
    };

    await setDoc(doc(db, 'events', String(id)), newEvent);
    revalidatePath('/news');
    revalidatePath('/news/upcoming');
    revalidatePath('/admin/dashboard/news');
    revalidatePath('/admin/dashboard/upcoming-events');
    revalidatePath('/principal/dashboard/events-calendar');
    revalidatePath('/sports-coach/dashboard/event-planning');
    return { message: `Event "${title}" added successfully!`, errors: {} };
  } catch (error) {
      console.error('Failed to save event:', error);
      return { message: 'Failed to save event.', errors: {} };
  }
}

export async function updateEventAction(prevState: any, formData: FormData) {
    const rawData = {
      id: formData.get('id'),
      title: formData.get('title'),
      date: formData.get('date'),
      description: formData.get('description'),
      image: formData.get('image'),
      otherImages: formData.getAll('otherImages').filter((f: FormDataEntryValue): f is File => f instanceof File && f.size > 0),
    };
    
    const validatedFields = updateEventSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }
    const { id, title, date, description, image, otherImages } = validatedFields.data;

    try {
        const eventRef = doc(db, 'events', String(id));
        const snapshot = await getDoc(eventRef);
        if (!snapshot.exists()) {
            return { message: 'Event not found.', errors: {} };
        }
        const eventToUpdate = snapshot.data() as Event;
        
        let imagePath = eventToUpdate.image;
        if (image && image.size > 0) {
            imagePath = await saveFileAndGetURL(image, 'events');
        }
        
        const otherImagePaths = eventToUpdate.otherImages || [];
        if (otherImages && otherImages.length > 0) {
            const newImageUrls = await Promise.all(otherImages.map(file => saveFileAndGetURL(file, 'events')));
            otherImagePaths.push(...newImageUrls);
        }

        const updatedEventData = { ...eventToUpdate, title, date, description, image: imagePath, otherImages: otherImagePaths };
        await setDoc(eventRef, updatedEventData);
        
        revalidatePath('/news');
        revalidatePath('/news/upcoming');
        revalidatePath('/admin/dashboard/news');
        revalidatePath('/principal/dashboard/events-calendar');
        return { message: `Event "${title}" updated successfully!`, errors: {} };
    } catch (error) {
        console.error('Failed to update event:', error);
        return { message: 'Failed to update event.', errors: {} };
    }
}

export async function deleteEventAction(eventId: number) {
    await deleteDoc(doc(db, 'events', String(eventId)));
    revalidatePath('/news');
    revalidatePath('/news/upcoming');
    revalidatePath('/admin/dashboard/news');
    revalidatePath('/principal/dashboard/events-calendar');
}

// Achievements Actions
export async function getAchievements(): Promise<Achievement[]> {
    return seedCollection<Achievement>('achievements', []);
}


const achievementSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  studentName: z.string().min(3, 'Student name is required'),
  date: z.string().min(1, 'Date is required'),
  category: z.enum(["Educational", "Sports", "Cultural"]),
  description: z.string().min(10, 'Description is required'),
  image: z.instanceof(File).refine(file => file.size > 0, 'Image is required').refine(file => file.size < 4 * 1024 * 1024, 'Image must be less than 4MB'),
});

const updateAchievementSchema = achievementSchema.extend({
  id: z.string(),
  image: z.instanceof(File).refine(file => file.size < 4 * 1024 * 1024, 'Image must be less than 4MB').optional(),
});


export async function addAchievementAction(prevState: any, formData: FormData) {
  const validatedFields = achievementSchema.safeParse({
    title: formData.get('title'),
    studentName: formData.get('studentName'),
    date: formData.get('date'),
    category: formData.get('category'),
    description: formData.get('description'),
    image: formData.get('image'),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors, message: 'Validation failed.' };
  }
  const { image, ...achievementData } = validatedFields.data;

  try {
    const imageUrl = await saveFileAndGetURL(image, 'achievements');
    const id = `ach-${Date.now()}`;
    const newAchievement: Achievement = {
      id,
      ...achievementData,
      image: imageUrl,
    };
    await setDoc(doc(db, 'achievements', id), newAchievement);
    revalidatePath('/achievements');
    revalidatePath('/admin/dashboard/achievements');
    return { message: 'Achievement added successfully!', errors: {} };
  } catch (error) {
    return { message: 'Failed to add achievement.', errors: {} };
  }
}

export async function updateAchievementAction(prevState: any, formData: FormData) {
  const validatedFields = updateAchievementSchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title'),
    studentName: formData.get('studentName'),
    date: formData.get('date'),
    category: formData.get('category'),
    description: formData.get('description'),
    image: formData.get('image'),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors, message: 'Validation failed.' };
  }
  
  const { id, image, ...achievementData } = validatedFields.data;

  try {
    const achievementRef = doc(db, 'achievements', id);
    const snapshot = await getDoc(achievementRef);
    if (!snapshot.exists()) {
      return { message: 'Achievement not found.', errors: {} };
    }
    const currentAchievement = snapshot.data() as Achievement;
    let imageUrl = currentAchievement.image;

    if (image && image.size > 0) {
      imageUrl = await saveFileAndGetURL(image, 'achievements');
    }
    
    const updatedAchievement = { ...currentAchievement, ...achievementData, image: imageUrl };
    await setDoc(achievementRef, updatedAchievement);
    
    revalidatePath('/achievements');
    revalidatePath('/admin/dashboard/achievements');
    return { message: 'Achievement updated successfully!', errors: {} };
  } catch (error) {
    return { message: 'Failed to update achievement.', errors: {} };
  }
}

export async function deleteAchievementAction(achievementId: string) {
    await deleteDoc(doc(db, 'achievements', achievementId));
    revalidatePath('/achievements');
    revalidatePath('/admin/dashboard/achievements');
}


// Contact Page Actions
export async function getContactInfo(): Promise<ContactInfo> {
  return seedDocument<ContactInfo>('pages', 'contactInfo', defaultContactInfo);
}

const contactInfoSchema = z.object({
  name: z.string().min(3, 'Office name is required.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(10, 'Phone number is required.'),
  address: z.string().min(10, 'Address is required'),
  name_hi: z.string().optional(),
  address_hi: z.string().optional(),
  name_ta: z.string().optional(),
  address_ta: z.string().optional(),
  name_ml: z.string().optional(),
  address_ml: z.string().optional(),
  name_mr: z.string().optional(),
  address_mr: z.string().optional(),
});

export async function updateContactInfoAction(prevState: any, formData: FormData) {
  const langConfig = await getLanguageConfig();
  const schemaEntries: any = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
  };

  if (langConfig.enabled && langConfig.secondLanguage) {
      const lang = langConfig.secondLanguage;
      schemaEntries[`name_${lang}`] = formData.get(`name_${lang}`);
      schemaEntries[`address_${lang}`] = formData.get(`address_${lang}`);
  }

  const validatedFields = contactInfoSchema.safeParse(schemaEntries);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    await setDoc(doc(db, 'pages', 'contactInfo'), validatedFields.data, { merge: true });
    revalidatePath('/contact');
    revalidatePath('/admin/dashboard/contact');
    return { message: 'Contact information updated successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to update contact info:', error);
    return { message: 'Failed to update contact information.', errors: {} };
  }
}

// Theme actions
const themeSchema = z.object({
  colorTheme: z.enum(['theme-default', 'theme-ocean', 'theme-sunset', 'theme-forest', 'theme-ruby', 'theme-sapphire', 'theme-emerald', 'theme-amethyst', 'theme-topaz', 'theme-garnet', 'theme-aquamarine', 'theme-rose', 'theme-onyx', 'theme-citrine', 'theme-jade', 'theme-slate_blue', 'theme-coral', 'theme-lavender', 'theme-mint', 'theme-peach']),
  backgroundTheme: z.enum(['bg-theme-default', 'bg-theme-light', 'bg-theme-dark', 'bg-theme-sepia', 'bg-theme-slate_bg', 'bg-theme-sky', 'bg-theme-olive', 'bg-theme-plum', 'bg-theme-cream', 'bg-theme-midnight']),
});

export async function getThemeConfig() {
    const defaultConfig = { colorTheme: 'theme-default', backgroundTheme: 'bg-theme-default' };
    return seedDocument('config', 'theme', defaultConfig);
}

export async function updateThemeAction(prevState: any, formData: FormData) {
  const validatedFields = themeSchema.safeParse({
    colorTheme: formData.get('colorTheme'),
    backgroundTheme: formData.get('backgroundTheme'),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    await setDoc(doc(db, 'config', 'theme'), validatedFields.data);
    revalidatePath('/', 'layout');
    return { message: 'Theme updated successfully!' };
  } catch (error) {
    console.error('Failed to save theme:', error);
    return { message: 'Failed to update theme.', errors: {} };
  }
}

// Admissions Brochure Actions
const brochureUploadSchema = z.object({
  brochure: z.instanceof(File)
    .refine((file) => file.size > 0, 'PDF file is required.')
    .refine((file) => file.type === 'application/pdf', 'File must be a PDF.')
    .refine((file) => file.size < 10 * 1024 * 1024, 'File must be less than 10MB.'),
});

export async function getBrochureUrl(): Promise<string | null> {
    const docSnap = await getDoc(doc(db, 'pages', 'admissions'));
    if (docSnap.exists()) {
        return docSnap.data().brochureUrl || null;
    }
    return null;
}

export async function uploadBrochureAction(prevState: any, formData: FormData) {
    const validatedFields = brochureUploadSchema.safeParse({
        brochure: formData.get('brochure'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    try {
        const url = await saveFileAndGetURL(validatedFields.data.brochure, 'brochures');
        await setDoc(doc(db, 'pages', 'admissions'), { brochureUrl: url });

        revalidatePath('/admissions');
        revalidatePath('/admin/dashboard/admissions');
        return { message: 'Brochure uploaded successfully!', errors: {}, url };
    } catch (error) {
        console.error('Failed to upload brochure:', error);
        return { message: 'Failed to upload brochure.', errors: {} };
    }
}

// Resource Actions
const addResourceSchema = z.object({
  name: z.string().min(3, "Resource name must be at least 3 characters"),
});

export async function getResources(): Promise<Resource[]> {
    return seedCollection<Resource>('resources', []);
}

export async function addResourceAction(prevState: any, formData: FormData) {
    const validatedFields = addResourceSchema.safeParse({
        name: formData.get('name'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    try {
        const id = `res-${validatedFields.data.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
        const newResource: Resource = {
            id,
            name: validatedFields.data.name,
        };
        
        await setDoc(doc(db, 'resources', id), newResource);
        
        revalidatePath('/admin/dashboard/resources');
        revalidatePath('/principal/dashboard/resources');
        revalidatePath('/teachers/dashboard/resources');
        return { message: 'Resource added successfully!', errors: {} };
    } catch (error) {
        console.error('Failed to add resource:', error);
        return { message: 'Failed to add resource.', errors: {} };
    }
}

export async function deleteResourceAction(resourceId: string) {
    try {
        await deleteDoc(doc(db, 'resources', resourceId));
        revalidatePath('/admin/dashboard/resources');
        revalidatePath('/principal/dashboard/resources');
        revalidatePath('/teachers/dashboard/resources');
        return { success: true, message: 'Resource deleted successfully.' };
    } catch (error) {
        console.error('Failed to delete resource:', error);
        return { success: false, message: 'Failed to delete resource.' };
    }
}

// Role Configuration Actions
export async function getManagerConfig(): Promise<ManagerConfig> {
    return seedDocument<ManagerConfig>('configuration', 'manager', defaultManagerConfig);
}

export async function updateManagerConfigAction(newConfig: ManagerConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'manager'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Manager configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getPrincipalConfig(): Promise<PrincipalConfig> {
  const docRef = doc(db, 'configuration', 'principal');
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    await setDoc(docRef, defaultPrincipalConfig);
    return defaultPrincipalConfig;
  }

  const existingConfig = docSnap.data() as PrincipalConfig;
  // Merge default features into existing config to handle newly added features
  const mergedConfig: PrincipalConfig = {
    ...defaultPrincipalConfig,
    ...existingConfig,
    features: {
      ...defaultPrincipalConfig.features,
      ...existingConfig.features,
    },
  };

  // If new features were added, save the merged config back to Firestore
  if (JSON.stringify(mergedConfig) !== JSON.stringify(existingConfig)) {
    await setDoc(docRef, mergedConfig);
  }

  return mergedConfig;
}


export async function updatePrincipalConfigAction(newConfig: PrincipalConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'principal'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Principal configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getAccountantConfig(): Promise<AccountantConfig> {
    return seedDocument<AccountantConfig>('configuration', 'accountant', defaultAccountantConfig);
}

export async function updateAccountantConfigAction(newConfig: AccountantConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'accountant'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Accountant configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getTeacherConfig(): Promise<TeacherConfig> {
    const config = await seedDocument<TeacherConfig>('configuration', 'teacher', defaultTeacherConfig);
    if(config.features.manageStaff){
        config.features.manageStaff.label = "Manage Staff";
        config.features.manageStaff.description = "Add or remove staff from the directory.";
        await setDoc(doc(db, 'configuration', 'teacher'), config);
    }

    return config;
}

export async function updateTeacherConfigAction(newConfig: TeacherConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'teacher'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Teacher configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getLibrarianConfig(): Promise<LibrarianConfig> {
    return seedDocument<LibrarianConfig>('configuration', 'librarian', defaultLibrarianConfig);
}

export async function updateLibrarianConfigAction(newConfig: LibrarianConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'librarian'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Librarian configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getStudentConfig(): Promise<StudentConfig> {
    return seedDocument<StudentConfig>('configuration', 'student', defaultStudentConfig);
}

const studentConfigSchema = z.object({
  enabled: z.boolean(),
  features: z.object({
    personal: z.object({ enabled: z.boolean(), label: z.string(), description: z.string() }),
    todaysHomework: z.object({ enabled: z.boolean(), label: z.string(), description: z.string() }),
    applyLeave: z.object({ enabled: z.boolean(), label: z.string(), description: z.string() }),
  })
});

export async function updateStudentConfigAction(newConfig: StudentConfig) {
    try {
        const validatedConfig = studentConfigSchema.parse(newConfig);
        await setDoc(doc(db, 'configuration', 'student'), validatedConfig);
        revalidatePath('/admin/dashboard/configuration');
        revalidatePath('/'); // Revalidate footer on all pages
        return { success: true, message: 'Student configuration updated successfully.' };
    } catch (error) {
        console.error('Failed to update student config:', error);
        return { success: false, message: 'Failed to update student configuration.' };
    }
}

export async function getLabAssistantConfig(): Promise<LabAssistantConfig> {
    return seedDocument<LabAssistantConfig>('configuration', 'labAssistant', defaultLabAssistantConfig);
}

export async function updateLabAssistantConfigAction(newConfig: LabAssistantConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'labAssistant'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Lab Assistant configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getOfficeStaffConfig(): Promise<OfficeStaffConfig> {
    return seedDocument<OfficeStaffConfig>('configuration', 'officeStaff', defaultOfficeStaffConfig);
}

export async function updateOfficeStaffConfigAction(newConfig: OfficeStaffConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'officeStaff'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Office Staff configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getSportsCoachConfig(): Promise<SportsCoachConfig> {
    return seedDocument<SportsCoachConfig>('configuration', 'sportsCoach', defaultSportsCoachConfig);
}

export async function updateSportsCoachConfigAction(newConfig: SportsCoachConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'sportsCoach'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Sports Coach configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getItAdminConfig(): Promise<ItAdminConfig> {
    return seedDocument<ItAdminConfig>('configuration', 'itAdmin', defaultItAdminConfig);
}

export async function updateItAdminConfigAction(newConfig: ItAdminConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'itAdmin'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'IT Administrator configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getSupportStaffConfig(): Promise<SupportStaffConfig> {
    return seedDocument<SupportStaffConfig>('configuration', 'supportStaff', defaultSupportStaffConfig);
}

export async function updateSupportStaffConfigAction(newConfig: SupportStaffConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'supportStaff'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Support Staff configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

// Language Configuration Actions
export async function getLanguageConfig(): Promise<LanguageConfig> {
    return seedDocument<LanguageConfig>('config', 'language', defaultLanguageConfig);
}

const languageConfigSchema = z.object({
  enabled: z.boolean(),
  secondLanguage: z.string().nullable(),
});

export async function updateLanguageConfigAction(config: LanguageConfig) {
    try {
        const validatedConfig = languageConfigSchema.parse(config);
        await setDoc(doc(db, 'config', 'language'), validatedConfig);
        revalidatePath('/admin/dashboard/settings');
        revalidatePath('/', 'layout');
        return { success: true, message: 'Language configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update language configuration.' };
    }
}

// CMS Configuration Actions
export async function getCmsConfig(): Promise<CmsConfig> {
    return seedDocument<CmsConfig>('configuration', 'cms', defaultCmsConfig);
}

export async function updateCmsConfigAction(newConfig: CmsConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'cms'), newConfig);
        revalidatePath('/admin/dashboard/settings');
        revalidatePath('/admin/layout');
        return { success: true, message: 'CMS configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update CMS configuration.' };
    }
}


// Menu Configuration Actions
export async function getMenuConfig(): Promise<MenuConfig> {
    return seedDocument<MenuConfig>('configuration', 'menu', defaultMenuConfig);
}

export async function updateMenuConfigAction(newConfig: MenuConfig) {
    try {
        await setDoc(doc(db, 'configuration', 'menu'), newConfig);
        revalidatePath('/', 'layout'); // Revalidate all pages that might use the nav
        return { success: true, message: 'Menu configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update menu configuration.' };
    }
}


// Metadata Actions
const metadataSchema = z.object({
  pageKey: z.string(),
  metaTitle: z.string().min(3, "Title must be at least 3 characters").max(60, "Title cannot exceed 60 characters"),
  metaDescription: z.string().min(10, "Description must be at least 10 characters").max(160, "Description cannot exceed 160 characters"),
});

export async function getMetadataForPage(pageKey: string): Promise<PageMetadata | null> {
    const docSnap = await getDoc(doc(db, 'metadata', pageKey));
    if(docSnap.exists()){
        return docSnap.data() as PageMetadata;
    }
    await setDoc(doc(db, 'metadata', pageKey), defaultMetadata[pageKey] || { title: '', description: '' });
    return defaultMetadata[pageKey] || null;
}

export async function updateMetadataAction(prevState: any, formData: FormData) {
    const validatedFields = metadataSchema.safeParse({
        pageKey: formData.get('pageKey'),
        metaTitle: formData.get('metaTitle'),
        metaDescription: formData.get('metaDescription'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    const { pageKey, metaTitle, metaDescription } = validatedFields.data;

    try {
        await setDoc(doc(db, 'metadata', pageKey), {
            title: metaTitle,
            description: metaDescription,
        });
        revalidatePath(`/${pageKey}`, 'layout');
        return { message: 'Metadata updated successfully!', errors: {} };
    } catch (error) {
        return { message: 'Failed to update metadata.', errors: {} };
    }
}

// GTM Actions
export async function getGtmConfig(): Promise<GtmConfig> {
    return seedDocument('config', 'gtm', defaultGtmConfig);
}

const gtmSchema = z.object({
    headScript: z.string().optional(),
    bodyScript: z.string().optional(),
});

export async function updateGtmConfig(config: Partial<GtmConfig>) {
    const validatedFields = gtmSchema.safeParse(config);
    if (!validatedFields.success) {
        return { success: false, message: 'Validation failed.' };
    }
    
    try {
        const dataToSave = {
            enabled: !!(validatedFields.data.headScript || validatedFields.data.bodyScript),
            ...validatedFields.data
        };
        await setDoc(doc(db, 'config', 'gtm'), dataToSave);
        revalidatePath('/', 'layout');
        return { success: true, message: 'GTM configuration updated successfully.' };
    } catch (e) {
        return { success: false, message: 'Failed to update GTM configuration.' };
    }
}

// Remarks/Homework Actions
export async function getTodaysRemarks(): Promise<Remark[]> {
    const today = new Date().toISOString().split('T')[0];
    const remarksCollectionRef = collection(db, 'remarks', today, 'entries');
    const snapshot = await getDocs(remarksCollectionRef);
    if (!snapshot.empty) {
        return snapshot.docs.map(doc => doc.data() as Remark);
    }
    return [];
}

export async function saveRemarkAction(remark: Remark) {
    const { date, teacherId, class: className } = remark;
    const remarkId = `${teacherId}-${className}-${Date.now()}`.replace(/[^a-zA-Z0-9-]/g, '');
    const remarkDocRef = doc(db, 'remarks', date, 'entries', remarkId);
    await setDoc(remarkDocRef, remark);
}

// Staff Directory Actions
export async function getStaffDirectory(): Promise<StaffMember[]> {
    const adminDocRef = doc(db, 'administrator', defaultAdministrator.id);
    const adminDoc = await getDoc(adminDocRef);

    if (!adminDoc.exists()) {
        const hashedPassword = await bcrypt.hash(defaultAdministrator.password, 10);
        await setDoc(adminDocRef, { ...defaultAdministrator, password: hashedPassword });
    }
    
    const snapshot = await getDocs(collection(db, 'staff'));
    return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as StaffMember));
}

export async function getLoggedInTeacher(): Promise<StaffMember | null> {
    if (typeof window !== 'undefined') {
        const loginId = localStorage.getItem('teacherUsername');
        if (!loginId) return null;
        
        const q = query(collection(db, "staff"), where("loginId", "==", loginId));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            return querySnapshot.docs[0].data() as StaffMember;
        }
    }
    return null;
}


const staffMemberSchema = z.object({
    id: z.string().optional(),
    loginId: z.string().min(1, "Login ID is required"),
    password: z.string().optional(),
    firstName: z.string().min(1, "First name is required"),
    middleName: z.string().optional(),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email."),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(['Male', 'Female', 'Other'], { required_error: "Gender is required" }),
    maritalStatus: z.enum(['Single', 'Married', 'Other'], { required_error: "Marital status is required" }),
    role: z.string().min(1, "Role is required"),
    educationalQualification: z.string().min(1, "Qualification is required"),
    contactNumber: z.string().min(1, "Contact number is required"),
    alternateContactNumber: z.string().optional(),
    department: z.string().min(1, "Department is required"),
    experienceInYears: z.coerce.number().min(0, "Experience must be a positive number"),
    emergencyContactName: z.string().min(1, "Emergency contact name is required"),
    emergencyContactNumber: z.string().min(1, "Emergency contact number is required"),
});


export async function addStaffMemberAction(prevState: any, formData: FormData) {
    const validatedFields = staffMemberSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed. Please check the form fields.",
        };
    }
    
    const { password, ...data } = validatedFields.data;
    
    try {
        const q = query(collection(db, 'staff'), where("loginId", "==", data.loginId));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            return { message: "This Login ID is already taken. Please choose another.", errors: { loginId: ["Login ID is already in use."] } };
        }

        if (!password) {
             return { message: "Password is required for new staff members.", errors: { password: ["Password is required"] } };
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        const staffCollectionRef = collection(db, 'staff');
        const newStaffDocRef = doc(staffCollectionRef);
        
        const newStaffMember: StaffMember = {
            ...data,
            id: newStaffDocRef.id,
            password: hashedPassword,
            avatar: 'https://placehold.co/100x100.png',
        };

        await setDoc(newStaffDocRef, newStaffMember);

        revalidatePath('/manager/dashboard/manage-staff');
        revalidatePath('/admin/dashboard/manage-manager');
        revalidatePath('/admin/dashboard/admin-settings');
        return { message: `Successfully added ${newStaffMember.firstName} ${newStaffMember.lastName}.`, errors: null };
    } catch (error: any) {
        console.error("Failed to add staff member:", error);
        return { message: error.message || "An unexpected error occurred.", errors: null };
    }
}

const singleStaffMemberSchema = z.object({
    firstName: z.string().min(1),
    middleName: z.string().optional().nullable(),
    lastName: z.string().min(1),
    email: z.string().email(),
    dateOfBirth: z.string().min(1),
    gender: z.enum(['Male', 'Female', 'Other']),
    maritalStatus: z.enum(['Single', 'Married', 'Other']),
    role: z.string().min(1),
    educationalQualification: z.string().min(1),
    contactNumber: z.string().min(1),
    alternateContactNumber: z.string().optional().nullable(),
    department: z.string().min(1),
    experienceInYears: z.coerce.number().min(0),
    emergencyContactName: z.string().min(1),
    emergencyContactNumber: z.string().min(1),
});

export async function addSingleStaffMemberFromBulkAction(staffData: BulkStaffUploadData) {
    try {
        const dataToValidate = {
            ...staffData,
            middleName: staffData.middleName || null,
            alternateContactNumber: staffData.alternateContactNumber || null
        };

        const validatedFields = singleStaffMemberSchema.safeParse(dataToValidate);

        if (!validatedFields.success) {
            console.error("Validation failed for record:", validatedFields.error.flatten().fieldErrors);
            return { success: false, message: "Validation failed for a record.", errorDetails: validatedFields.error.flatten().fieldErrors };
        }

        const { firstName, lastName, dateOfBirth, email, ...rest } = validatedFields.data;
        const loginId = `${firstName.toLowerCase().replace(/\s/g, '')}.${lastName.toLowerCase().charAt(0)}`;
        const password_raw = `${firstName.slice(0, 4).toLowerCase().replace(/[^a-z]/g, 'a')}${format(new Date(dateOfBirth), 'ddMM')}@!`;
        
        const q = query(collection(db, 'staff'), where("loginId", "==", loginId));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            return { success: false, message: `Login ID ${loginId} already exists.` };
        }
        
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password_raw, saltRounds);
        
        const staffCollectionRef = collection(db, 'staff');
        const staffDocRef = doc(staffCollectionRef);

        const newStaffMember: StaffMember & { password?: string } = {
            id: staffDocRef.id,
            loginId,
            password: hashedPassword,
            firstName,
            lastName,
            dateOfBirth,
            email,
            middleName: rest.middleName || undefined,
            alternateContactNumber: rest.alternateContactNumber || undefined,
            ...rest,
            avatar: 'https://placehold.co/100x100.png',
        };

        await setDoc(staffDocRef, newStaffMember);
        
        return { 
            success: true, 
            message: "Staff created", 
            credentials: { name: `${firstName} ${lastName}`, loginId, email, password_raw } 
        };
    } catch (error: any) {
        console.error(`Failed to add staff member:`, error);
        return { success: false, message: error.message || "An unexpected error occurred." };
    }
}


export async function updateStaffMemberAction(prevState: any, formData: FormData) {
    const validatedFields = staffMemberSchema.extend({ id: z.string() }).safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed. Please check the form fields.",
        };
    }
    const { id, password, ...dataToUpdate } = validatedFields.data;

    try {
        const staffDocRef = doc(db, 'staff', id);
        const staffDoc = await getDoc(staffDocRef);
        if (!staffDoc.exists()) {
            return { message: "Staff member not found.", errors: null };
        }
        
        const existingData = staffDoc.data() as StaffMember;

        const updatePayload: Partial<StaffMember> & { password?: string } = { ...dataToUpdate };

        if (password) {
            const saltRounds = 10;
            updatePayload.password = await bcrypt.hash(password, saltRounds);
        } else {
            // Keep the old password if a new one isn't provided
            updatePayload.password = existingData.password;
        }

        await setDoc(staffDocRef, updatePayload, { merge: true });
        
        revalidatePath('/manager/dashboard/manage-staff');
        return { message: `Successfully updated ${dataToUpdate.firstName} ${dataToUpdate.lastName}.`, errors: null };

    } catch (error: any) {
         console.error("Failed to update staff member:", error);
        return { message: error.message || "An unexpected error occurred.", errors: null };
    }
}

export async function deleteStaffMemberAction(staffId: string, loginId: string) {
    try {
        await deleteDoc(doc(db, 'staff', staffId));
        revalidatePath('/manager/dashboard/manage-staff');
        revalidatePath('/admin/dashboard/manage-manager');
        revalidatePath('/admin/dashboard/admin-settings');
        return { success: true, message: 'Staff member deleted successfully.' };
    } catch (error) {
        console.error('Failed to delete staff member:', error);
        return { success: false, message: 'Failed to delete staff member.' };
    }
}

export async function verifyOldPasswordAction(username: string, oldPasswordProvided: string): Promise<{ success: boolean; message: string; username?: string }> {
    try {
        let userDocData: any;
        let finalUsername: string | null = null;

        if (username === 'admin') {
            const adminDoc = await getDoc(doc(db, "administrator", username));
            if (adminDoc.exists()) {
                userDocData = adminDoc.data();
                finalUsername = userDocData.loginId;
            }
        } else {
            const staffQuery = query(collection(db, "staff"), where("loginId", "==", username));
            const staffSnapshot = await getDocs(staffQuery);

            if (!staffSnapshot.empty) {
                userDocData = staffSnapshot.docs[0].data();
                finalUsername = userDocData.loginId;
            }
        }

        if (!userDocData || !finalUsername) {
            return { success: false, message: "User not found." };
        }

        const isOldPasswordValid = await bcrypt.compare(oldPasswordProvided, userDocData.password || "");

        if (!isOldPasswordValid) {
            return { success: false, message: "Incorrect old password." };
        }

        return { success: true, message: "Password verified.", username: finalUsername };
    } catch (error) {
        console.error("Password verification error:", error);
        return { success: false, message: "An unexpected error occurred during verification." };
    }
}

const resetPasswordSchema = z.object({
  username: z.string().min(1, "Username is required"),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .refine((data) => /[A-Z]/.test(data), {
      message: "Password must contain at least one uppercase letter.",
    })
    .refine((data) => /[!@#$%^&*(),.?":{}|<>]/.test(data), {
      message: "Password must contain at least one special character.",
    }),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ['confirmPassword'],
});

export async function resetStaffPasswordAction(prevState: any, formData: FormData) {
    const validatedFields = resetPasswordSchema.safeParse(Object.fromEntries(formData.entries()));
    
    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    const { username, newPassword } = validatedFields.data;

    try {
        let userDocRef;
        
        const staffQuery = query(collection(db, "staff"), where("loginId", "==", username));
        const staffSnapshot = await getDocs(staffQuery);

        if (!staffSnapshot.empty) {
            userDocRef = staffSnapshot.docs[0].ref;
        } else {
            const adminDocRef = doc(db, "administrator", username);
            const adminDoc = await getDoc(adminDocRef);
            if (adminDoc.exists()) {
                userDocRef = adminDoc.ref;
            }
        }
        
        if (!userDocRef) {
            return { message: "No account found with this username.", errors: { username: ["User not found."] } };
        }
        
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
        
        await updateDoc(userDocRef, { password: hashedPassword });

        return { message: "Password has been reset successfully.", errors: null };
    } catch (error) {
        console.error("Password reset error:", error);
        return { message: "An unexpected error occurred during password reset.", errors: null };
    }
}


// Teacher Class Actions
const classSubjectSchema = z.object({
  name: z.string().min(3, "Class name must be at least 3 characters."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  teacherId: z.string().min(1),
  teacherName: z.string().min(1),
});

const updateClassSubjectSchema = classSubjectSchema.extend({
  id: z.string().min(1),
});

export async function getClassSubjects(teacherId: string): Promise<TeacherClass[]> {
    const q = query(collection(db, "classSubjects"), where("teacherId", "==", teacherId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as TeacherClass);
}

export async function addClassSubjectAction(prevState: any, formData: FormData) {
    const validatedFields = classSubjectSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    try {
        const id = `class-${Date.now()}`;
        const newClass: TeacherClass = {
            id,
            name: validatedFields.data.name,
            subject: validatedFields.data.subject,
            teacherId: validatedFields.data.teacherId,
            teacherName: validatedFields.data.teacherName,
            students: [],
            units: [],
        };
        await setDoc(doc(db, "classSubjects", id), newClass);
        revalidatePath('/teachers/dashboard/my-classes');
        return { message: `Class '${newClass.name}' added successfully.`, errors: {} };
    } catch (error) {
        console.error("Error adding class subject:", error);
        return { message: "Failed to add class.", errors: {} };
    }
}

export async function updateClassSubjectAction(prevState: any, formData: FormData) {
    const validatedFields = updateClassSubjectSchema.safeParse(Object.fromEntries(formData.entries()));
    
    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    try {
        const { id, ...dataToUpdate } = validatedFields.data;
        let teacherName: string | undefined = undefined;

        if (dataToUpdate.teacherId && dataToUpdate.teacherId !== 'none') {
            const allStaff = await getStaffDirectory();
            const teacher = allStaff.find(s => s.id === dataToUpdate.teacherId);
            if (teacher) {
                teacherName = `${teacher.firstName} ${teacher.lastName}`;
            }
        }
        
        const finalData = {
            ...dataToUpdate,
            teacherName: teacherName
        }

        await setDoc(doc(db, "classSubjects", id), finalData, { merge: true });
        revalidatePath('/teachers/dashboard/my-classes');
        return { message: `Class '${dataToUpdate.name}' updated successfully.`, errors: {} };
    } catch (error) {
        console.error("Error updating class subject:", error);
        return { message: "Failed to update class.", errors: {} };
    }
}

export async function deleteClassSubjectAction(id: string) {
    try {
        await deleteDoc(doc(db, "classSubjects", id));
        revalidatePath('/teachers/dashboard/my-classes');
    } catch (error) {
        console.error("Error deleting class subject:", error);
    }
}

export async function updateSyllabusAction(classId: string, units: Unit[]) {
    try {
        await setDoc(doc(db, "classSubjects", classId), { units, totalUnits: units.length }, { merge: true });
        revalidatePath('/teachers/dashboard/my-classes');
    } catch (error) {
        console.error("Error updating syllabus:", error);
    }
}


// Budget Request Actions
export async function getBudgetRequests(): Promise<BudgetRequest[]> {
    const querySnapshot = await getDocs(collection(db, 'budgetrequest'));
    if (!querySnapshot.empty) {
        return querySnapshot.docs.map(doc => doc.data() as BudgetRequest);
    }
    return [];
}

const budgetRequestSchema = z.object({
  teacherName: z.string().min(1, 'Teacher name is required'),
  teacherId: z.string().min(1, 'Teacher ID is required'),
  itemName: z.string().min(3, 'Item name must be at least 3 characters'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
  estimatedCost: z.coerce.number().min(1, 'Estimated cost is required'),
  reason: z.string().min(10, 'Reason must be at least 10 characters'),
  dueDate: z.string().min(1, 'Due date is required'),
});

export async function addBudgetRequestAction(prevState: any, formData: FormData) {
  const validatedFields = budgetRequestSchema.safeParse({
    teacherName: formData.get('teacherName'),
    teacherId: formData.get('teacherId'),
    itemName: formData.get('itemName'),
    quantity: formData.get('quantity'),
    estimatedCost: formData.get('estimatedCost'),
    reason: formData.get('reason'),
    dueDate: formData.get('dueDate'),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the form.',
    };
  }

  try {
    const id = `req-${Date.now()}`;
    const newRequest: BudgetRequest = {
      id,
      ...validatedFields.data,
      status: 'Pending',
      date: new Date().toISOString(),
    };

    await setDoc(doc(db, 'budgetrequest', id), newRequest);
    
    revalidatePath('/teachers/dashboard/budget');
    revalidatePath('/principal/dashboard/budget-approvals');
    return { message: 'Budget request submitted successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to add budget request:', error);
    return { message: 'Failed to submit budget request.', errors: {} };
  }
}

export async function updateBudgetRequestStatusAction(requestId: string, status: 'Approved' | 'Rejected', reason?: string) {
    try {
        const requestRef = doc(db, 'budgetrequest', requestId);
        const updateData: { status: 'Approved' | 'Rejected'; rejectionReason?: string } = { status };
        if (status === 'Rejected' && reason) {
            updateData.rejectionReason = reason;
        }
        await updateDoc(requestRef, updateData);
        revalidatePath('/principal/dashboard/budget-approvals');
        return { success: true, message: `Request status updated to ${status}.` };
    } catch (error) {
        console.error("Failed to update budget request status:", error);
        return { success: false, message: 'Failed to update request status.' };
    }
}


// Classroom Actions
export async function getClasses(): Promise<TeacherClass[]> {
    const snapshot = await getDocs(collection(db, "Classroom"));
    if (snapshot.empty) {
        return [];
    }
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TeacherClass));
}


const classSchema = z.object({
  name: z.string().min(3, "Standard name is required."),
  section: z.string().min(1, "Section is required."),
  subjects: z.string().transform(val => JSON.parse(val) as SubjectTeacher[]),
});

const updateClassSchema = classSchema.extend({
    id: z.string().min(1, "ID is required"),
});

export async function addClassAction(prevState: any, formData: FormData) {
    const rawData = {
        name: formData.get('name'),
        section: formData.get('section'),
        subjects: formData.get('subjects'),
    };
    const validatedFields = classSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    try {
        const id = `class-${Date.now()}`;
        const newClass: Omit<TeacherClass, 'id'> = {
            name: validatedFields.data.name,
            section: validatedFields.data.section,
            subjects: validatedFields.data.subjects,
            students: [],
        };
        await setDoc(doc(db, "Classroom", id), newClass);
        revalidatePath('/manager/dashboard/manage-class');
        return { message: `Class ${newClass.name} - ${newClass.section} added successfully.`, errors: {} };
    } catch (error) {
        console.error("Error adding class:", error);
        return { message: "Failed to add class.", errors: {} };
    }
}


export async function updateClassAction(prevState: any, formData: FormData) {
    const rawData = {
        id: formData.get('id'),
        name: formData.get('name'),
        section: formData.get('section'),
        subjects: formData.get('subjects'),
    };
    const validatedFields = updateClassSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    try {
        const { id, ...dataToUpdate } = validatedFields.data;
        await setDoc(doc(db, "Classroom", id), dataToUpdate, { merge: true });
        revalidatePath('/manager/dashboard/manage-class');
        return { message: `Class ${dataToUpdate.name} - ${dataToUpdate.section} updated successfully.`, errors: {} };
    } catch (error) {
        console.error("Error updating class:", error);
        return { message: "Failed to update class.", errors: {} };
    }
}

export async function deleteClassAction(id: string) {
    try {
        await deleteDoc(doc(db, "Classroom", id));
        revalidatePath('/manager/dashboard/manage-class');
    } catch (error) {
        console.error("Error deleting class:", error);
    }
}

// Student Actions
const studentSchema = z.object({
  firstName: z.string().min(1, 'First name is required.'),
  lastName: z.string().min(1, 'Last name is required.'),
  middleName: z.string().optional(),
  fatherGuardianName: z.string().optional(),
  motherName: z.string().optional(),
  fatherOccupation: z.string().optional(),
  motherOccupation: z.string().optional(),
  fatherSalary: z.coerce.number().optional(),
  motherSalary: z.coerce.number().optional(),
  fatherEducationalQualification: z.string().optional(),
  motherEducationalQualification: z.string().optional(),
  dateOfBirth: z.string().optional(),
  contactNumber: z.string().optional(),
  contactName: z.string().optional(),
  address: z.string().optional(),
  alternateContactNumber: z.string().optional(),
  bloodGroup: z.string().optional(),
  caste: z.string().optional(),
  community: z.string().optional(),
  hasSibling: z.enum(['yes', 'no']).optional(),
  siblingName: z.string().optional(),
  siblingClass: z.string().optional(),
  siblingSection: z.string().optional(),
  applyingForClass: z.string().optional(),
  loginId: z.string().optional(),
  password: z.string().optional(),
});


const studentEnrollmentSchema = studentSchema.extend({
  classId: z.string().min(1, 'Class is required.'),
  rollNumber: z.coerce.number().min(1, 'Roll number is required.').optional(),
});

export async function addStudentAction(prevState: any, formData: FormData) {
  const validatedFields = studentEnrollmentSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the form.',
    };
  }

  const { classId, loginId, password, ...studentData } = validatedFields.data;
  const studentId = `stud-${Date.now()}`;
  const studentFullName = [studentData.firstName, studentData.middleName, studentData.lastName].filter(Boolean).join(' ');

  try {
    const classRef = doc(db, 'Classroom', classId);
    const classSnap = await getDoc(classRef);
    if(!classSnap.exists()) {
        return { message: 'Selected class does not exist.', errors: {} };
    }
    const classData = classSnap.data() as TeacherClass;
    
    let rollNumber = studentData.rollNumber;
    if (!rollNumber) {
        rollNumber = (classData.students?.length || 0) + 1;
    }
    
    const studentExists = classData.students.find(s => s.rollNumber === rollNumber);
    if(studentExists) {
         return { message: `Roll number ${rollNumber} is already taken in this class.`, errors: {} };
    }


    if(loginId && password) {
        const studentAuthDocRef = doc(db, 'student_auth', loginId);
        const studentAuthDoc = await getDoc(studentAuthDocRef);
        if (studentAuthDoc.exists()) {
            return { message: "This Login ID is already taken.", errors: { loginId: ["This ID is already in use."] } };
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        await setDoc(studentAuthDocRef, {
            loginId,
            password: hashedPassword,
            studentId: studentId,
        });
    }
    
    const newStudent: Student = {
        id: studentId,
        rollNumber,
        name: studentFullName,
        ...studentData,
        loginId: loginId || undefined,
        className: classData.name,
    };

    await setDoc(doc(db, 'students', studentId), newStudent);

    await updateDoc(classRef, {
      students: arrayUnion(newStudent),
    });

    revalidatePath('/manager/dashboard/manage-students');
    return { message: `Student ${studentFullName} enrolled successfully.`, errors: {} };
  } catch (error) {
    console.error('Failed to enroll student:', error);
    return { message: 'An error occurred while enrolling the student.', errors: {} };
  }
}

export async function addApplicantAction(prevState: any, formData: FormData) {
  const validatedFields = studentSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the form.',
    };
  }

  const applicantData = validatedFields.data;
  const applicantId = `appl-${Date.now()}`;
  const applicantFullName = [applicantData.firstName, applicantData.middleName, applicantData.lastName].filter(Boolean).join(' ');

  try {
    const newApplicant: Applicant = {
      id: applicantId,
      name: applicantFullName,
      ...applicantData,
      status: 'Received',
      paymentStatus: 'Paid',
      applicationDate: new Date().toISOString(),
    };

    await setDoc(doc(db, 'Applicant', applicantId), newApplicant);

    revalidatePath('/admissions/apply');
    return { message: 'Application submitted successfully!', errors: {}, referenceId: applicantId };
  } catch (error) {
    console.error('Failed to submit application:', error);
    return { message: 'An error occurred while submitting the application.', errors: {} };
  }
}

// Applicant Actions
export async function getApplicants(): Promise<Applicant[]> {
    const snapshot = await getDocs(collection(db, "Applicant"));
    if (snapshot.empty) {
        return [];
    }
    return snapshot.docs.map(doc => doc.data() as Applicant).sort((a,b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime());
}

export async function updateApplicantStatusAction(applicantId: string, status: 'ApprovedByPrincipal' | 'Rejected' | 'FeePaid') {
    try {
        const applicantRef = doc(db, 'Applicant', applicantId);
        const updateData = {
            status,
            statusUpdateDate: new Date().toISOString(),
        };
        await updateDoc(applicantRef, updateData);
        
        revalidatePath('/principal/dashboard/manage-applicants');
        revalidatePath('/accountant/dashboard/manage-applicants');
        return { success: true, message: `Applicant status updated to "${status}".` };
    } catch (error) {
        console.error('Failed to update applicant status:', error);
        return { success: false, message: 'Failed to update applicant status.' };
    }
}

export async function moveApplicantToStudentAction(prevState: any, formData: FormData) {
    const validatedFields = z.object({
        applicantId: z.string().min(1),
        classId: z.string().min(1, 'Classroom is required.'),
    }).safeParse({
        applicantId: formData.get('applicantId'),
        classId: formData.get('classId'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Validation failed. Please select a classroom.',
        };
    }

    const { applicantId, classId } = validatedFields.data;

    const applicantRef = doc(db, 'Applicant', applicantId);
    const applicantSnap = await getDoc(applicantRef);

    if (!applicantSnap.exists()) {
        return { message: 'Applicant not found.', errors: null };
    }

    const applicantData = applicantSnap.data() as Applicant;

    try {
        const classRef = doc(db, 'Classroom', classId);
        const classSnap = await getDoc(classRef);
        if (!classSnap.exists()) {
            return { message: 'Selected classroom not found.', errors: null };
        }

        const classData = classSnap.data() as TeacherClass;
        const newRollNumber = (classData.students?.length || 0) + 1;
        const studentId = `stud-${Date.now()}`;

        const newStudent: Student = {
            id: studentId,
            rollNumber: newRollNumber,
            name: applicantData.name,
            firstName: applicantData.firstName,
            lastName: applicantData.lastName,
            middleName: applicantData.middleName,
            fatherGuardianName: applicantData.fatherGuardianName,
            motherName: applicantData.motherName,
            fatherOccupation: applicantData.fatherOccupation,
            motherSalary: applicantData.fatherSalary,
            motherEducationalQualification: applicantData.fatherEducationalQualification,
            dateOfBirth: applicantData.dateOfBirth,
            contactNumber: applicantData.contactNumber,
            contactName: applicantData.contactName,
            address: applicantData.address,
            alternateContactNumber: applicantData.alternateContactNumber,
            bloodGroup: applicantData.bloodGroup,
            caste: applicantData.caste,
            community: applicantData.community,
            hasSibling: applicantData.hasSibling,
            siblingName: applicantData.siblingName,
            siblingClass: applicantData.siblingClass,
            siblingSection: applicantData.siblingSection,
            applyingForClass: applicantData.applyingForClass,
        };

        // Add to Classroom students array
        await updateDoc(classRef, {
            students: arrayUnion(newStudent),
        });
        
        // Update applicant status to Enrolled
        await updateDoc(applicantRef, {
            status: 'Enrolled',
            statusUpdateDate: new Date().toISOString(),
        });
        
        revalidatePath('/manager/dashboard/manage-applicants');
        revalidatePath('/manager/dashboard/manage-students');
        return { message: `Successfully enrolled ${newStudent.name}.`, errors: null };

    } catch (error) {
        console.error("Failed to enroll student:", error);
        return { message: 'An error occurred during enrollment.', errors: null };
    }
}

// Lab Inventory Actions
export async function getLabInventory(): Promise<InventoryItem[]> {
    return seedCollection<InventoryItem>('labInventory', []);
}

const inventoryItemSchema = z.object({
  name: z.string().min(1, 'Item name is required'),
  category: z.string().min(1, 'Category is required'),
  quantity: z.coerce.number().min(0, 'Quantity cannot be negative'),
  location: z.string().min(1, 'Location is required'),
  status: z.string().min(1, 'Status is required'),
  department: z.string().min(1, 'Department is required'),
});

const updateInventoryItemSchema = inventoryItemSchema.extend({
  id: z.string(),
});

export async function addLabInventoryItemAction(prevState: any, formData: FormData) {
  const validatedFields = inventoryItemSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed. Please check the form.",
    };
  }

  try {
    const id = `item-${Date.now()}`;
    const newItem: InventoryItem = { 
        id, 
        ...validatedFields.data,
        addedOn: new Date().toISOString() 
    };
    await setDoc(doc(db, 'labInventory', id), newItem);
    revalidatePath('/lab-assistant/dashboard/inventory');
    return { message: `Item "${newItem.name}" added successfully!`, errors: null };
  } catch (error) {
    return { message: 'Failed to add item to inventory.', errors: null };
  }
}

export async function updateLabInventoryItemAction(prevState: any, formData: FormData) {
  const validatedFields = updateInventoryItemSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed. Please check the form.",
    };
  }

  try {
    const { id, ...dataToUpdate } = validatedFields.data;
    await setDoc(doc(db, 'labInventory', id), dataToUpdate, { merge: true });
    revalidatePath('/lab-assistant/dashboard/inventory');
    return { message: `Item "${dataToUpdate.name}" updated successfully!`, errors: null };
  } catch (error) {
    return { message: 'Failed to update item.', errors: null };
  }
}

export async function deleteLabInventoryItemAction(itemId: string) {
    try {
        await deleteDoc(doc(db, 'labInventory', itemId));
        revalidatePath('/lab-assistant/dashboard/inventory');
        return { success: true, message: 'Item deleted successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to delete item.' };
    }
}

// Lab Experiment Actions
const labExperimentSchema = z.object({
  labName: z.string().min(1),
  studentId: z.string().min(1, "Student is required."),
  studentName: z.string().min(1),
  className: z.string().min(1),
  section: z.string().min(1),
  experimentDone: z.string().min(5, "Experiment details are required."),
  productsUsed: z.array(z.string()).optional(),
  assistedTeacher: z.string().min(1, "Assisted teacher is required."),
  date: z.string().min(1, "Date is required."),
  time: z.string().min(1, "Time is required."),
});

export async function getLabExperiments(): Promise<LabExperiment[]> {
    const snapshot = await getDocs(collection(db, "labexperiment"));
    if (snapshot.empty) {
        return [];
    }
    return snapshot.docs.map(doc => doc.data() as LabExperiment);
}

export async function addLabExperimentAction(prevState: any, formData: FormData) {
    const studentInfo = formData.get('studentId')?.toString().split('|') || [];
    const productsUsed = formData.getAll('productsUsed').map(String);

    const validatedFields = labExperimentSchema.safeParse({
        labName: formData.get('labName'),
        studentId: studentInfo[0],
        studentName: studentInfo[1],
        className: studentInfo[2]?.split(',')[0].trim(),
        section: studentInfo[2]?.split(',')[1]?.replace('Section','').trim(),
        experimentDone: formData.get('experimentDone'),
        productsUsed: productsUsed,
        assistedTeacher: formData.get('assistedTeacher'),
        date: formData.get('date'),
        time: formData.get('time'),
    });
    
    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }
    
    try {
        const id = `exp-${Date.now()}`;
        const { date, time, ...data } = validatedFields.data;
        const dateTime = new Date(`${date}T${time}`).toISOString();

        const newExperiment: LabExperiment = { id, ...data, dateTime };

        await setDoc(doc(db, "labexperiment", id), newExperiment);
        revalidatePath('/lab-assistant/dashboard/student-activity');
        return { message: "Experiment logged successfully!", errors: null };
    } catch (error) {
        console.error("Failed to log experiment:", error);
        return { message: "Failed to log experiment.", errors: null };
    }
}

// Lab Maintenance Actions
const labMaintenanceSchema = z.object({
  labName: z.string().min(1),
  date: z.string().min(1, "Date is required."),
  remarks: z.string().min(5, "Remarks are required."),
});

export async function getLabMaintenance(): Promise<LabMaintenance[]> {
    const snapshot = await getDocs(collection(db, 'labmaintenance'));
    return snapshot.docs.map(doc => doc.data() as LabMaintenance);
}

export async function addLabMaintenanceAction(prevState: any, formData: FormData) {
    const validatedFields = labMaintenanceSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    try {
        const id = `maint-${Date.now()}`;
        const newMaintenance: LabMaintenance = { id, ...validatedFields.data };
        await setDoc(doc(db, 'labmaintenance', id), newMaintenance);
        revalidatePath('/lab-assistant/dashboard/maintenance');
        return { message: "Maintenance record added successfully!", errors: null };
    } catch (error) {
        console.error("Failed to add maintenance record:", error);
        return { message: "Failed to add maintenance record.", errors: null };
    }
}

// Practice Schedule Actions
export async function getPracticeSchedules(): Promise<PracticeSchedule[]> {
    const q = query(collection(db, "schedules"), where("scheduleType", "==", "Sports"));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
        return [];
    }
    return snapshot.docs.map(doc => doc.data() as PracticeSchedule);
}

const practiceScheduleSchema = z.object({
    addedBy: z.string().min(1),
    gameName: z.string().min(1, "Game name is required."),
    remarks: z.string().optional(),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string().min(1, "End date is required."),
    practiceTime: z.string().min(1, "Practice time is required."),
    players: z.string().transform((val, ctx) => {
        try {
            const parsed = JSON.parse(val);
            if (Array.isArray(parsed)) return parsed;
            ctx.addIssue({ code: 'custom', message: 'Invalid player data' });
            return z.NEVER;
        } catch (e) {
            ctx.addIssue({ code: 'custom', message: 'Invalid JSON for players' });
            return z.NEVER;
        }
    }),
});


export async function addPracticeScheduleAction(prevState: any, formData: FormData) {
    const validatedFields = practiceScheduleSchema.safeParse({
        addedBy: formData.get('addedBy'),
        gameName: formData.get('gameName'),
        remarks: formData.get('remarks'),
        startDate: formData.get('dateRange-start'),
        endDate: formData.get('dateRange-end'),
        practiceTime: formData.get('practiceTime'),
        players: formData.get('players'),
    });
    
    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors, message: "Validation failed." };
    }

    try {
        const id = `sched-${Date.now()}`;
        const newSchedule: PracticeSchedule = { 
            id, 
            ...validatedFields.data,
            scheduleType: 'Sports',
            addedBy: validatedFields.data.addedBy,
            addedOn: new Date().toISOString(),
        };
        await setDoc(doc(db, 'schedules', id), newSchedule);
        revalidatePath('/sports-coach/dashboard/practice-schedules');
        return { message: 'Practice schedule added successfully!', errors: null };
    } catch (error) {
        console.error('Failed to add practice schedule:', error);
        return { message: 'Failed to add practice schedule.', errors: null };
    }
}

export async function getStudents(): Promise<Student[]> {
  const snapshot = await getDocs(collection(db, "students"));
  return snapshot.docs.map(doc => doc.data() as Student);
}

export async function updateStudentMedicalAction(classId: string, studentId: string, medicalConditions: string) {
    const studentRef = doc(db, 'students', studentId);
    try {
      await updateDoc(studentRef, { medicalConditions: medicalConditions });
      revalidatePath('/sports-coach/dashboard/fitness-tracking');
      return { success: true, message: 'Medical conditions updated.' };
    } catch (error) {
      console.error('Failed to update medical conditions:', error);
      return { success: false, message: 'An error occurred while updating.' };
    }
  }


// Book Actions
export async function getBooks(): Promise<Book[]> {
    const snapshot = await getDocs(collection(db, 'books'));
    return snapshot.docs.map(doc => doc.data() as Book);
}

// Announcement Actions
const announcementSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  target: z.enum(["Everyone", "Teachers Only", "Parents Only"]),
  expiresAt: z.string().optional(),
});

const updateAnnouncementSchema = announcementSchema.extend({
    id: z.string().min(1, 'ID is required'),
});

export async function getAnnouncements(includeExpired = false): Promise<Announcement[]> {
    const querySnapshot = await getDocs(collection(db, 'announcements'));
    if (querySnapshot.empty) {
        return [];
    }

    const now = new Date();
    const batch = writeBatch(db);
    let announcementsToDelete = false;

    const allAnnouncements = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement));

    const filteredAnnouncements = allAnnouncements.filter(ann => {
        if (!ann.expiresAt) {
            return true; // Never expires
        }
        const isExpired = new Date(ann.expiresAt) < now;
        if (isExpired) {
            const docRef = doc(db, 'announcements', ann.id);
            batch.delete(docRef);
            announcementsToDelete = true;
            return false; // Exclude from results
        }
        return true;
    });

    if (announcementsToDelete) {
        await batch.commit();
        // Revalidate the path so UIs update after deletion
        revalidatePath('/principal/dashboard/announcements');
        revalidatePath('/teachers/login');
        revalidatePath('/student/login');
        revalidatePath('/');
    }

    if (includeExpired) {
        return allAnnouncements.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    return filteredAnnouncements.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function addAnnouncementAction(prevState: any, formData: FormData) {
    const rawData: { [k: string]: any } = {
        title: formData.get('title'),
        message: formData.get('message'),
        target: formData.get('target'),
    };

    if (formData.get('setExpiration')) {
        rawData.expiresAt = formData.get('expiresAt');
    }

    const validatedFields = announcementSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Validation failed. Please check the form.',
        };
    }

    try {
        const id = `annc-${Date.now()}`;
        const newAnnouncement: Announcement = {
            id,
            ...validatedFields.data,
            date: new Date().toISOString(),
        };

        await setDoc(doc(db, 'announcements', id), newAnnouncement);
        revalidatePath('/principal/dashboard/announcements');
        revalidatePath('/teachers/login');
        revalidatePath('/student/login');
        return { message: 'Announcement posted successfully!', errors: null };
    } catch (error) {
        console.error('Failed to post announcement:', error);
        return { message: 'Failed to post announcement.', errors: null };
    }
}

export async function updateAnnouncementAction(prevState: any, formData: FormData) {
    const rawData: { [k: string]: any } = {
        id: formData.get('id'),
        title: formData.get('title'),
        message: formData.get('message'),
        target: formData.get('target'),
    };

    if (formData.get('setExpiration')) {
        rawData.expiresAt = formData.get('expiresAt');
    }

    const validatedFields = updateAnnouncementSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Validation failed. Please check the form.',
        };
    }

    try {
        const { id, ...dataToUpdate } = validatedFields.data;
        const announcementRef = doc(db, 'announcements', id);

        const updatePayload: Partial<Announcement> = dataToUpdate;
        if (!formData.get('setExpiration')) {
            updatePayload.expiresAt = undefined; // Explicitly remove if checkbox is unchecked
        }

        await updateDoc(announcementRef, updatePayload);

        revalidatePath('/principal/dashboard/announcements');
        revalidatePath('/teachers/login');
        revalidatePath('/student/login');
        return { message: 'Announcement updated successfully!', errors: null };
    } catch (error) {
        console.error('Failed to update announcement:', error);
        return { message: 'Failed to update announcement.', errors: null };
    }
}

export async function deleteAnnouncementAction(id: string) {
    try {
        await deleteDoc(doc(db, 'announcements', id));
        revalidatePath('/principal/dashboard/announcements');
        return { success: true, message: 'Announcement deleted successfully.' };
    } catch (error) {
        console.error('Failed to delete announcement:', error);
        return { success: false, message: 'Failed to delete announcement.' };
    }
}

export async function getLeaveApplications(): Promise<LeaveApplication[]> {
    return seedCollection<LeaveApplication>('leaveApplications', []);
}

    

    

    




