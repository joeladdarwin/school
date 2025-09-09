
import type { AboutUsContent, Course, Event, Achievement, ContactInfo, Resource, ManagerConfig, PrincipalConfig, AccountantConfig, TeacherConfig, LibrarianConfig, StudentConfig, MenuConfig, PageMetadata, StaffMember, TeacherClass, Remark, BudgetRequest, OnDutyRequest, ClassTimetable, MasterTimetable, LabAssistantConfig, OfficeStaffConfig, SportsCoachConfig, ItAdminConfig, SupportStaffConfig, InventoryItem, PracticeSchedule, TimeSlot, SectionTimetable, SalaryChangeRequest } from './types';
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


const allSubjects = ["English", "Tamil", "Maths", "Physics", "Chemistry", "Social", "Computer Sci"];
const staff = ["Ramesh", "Suresh", "Priya", "Anita", "Sunil", "Deepa", "Vijay", "Kavita"];

export function getMasterTimetable(): MasterTimetable {
    const master: MasterTimetable = {};

    const classes = ["VI", "VII", "VIII", "IX", "X", "XI", "XII"];
    const sections = ["A", "B", "C", "D"];

    classes.forEach(className => {
        master[`Class ${className}`] = {};
        sections.forEach(section => {
            const timetable: SectionTimetable = {
                mon: {}, tue: {}, wed: {}, thu: {}, fri: {}
            };
            
            const days: (keyof SectionTimetable)[] = ['mon', 'tue', 'wed', 'thu', 'fri'];
            days.forEach(day => {
                timeSlots.forEach(slot => {
                    if (slot.isBreak) {
                        timetable[day][slot.time] = { subject: slot.breakName, isBreak: true };
                    } else {
                        timetable[day][slot.time] = {
                            subject: allSubjects[Math.floor(Math.random() * allSubjects.length)],
                            teacher: staff[Math.floor(Math.random() * staff.length)]
                        };
                    }
                });
            });

            master[`Class ${className}`][section] = timetable;
        });
    });
    return master;
}

export const mockResourceBookings: ResourceBooking[] = [
    { id: '1', resource: 'Auditorium', teacherName: 'Anjali Sharma', date: '2024-08-15', time: '10:00 - 12:00', purpose: 'Annual Day Practice', status: 'Approved' },
    { id: '2', resource: 'Computer Lab 1', teacherName: 'Vijay Kumar', date: '2024-08-16', time: '14:00 - 16:00', purpose: 'Programming Club', status: 'Pending' },
    { id: '3', resource: 'Sports Ground', teacherName: 'Ravi Singh', date: '2024-08-17', time: '16:00 - 18:00', purpose: 'Football Team Practice', status: 'Approved' },
];

export const mockSalaryChangeRequests: SalaryChangeRequest[] = [
    {
        id: 'scr-1',
        teacherId: 'teacher-101',
        teacherName: 'Anjali Sharma',
        currentSalary: 60000,
        requestedSalary: 65000,
        reason: 'Annual performance-based increment.',
        status: 'Pending',
        requestedDate: '2024-07-28T10:00:00Z',
    },
    {
        id: 'scr-2',
        teacherId: 'teacher-102',
        teacherName: 'Vijay Kumar',
        currentSalary: 75000,
        requestedSalary: 82000,
        reason: 'Promotion to Senior Teacher and additional responsibilities.',
        status: 'Approved',
        requestedDate: '2024-07-20T11:30:00Z',
        approvedDate: '2024-07-22T15:00:00Z',
    },
];
