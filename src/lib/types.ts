
import type { LucideIcon } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
  labelKey: string;
  subLinks?: {
    href: string;
    label: string;
    labelKey: string;
  }[];
};

export type Event = {
  id: number;
  title: string;
  date: string;
  description: string;
  image: string;
  imageHint: string;
  otherImages?: string[];
  eventType?: 'Sports' | 'Academic' | 'General';
  sportsList?: string[];
  addedBy?: string;
  addedOn?: string;
  // Translated fields
  title_hi?: string;
  description_hi?: string;
  title_ta?: string;
  description_ta?: string;
  title_ml?: string;
  description_ml?: string;
  title_mr?: string;
  description_mr?: string;
  title_te?: string;
  description_te?: string;
  title_kn?: string;
  description_kn?: string;
  title_bn?: string;
  description_bn?: string;
  title_gu?: string;
  description_gu?: string;
  title_pa?: string;
  description_pa?: string;
};

export type Faculty = {
  id?: string;
  name: string;
  title: string;
  avatar: string;
  avatarHint: string;
  // Translated fields
  name_hi?: string;
  title_hi?: string;
  name_ta?: string;
  title_ta?: string;
  name_ml?: string;
  title_ml?: string;
  name_mr?: string;
  title_mr?: string;
  name_te?: string;
  title_te?: string;
  name_kn?: string;
  title_kn?: string;
  name_bn?: string;
  title_bn?: string;
  name_gu?: string;
  title_gu?: string;
  name_pa?: string;
  title_pa?: string;
};

export type Course = {
  id: string;
  title:string;
  description: string;
  faculty: Faculty[];
  // Translated fields
  title_hi?: string;
  description_hi?: string;
  title_ta?: string;
  description_ta?: string;
  title_ml?: string;
  description_ml?: string;
  title_mr?: string;
  description_mr?: string;
  title_te?: string;
  description_te?: string;
  title_kn?: string;
  description_kn?: string;
  title_bn?: string;
  description_bn?: string;
  title_gu?: string;
  description_gu?: string;
  title_pa?: string;
  description_pa?: string;
};

export type Department = {
    name: string;
    email: string;
    phone: string;
    address: string;
    icon: LucideIcon;
}

export type ContactInfo = {
    name: string;
    email: string;
    phone: string;
    address: string;
    // Translated fields
    name_hi?: string;
    address_hi?: string;
    name_ta?: string;
    address_ta?: string;
    name_ml?: string;
    address_ml?: string;
    name_mr?: string;
    address_mr?: string;
    name_te?: string;
    address_te?: string;
    name_kn?: string;
    address_kn?: string;
    name_bn?: string;
    address_bn?: string;
    name_gu?: string;
    address_gu?: string;
    name_pa?: string;
    address_pa?: string;
};

export type AdmissionStep = {
  step: number;
  title: string;
  description: string;
  icon: 'Pencil' | 'FileText' | 'Users' | 'UserCheck';
  title_hi?: string;
  description_hi?: string;
  title_ta?: string;
  description_ta?: string;
  title_ml?: string;
  description_ml?: string;
  title_mr?: string;
  description_mr?: string;
  title_te?: string;
  description_te?: string;
  title_kn?: string;
  description_kn?: string;
  title_bn?: string;
  description_bn?: string;
  title_gu?: string;
  description_gu?: string;
  title_pa?: string;
  description_pa?: string;
};

export type KeyDate = {
  date: string;
  event: string;
  event_hi?: string;
  event_ta?: string;
  event_ml?: string;
  event_mr?: string;
  event_te?: string;
  event_kn?: string;
  event_bn?: string;
  event_gu?: string;
  event_pa?: string;
};

