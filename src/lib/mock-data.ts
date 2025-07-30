
import type { NavLink, Event, Course, Department, AdmissionStep, KeyDate, FaqItem } from "./types";
import { Mail, Phone, Building, Users, Pencil, FileText, UserCheck } from "lucide-react";

export const navLinks: NavLink[] = [
    { href: "/", label: "Home", labelKey: "home" },
    { href: "/about", label: "About Us", labelKey: "aboutUs" },
    { href: "/academics", label: "Academics", labelKey: "academics" },
    { href: "/admissions", label: "Admissions", labelKey: "admissions" },
    { href: "/news", label: "News & Events", labelKey: "newsAndEvents" },
    { href: "/contact", label: "Contact", labelKey: "contact" },
];

export const events: Event[] = [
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
        title: "Fall Sports Pep Rally",
        date: "2024-09-05",
        description: "Get ready to cheer! Come support our athletes and kick off the fall sports season with high energy, fun games, and school spirit.",
        image: "https://placehold.co/600x400.png",
        imageHint: "sports rally"
    },
    {
        id: 3,
        title: "Parent-Teacher Conferences",
        date: "2024-11-01",
        description: "An important opportunity for parents and teachers to connect and discuss student progress. Please schedule your appointment in advance.",
        image: "https://placehold.co/600x400.png",
        imageHint: "meeting conference"
    },
    {
        id: 4,
        title: "Winter Music Concert",
        date: "2024-12-12",
        description: "Experience an evening of beautiful music performed by our talented student bands and choirs. A perfect way to get into the holiday spirit.",
        image: "https://placehold.co/600x400.png",
        imageHint: "music concert"
    }
];

