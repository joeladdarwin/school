
import type { NavLink, Event, Course, Department, AdmissionStep, KeyDate, FaqItem } from "./types";
import { Mail, Phone, Building, Users, Pencil, FileText, UserCheck } from "lucide-react";

export const navLinks: NavLink[] = [
    { href: "/", label: "Home", labelKey: "home" },
    { href: "/about", label: "About Us", labelKey: "aboutUs" },
    { href: "/academics", label: "Academics", labelKey: "academics" },
    { href: "/admissions", label: "Admissions", labelKey: "admissions" },
    { href: "/news", label: "News & Events", labelKey: "newsAndEvents" },
    { href: "/contact", label: "Contact", labelKey: "contact" },
    { href: "/admin", label: "Admin Panel", labelKey: "adminPanel" },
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
        id: "math101",
        title: "Introduction to Algebra",
        description: "This course covers fundamental concepts of algebra including linear equations, polynomials, and basic functions. It provides the foundation for higher-level mathematics.",
        faculty: [
            { name: "Dr. Evelyn Reed", title: "Lead Math Instructor", avatar: "https://placehold.co/100x100.png", avatarHint: "female professor" }
        ]
    },
    {
        id: "eng202",
        title: "World Literature",
        description: "Explore a diverse range of literary works from around the globe. This course emphasizes critical reading, analysis, and cross-cultural understanding.",
        faculty: [
            { name: "Prof. Samuel Cruz", title: "Literature Department Head", avatar: "https://placehold.co/100x100.png", avatarHint: "male professor" }
        ]
    },
    {
        id: "sci301",
        title: "Principles of Physics",
        description: "A comprehensive introduction to classical mechanics, thermodynamics, and electromagnetism. Includes weekly laboratory sessions to reinforce theoretical concepts.",
        faculty: [
            { name: "Dr. Olivia Chen", title: "Senior Physics Lecturer", avatar: "https://placehold.co/100x100.png", avatarHint: "female scientist" },
            { name: "Mr. Ben Carter", title: "Lab Coordinator", avatar: "https://placehold.co/100x100.png", avatarHint: "male teacher" }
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