export type AdmissionsContent = {
    description: string;
    processTitle: string;
    keyDatesTitle: string;
    readyToApplyTitle: string;
    readyToApplyDescription: string;
    admissionSteps: AdmissionStep[];
    keyDates: KeyDate[];
    description_hi?: string;
    processTitle_hi?: string;
    keyDatesTitle_hi?: string;
    readyToApplyTitle_hi?: string;
    readyToApplyDescription_hi?: string;
    description_ta?: string;
    processTitle_ta?: string;
    keyDatesTitle_ta?: string;
    readyToApplyTitle_ta?: string;
    readyToApplyDescription_ta?: string;
    description_ml?: string;
    processTitle_ml?: string;
    keyDatesTitle_ml?: string;
    readyToApplyTitle_ml?: string;
    readyToApplyDescription_ml?: string;
    description_mr?: string;
    processTitle_mr?: string;
    keyDatesTitle_mr?: string;
    readyToApplyTitle_mr?: string;
    readyToApplyDescription_mr?: string;
    description_te?: string;
    processTitle_te?: string;
    keyDatesTitle_te?: string;
    readyToApplyTitle_te?: string;
    readyToApplyDescription_te?: string;
    description_kn?: string;
    processTitle_kn?: string;
    keyDatesTitle_kn?: string;
    readyToApplyTitle_kn?: string;
    readyToApplyDescription_kn?: string;
    description_bn?: string;
    processTitle_bn?: string;
    keyDatesTitle_bn?: string;
    readyToApplyTitle_bn?: string;
    readyToApplyDescription_bn?: string;
    description_gu?: string;
    processTitle_gu?: string;
    keyDatesTitle_gu?: string;
    readyToApplyTitle_gu?: string;
    readyToApplyDescription_gu?: string;
    description_pa?: string;
    processTitle_pa?: string;
    keyDatesTitle_pa?: string;
    readyToApplyTitle_pa?: string;
    readyToApplyDescription_pa?: string;
}

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  question_hi?: string;
  answer_hi?: string;
  question_ta?: string;
  answer_ta?: string;
  question_ml?: string;
  answer_ml?: string;
  question_mr?: string;
  answer_mr?: string;
  question_te?: string;
  answer_te?: string;
  question_kn?: string;
  answer_kn?: string;
  question_bn?: string;
  answer_bn?: string;
  question_gu?: string;
  answer_gu?: string;
  question_pa?: string;
  answer_pa?: string;
};

export type AboutUsContent = {
    mission: string;
    vision: string;
    values: string;
    history: string;
    historyImage: string;
    // Translated fields
    mission_hi?: string;
    vision_hi?: string;
    values_hi?: string;
    history_hi?: string;
    mission_ta?: string;
    vision_ta?: string;
    values_ta?: string;
    history_ta?: string;
    mission_ml?: string;
    vision_ml?: string;
    values_ml?: string;
    history_ml?: string;
    mission_mr?: string;
    vision_mr?: string;
    values_mr?: string;
    history_mr?: string;
    mission_te?: string;
    vision_te?: string;
    values_te?: string;
    history_te?: string;
    mission_kn?: string;
    vision_kn?: string;
    values_kn?: string;
    history_kn?: string;
    mission_bn?: string;
    vision_bn?: string;
    values_bn?: string;
    history_bn?: string;
    mission_gu?: string;
    vision_gu?: string;
    values_gu?: string;
    history_gu?: string;
    mission_pa?: string;
    vision_pa?: string;
    values_pa?: string;
    history_pa?: string;
};

export type AchievementCategory = "Sports" | "Cultural" | "Educational";

export type Achievement = {
    id: string;
    category: AchievementCategory;
    title: string;
    studentName: string;
    date: string;
    description: string;
    image: string;
    // Translated fields
    title_hi?: string;
    description_hi?: string;
    title_ta?: string;
    description_ta?: string;
    title_ml?: string;
    description_ml?: string;
    title_mr?: string;
    description_mr?: string;
    title_te?: string;
    description_te?: string;
    title_kn?: string;
    description_kn?: string;
    title_bn?: string;
    description_bn?: string;
    title_gu?: string;
    description_gu?: string;
    title_pa?: string;
    description_pa?: string;
};

export type Resource = {
  id: string;
  name: string;
}

// Teacher Dashboard Types
export type Student = {
  id: string;
  name: string;
  rollNumber: number;
  loginId?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  fatherGuardianName?: string;
  motherName?: string;
  fatherOccupation?: string;
  motherOccupation?: string;
  fatherSalary?: number;
  motherSalary?: number;
  fatherEducationalQualification?: string;
  motherEducationalQualification?: string;
  dateOfBirth?: string;
  contactNumber?: string;
  contactName?: string;
  address?: string;
  alternateContactNumber?: string;
  bloodGroup?: string;
  caste?: string;
  community?: string;
  hasSibling?: 'yes' | 'no';
  siblingName?: string;
  siblingClass?: string;
  siblingSection?: string;
  applyingForClass?: string;
  className?: string; // Used in student list
  gender?: 'Male' | 'Female' | 'Other';
  medicalConditions?: string;
};

export type Applicant = Omit<Student, 'id' | 'name' | 'rollNumber'> & {
  id: string;
  name: string;
  status: 'Received' | 'ApprovedByPrincipal' | 'FeePaid' | 'Rejected' | 'Enrolled';
  applicationDate: string;
  paymentStatus: 'Paid' | 'Pending';
  statusUpdateDate?: string;
};


export type Unit = {
  name: string;
  plannedStartDate: string;
  plannedEndDate: string;
};

