
import type { NavLink, Department, AdmissionStep, KeyDate, FaqItem } from "./types";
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
