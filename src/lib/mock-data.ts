import type { AboutUsContent, Course, Event, Achievement, ContactInfo, Resource, ManagerConfig, PrincipalConfig, AccountantConfig, TeacherConfig, LibrarianConfig, StudentConfig, MenuConfig, PageMetadata, StaffMember, TeacherClass, Remark, BudgetRequest, OnDutyRequest, ClassTimetable, MasterTimetable, LabAssistantConfig, OfficeStaffConfig, SportsCoachConfig, ItAdminConfig, SupportStaffConfig, InventoryItem, PracticeSchedule, TimeSlot } from './types';
import { Timestamp } from 'firebase/firestore';

export const teamSports = ['Football', 'Basketball', 'Volleyball', 'Hockey', 'Cricket'];

export const timeSlots: TimeSlot[] = [
    { time: "09:00 - 09:45" },
    { time: "09:45 - 10:30" },
    { time: "10:30 - 10:45", isBreak: true, breakName: "Tea Break" },
    { time: "10:45 - 11:30" },
    { time: "11:30 - 12:15" },
    { time: "12:15 - 12:30" },
    { time: "12:30 - 13:00", isBreak: true, breakName: "Lunch Break" },
    { time: "13:00 - 13:45" },
    { time: "13:45 - 14:30" },
    { time: "14:30 - 14:45", isBreak: true, breakName: "Tea Break" },
    { time: "14:45 - 15:30" },
    { time: "15:30 - 16:15" },
];