export type SubjectTeacher = {
  subjectName: string;
  teacherId: string;
  teacherName: string;
};

export type TeacherClass = {
  id: string;
  name: string; // e.g., "Std 10"
  section?: string; // e.g. "A Section"
  subject?: string;
  students: Student[];
  totalUnits?: number;
  units?: Unit[];
  subjects?: SubjectTeacher[];
};

export type Remark = {
    teacherId: string;
    class: string;
    subject: string;
    unitsCovered: string;
    homework: string;
    date: string;
}

export type Class = {
    id: string;
    name: string; // e.g. "Class VI"
    sections: {
        id: string;
        name: string; // e.g. "A"
        classTeacher: StaffMember | null;
    }[];
}

export type Grade = {
  studentId: string;
  marks: number | null;
};

export type ExamResult = {
  examName: string;
  grades: Grade[];
};

export type ClassGrades = {
  classId: string;
  subject: string;
  results: ExamResult[];
};

export type TimetableSession = {
    subject?: string;
    class?: string;
};

export type Timetable = {
    time: string;
    mon: TimetableSession;
    tue: TimetableSession;
    wed: TimetableSession;
    thu: TimetableSession;
    fri: TimetableSession;
    isBreak?: boolean;
};


// Principal Dashboard Types
export type LeaveApplication = {
    id: string;
    teacherName: string;
    teacherId: string;
    startDate: string;
    endDate: string;
    duration: 'first-half' | 'second-half' | 'full-day';
    status: 'Pending' | 'Approved' | 'Rejected';
};

export type StaffMember = {
    id: string;
    loginId: string;
    email: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    dateOfBirth: string;
    gender: 'Male' | 'Female' | 'Other';
    maritalStatus: 'Single' | 'Married' | 'Other';
    role: string;
    educationalQualification: string;
    contactNumber: string;
    alternateContactNumber?: string;
    department: string;
    experienceInYears: number;
    emergencyContactName: string;
    emergencyContactNumber: string;
    avatar: string;
    password?: string;
};

export type BulkStaffUploadData = Omit<StaffMember, 'id' | 'loginId' | 'avatar'>;


