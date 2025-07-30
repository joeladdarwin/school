
import type { NavLink, Event, Course, Department, AdmissionStep, KeyDate, FaqItem } from "./types";
import { Mail, Phone, Building, Users, Pencil, FileText, UserCheck } from "lucide-react";

export const navLinks: NavLink[] = [
    { href: "/", label: "Home", labelKey: "home" },
    { href: "/about", label: "About Us", labelKey: "aboutUs" },
    { href: "/academics", label: "Academics", labelKey: "academics" },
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
    },
    // Adding some future events for the calendar
    {
        id: 5,
        title: "Spring Art Show",
        date: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0],
        description: "Admire the creative works of our talented student artists.",
        image: "https://placehold.co/600x400.png",
        imageHint: "art show"
    },
    {
        id: 6,
        title: "Mid-Term Exams",
        date: new Date(new Date().setMonth(new Date().getMonth() + 2)).toISOString().split('T')[0],
        description: "Mid-term examinations for all grades.",
        image: "https://placehold.co/600x400.png",
        imageHint: "exam hall"
    },
    {
        id: 7,
        title: "School Play: 'A Midsummer Night's Dream'",
        date: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0],
        description: "Our drama club presents Shakespeare's classic comedy.",
        image: "https://placehold.co/600x400.png",
        imageHint: "theater stage"
    },
    {
        id: 8,
        title: "Sports Day",
        date: "2024-08-30",
        description: "Join us for a day of athletic competition, teamwork, and fun. Events include track and field, team sports, and activities for all ages. Come and cheer for your house!",
        image: "https://placehold.co/600x400.png",
        imageHint: "sports day"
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