export const courses: Course[] = [
    {
        id: "dept-english",
        title: "Department of English",
        description: "Fostering a love for language and literature through comprehensive study and critical analysis.",
        faculty: [
            { name: "Mr. Ramesh Kumar", title: "Std 12, A Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" },
            { name: "Mrs. Priya Sharma", title: "Std 11, B Section", avatar: "https://placehold.co/100x100.png", avatarHint: "female teacher" },
            { name: "Mr. Anand Verma", title: "Std 10, C Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male professor" },
            { name: "Ms. Sunita Rao", title: "Std 9, A Section", avatar: "https://placehold.co/100x100.png", avatarHint: "female instructor" },
            { name: "Mr. Vijay Singh", title: "Std 8, B Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" }
        ]
    },
    {
        id: "dept-tamil",
        title: "Department of Tamil",
        description: "Dedicated to the study of Tamil language, its rich literary history, and cultural significance.",
        faculty: [
            { name: "திரு. முருகன்", title: "Std 12, B Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male instructor" },
            { name: "திருமதி. கவிதா", title: "Std 11, A Section", avatar: "https://placehold.co/100x100.png", avatarHint: "female teacher" },
            { name: "திரு. குமரன்", title: "Std 10, A Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male professor" },
            { name: "திருமதி. லட்சுமி", title: "Std 9, B Section", avatar: "https://placehold.co/100x100.png", avatarHint: "female instructor" },
            { name: "திரு. ராஜன்", title: "Std 8, A Section", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" }
        ]
    },
    {
        id: "dept-physics",
        title: "Department of Physics",
        description: "Exploring the fundamental principles of the universe, from classical mechanics to quantum physics.",
        faculty: [
            { name: "Dr. Olivia Chen", title: "Std 12, Physics", avatar: "https://placehold.co/100x100.png", avatarHint: "female scientist" },
            { name: "Mr. Ben Carter", title: "Std 11, Physics", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" },
            { name: "Dr. Samuel Lee", title: "Std 10, Physics", avatar: "https://placehold.co/100x100.png", avatarHint: "male scientist" },
            { name: "Mrs. Hannah Kim", title: "Std 9, Physics", avatar: "https://placehold.co/100x100.png", avatarHint: "female teacher" },
            { name: "Mr. David Green", title: "Std 8, Physics", avatar: "https://placehold.co/100x100.png", avatarHint: "male instructor" }
        ]
    },
     {
        id: "dept-chemistry",
        title: "Department of Chemistry",
        description: "Investigating the properties of matter and the changes it undergoes, with a strong focus on laboratory work.",
        faculty: [
            { name: "Dr. Evelyn Reed", title: "Std 12, Chemistry", avatar: "https://placehold.co/100x100.png", avatarHint: "female professor" },
            { name: "Mr. Frank Miller", title: "Std 11, Chemistry", avatar: "https://placehold.co/100x100.png", avatarHint: "male scientist" },
            { name: "Ms. Grace Hall", title: "Std 10, Chemistry", avatar: "https://placehold.co/100x100.png", avatarHint: "female scientist" },
            { name: "Mr. Henry Davis", title: "Std 9, Chemistry", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" },
            { name: "Mrs. Irene Baker", title: "Std 8, Chemistry", avatar: "https://placehold.co/100x100.png", avatarHint: "female professor" }
        ]
    },
    {
        id: "dept-botany",
        title: "Department of Botany",
        description: "The scientific study of plants, including their physiology, structure, genetics, and ecology.",
        faculty: [
            { name: "Dr. Jack Wilson", title: "Std 12, Botany", avatar: "https://placehold.co/100x100.png", avatarHint: "male scientist" },
            { name: "Ms. Karen Moore", title: "Std 11, Botany", avatar: "https://placehold.co/100x100.png", avatarHint: "female scientist" },
            { name: "Mr. Leo Taylor", title: "Std 10, Botany", avatar: "https://placehold.co/100x100.png", avatarHint: "male professor" },
            { name: "Dr. Mary Anderson", title: "Std 9, Botany", avatar: "https://placehold.co/100x100.png", avatarHint: "female professor" },
            { name: "Mr. Nathan Thomas", title: "Std 8, Botany", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" }
        ]
    },
    {
        id: "dept-zoology",
        title: "Department of Zoology",
        description: "The branch of biology that studies the animal kingdom, including the structure and classification of animals.",
        faculty: [
            { name: "Dr. Oscar White", title: "Std 12, Zoology", avatar: "https://placehold.co/100x100.png", avatarHint: "male professor" },
            { name: "Ms. Paula Harris", title: "Std 11, Zoology", avatar: "https://placehold.co/100x100.png", avatarHint: "female scientist" },
            { name: "Mr. Quincy Clark", title: "Std 10, Zoology", avatar: "https://placehold.co/100x100.png", avatarHint: "male scientist" },
            { name: "Dr. Rachel Lewis", title: "Std 9, Zoology", avatar: "https://placehold.co/100x100.png", avatarHint: "female professor" },
            { name: "Mr. Steve Walker", title: "Std 8, Zoology", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" }
        ]
    },
    {
        id: "dept-pe",
        title: "Department of Physical Education",
        description: "Promoting physical fitness, teamwork, and sportsmanship through a variety of athletic activities.",
        faculty: [
            { name: "Mr. Tom King", title: "Physical Director", avatar: "https://placehold.co/100x100.png", avatarHint: "male coach" },
            { name: "Ms. Ursula Scott", title: "Assistant P.D.", avatar: "https://placehold.co/100x100.png", avatarHint: "female coach" },
            { name: "Mr. Victor Adams", title: "Coach - Basketball", avatar: "https://placehold.co/100x100.png", avatarHint: "male trainer" },
            { name: "Ms. Wendy Baker", title: "Coach - Soccer", avatar: "https://placehold.co/100x100.png", avatarHint: "female trainer" },
            { name: "Mr. Xavier Hill", title: "Fitness Instructor", avatar: "https://placehold.co/100x100.png", avatarHint: "male instructor" }
        ]
    }
];

export const departments: Department[] = [
    {
        name: "Main Office",
        email: "office@campusconnect.edu",
        phone: "(123) 456-7890",
        icon: Building
    },
    {
        name: "Admissions",
        email: "admissions@campusconnect.edu",
        phone: "(123) 456-7891",
        icon: Users
    },
    {
        name: "Faculty Inquiries",
        email: "faculty@campusconnect.edu",
        phone: "(123) 456-7892",
        icon: Mail
    },
    {
        name: "Support",
        email: "support@campusconnect.edu",
        phone: "(123) 456-7893",
        icon: Phone
    },
]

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

export const admissionFaqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is the student-teacher ratio?",
    answer: "Our average student-teacher ratio is 15:1, ensuring personalized attention for every student."
  },
  {
    id: "faq-2",
    question: "Do you offer financial aid?",
    answer: "Yes, we offer need-based financial aid. Please visit our financial aid page for more information and to apply."
  },
  {
    id: "faq-3",
    question: "What extracurricular activities are available?",
    answer: "We offer a wide range of extracurriculars, including sports teams, arts clubs, music programs, and academic competitions. A full list is available in our student handbook."
  },
  {
    id: "faq-4",
    question: "Is there a school bus service?",
    answer: "Yes, we provide transportation services covering most parts of the city. Details on routes and fees can be found in the admissions packet."
  }
];