export type ResourceBooking = {
  id: string;
  resource: string;
  teacherName: string;
  date: string;
  time: string;
  purpose: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export type BudgetRequest = {
  id: string;
  teacherId: string;
  teacherName: string;
  itemName: string;
  quantity: number;
  estimatedCost: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  rejectionReason?: string;
  date: string;
  dueDate: string;
};

export type OnDutyRequest = {
  id: string;
  teacherId: string;
  teacherName: string;
  date: string;
  reason: string;
  students: Student[];
  status: 'Pending' | 'Approved' | 'Rejected';
};

export type SalaryChangeRequest = {
    id: string;
    teacherId: string;
    teacherName: string;
    currentSalary: number;
    requestedSalary: number;
    reason: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    requestedDate: string;
    approvedDate?: string;
};

export type Announcement = {
    id: string;
    title: string;
    message: string;
    target: 'Everyone' | 'Teachers Only' | 'Parents Only';
    date: string;
    expiresAt?: string;
    title_hi?: string;
    message_hi?: string;
    title_ta?: string;
    message_ta?: string;
    title_ml?: string;
    message_ml?: string;
    title_mr?: string;
    message_mr?: string;
    title_te?: string;
    message_te?: string;
    title_kn?: string;
    message_kn?: string;
    title_bn?: string;
    message_bn?: string;
    title_gu?: string;
    message_gu?: string;
    title_pa?: string;
    message_pa?: string;
};


// Master Timetable Types
export type ClassSession = {
  subject?: string;
  teacher?: string;
  isBreak?: boolean;
};

export type DaySchedule = {
  [time: string]: ClassSession;
};

export type SectionTimetable = {
  mon: DaySchedule;
  tue: DaySchedule;
  wed: DaySchedule;
  thu: DaySchedule;
  fri: DaySchedule;
};

export type ClassTimetable = {
  [section: string]: SectionTimetable;
};

export type MasterTimetable = {
  [className: string]: ClassTimetable;
};

export type TimeSlot = {
    time: string;
    isBreak?: boolean;
    breakName?: string;
    [day: string]: any; 
};

// Admin Configuration Types
export type Feature = {
    enabled: boolean;
    label: string;
    description: string;
};

export type ManagerConfig = {
    enabled: boolean;
    features: {
        manageStaff: Feature;
        manageDepartment: Feature;
        manageClass: Feature;
        manageStudents: Feature;
        manageTimetable: Feature;
        configureTimetable: Feature;
        manageApplicants: Feature;
    }
}

export type PrincipalConfig = {
    enabled: boolean;
    features: {
        announcements: Feature;
        leaveApprovals: Feature;
        onDutyApprovals: Feature;
        staffDirectory: Feature;
        studentAttendance: Feature;
        teacherAttendance: Feature;
        performance: Feature;
        masterTimetable: Feature;
        eventsCalendar: Feature;
        financials: Feature;
        budgetApprovals: Feature;
        salaryApprovals: Feature;
        resources: Feature;
        manageApplicants: Feature;
        inventory: Feature;
    }
}

export type AccountantConfig = {
    enabled: boolean;
    features: {
        collectFees: Feature;
        teacherSalaries: Feature;
        schoolExpenses: Feature;
        financialReports: Feature;
        feeDefaulters: Feature;
        manageApplicants: Feature;
    }
}

export type TeacherConfig = {
    enabled: boolean;
    features: {
        myClasses: Feature;
        progressReports: Feature;
        attendance: Feature;
        gradebook: Feature;
        performance: Feature;
        announcements: Feature;
        budgetRequest: Feature;
        resources: Feature;
        onDutyRequest: Feature;
        personal: Feature;
        manageStaff?: Feature;
    }
}

export type LibrarianConfig = {
    enabled: boolean;
    features: {
        manageBooks: Feature;
        manageMembers: Feature;
        trackMembers: Feature;
    }
}

export type StudentConfig = {
    enabled: boolean;
    features: {
        personal: Feature;
        todaysHomework: Feature;
        applyLeave: Feature;
    }
}

export type LabAssistantConfig = {
    enabled: boolean;
    features: {
        inventory: Feature;
        booking: Feature;
        safety: Feature;
        studentActivity: Feature;
        maintenance: Feature;
        documentation: Feature;
    }
}

export type OfficeStaffConfig = {
    enabled: boolean;
    features: {
        studentRecords: Feature;
        feeCollection: Feature;
        documentGeneration: Feature;
        staffAttendance: Feature;
        communication: Feature;
        eventScheduling: Feature;
    }
}

export type SportsCoachConfig = {
    enabled: boolean;
    features: {
        fitnessTracking: Feature;
        teamManagement: Feature;
        practiceSchedules: Feature;
        equipmentInventory: Feature;
        eventPlanning: Feature;
        injuryReports: Feature;
    }
}

export type ItAdminConfig = {
    enabled: boolean;
    features: {
        deviceInventory: Feature;
        networkStatus: Feature;
        userManagement: Feature;
        ticketingSystem: Feature;
        backupLogs: Feature;
        security: Feature;
    }
}

export type SupportStaffConfig = {
    enabled: boolean;
    features: {
        taskAssignments: Feature;
        maintenanceTracking: Feature;
        cleaningLogs: Feature;
        transportCoordination: Feature;
        shiftManagement: Feature;
        emergencyProtocols: Feature;
    }
}


export type MenuItemConfig = {
    enabled: boolean;
    label: string;
    description: string;
};

export type MenuConfig = {
    home: MenuItemConfig;
    aboutUs: MenuItemConfig;
    academics: MenuItemConfig;
    achievements: MenuItemConfig;
    admissions: MenuItemConfig;
    newsAndEvents: MenuItemConfig;
    contact: MenuItemConfig;
    faq: MenuItemConfig;
};

export type CmsConfig = {
    enabled: boolean;
};

export type LanguageConfig = {
  enabled: boolean;
  secondLanguage: string | null;
};

// SEO Types
export type PageMetadata = {
    title: string;
    description: string;
};

// Librarian Types
export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  quantity: number;
  available: number;
};

export type BookIssuance = {
  id: string;
  bookId: string;
  memberId: string; // Can be Student ID or Staff ID
  issuedDate: string;
  dueDate: string;
  returnedDate?: string;
};

// Lab Assistant Types
export type InventoryItem = {
    id: string;
    name: string;
    category: string;
    quantity: number;
    location: string;
    status: string;
    department: string;
    addedOn: string;
};

export type LabExperiment = {
    id: string;
    labName: string;
    studentId: string;
    studentName: string;
    className: string;
    section: string;
    experimentDone: string;
    productsUsed: string[];
    assistedTeacher: string;
    dateTime: string;
};

export type LabMaintenance = {
    id: string;
    date: string;
    remarks: string;
    labName: string;
};

// Sports Coach Types
export type PracticeSchedule = {
    id: string;
    coachId: string;
    gameName: string;
    remarks?: string;
    startDate: string;
    endDate: string;
    practiceTime: string;
    players: {
        studentId: string;
        studentName: string;
        className: string;
        section: string;
    }[];
    scheduleType: 'Sports';
    addedBy: string;
    addedOn: string;
};
