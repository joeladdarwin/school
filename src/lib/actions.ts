
'use server';

import {z} from 'zod';
import {revalidatePath} from 'next/cache';
import { promises as fs } from 'fs';
import path from 'path';
import type { AboutUsContent, Course, Faculty, Event, Achievement } from './types';

const welcomeMessageSchema = z.object({
  welcomeMessage: z.string().min(10, 'Message must be at least 10 characters'),
});

const welcomeMessageFilePath = path.join(process.cwd(), 'src/lib/data/welcome-message.txt');

export async function getWelcomeMessage() {
  try {
    return await fs.readFile(welcomeMessageFilePath, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return "Welcome to St. Lassalle Thoothukudi! We're dedicated to fostering a vibrant learning community where students can achieve their full potential through academic excellence, a vibrant community, and innovative programs.";
    }
    throw error;
  }
}

export async function updateWelcomeMessageAction(prevState: any, formData: FormData) {
   const validatedFields = welcomeMessageSchema.safeParse({
    welcomeMessage: formData.get('welcomeMessage'),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    const dataDir = path.dirname(welcomeMessageFilePath);
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(welcomeMessageFilePath, validatedFields.data.welcomeMessage);
    revalidatePath('/');
    return { message: 'Welcome message updated successfully!' };
  } catch (error) {
    console.error('Failed to save welcome message:', error);
    return { message: 'Failed to update welcome message.', errors: {} };
  }
}

const bannerUploadSchema = z.object({
  bannerImage: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.'),
});

const UPLOAD_DIR = path.join(process.cwd(), 'public/uploads');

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

  const { bannerImage } = validatedFields.data;

  try {
    // Ensure upload directory exists
    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    // Save the file
    const buffer = Buffer.from(await bannerImage.arrayBuffer());
    const filename = `${Date.now()}-${bannerImage.name}`;
    await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);

    revalidatePath('/');
    return { message: 'Banner image uploaded successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to upload banner image:', error);
    return { message: 'Failed to upload image.', errors: {} };
  }
}

export async function getBannerImages() {
  try {
    const filenames = await fs.readdir(UPLOAD_DIR);
    return filenames.map(name => `/uploads/${name}`);
  } catch (error) {
     if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return []; // No uploads directory yet
    }
    throw error;
  }
}


// About Us Page Actions
const aboutUsContentFilePath = path.join(process.cwd(), 'src/lib/data/about-us-content.json');

const defaultAboutUsContent: AboutUsContent = {
    mission: "To provide a high-quality, comprehensive, and meaningful education for all students. We are committed to fostering a supportive and dynamic learning environment.",
    vision: "To empower students to acquire, demonstrate, articulate, and value knowledge and skills that will support them as life-long learners.",
    values: "We value integrity, respect, collaboration, and excellence. These principles guide our actions and decisions every day.",
    history: "Founded in 1985, St. Lassalle started as a small community school with a passion for innovative education. Our founders envisioned a place where technology and tradition could blend to create a unique learning experience.\\n\\nOver the decades, we have grown into a leading institution, known for our academic achievements, strong community involvement, and commitment to student success. We continually adapt to the changing educational landscape while holding firm to our founding principles.",
    historyImage: "https://placehold.co/600x400.png"
};

export async function getAboutUsContent(): Promise<AboutUsContent> {
  try {
    const fileContent = await fs.readFile(aboutUsContentFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return defaultAboutUsContent;
    }
    throw error;
  }
}

const aboutUsSchema = z.object({
  mission: z.string().min(10, 'Mission statement is required.'),
  vision: z.string().min(10, 'Vision statement is required.'),
  values: z.string().min(10, 'Values statement is required.'),
  history: z.string().min(20, 'History is required.'),
});

const aboutUsImageSchema = z.object({
    historyImage: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.'),
});


export async function updateAboutUsContentAction(prevState: any, formData: FormData) {
  const validatedFields = aboutUsSchema.safeParse({
    mission: formData.get('mission'),
    vision: formData.get('vision'),
    values: formData.get('values'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    const currentContent = await getAboutUsContent();
    const newContent: AboutUsContent = { ...currentContent, ...validatedFields.data };
    
    const dataDir = path.dirname(aboutUsContentFilePath);
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(aboutUsContentFilePath, JSON.stringify(newContent, null, 2));
    
    revalidatePath('/about');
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

    const { historyImage } = validatedFields.data;

    try {
        await fs.mkdir(UPLOAD_DIR, { recursive: true });

        const buffer = Buffer.from(await historyImage.arrayBuffer());
        const filename = `history-${Date.now()}-${historyImage.name}`;
        await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
        
        const currentContent = await getAboutUsContent();
        const newContent: AboutUsContent = { ...currentContent, historyImage: `/uploads/${filename}` };

        await fs.writeFile(aboutUsContentFilePath, JSON.stringify(newContent, null, 2));

        revalidatePath('/about');
        return { message: 'History image updated successfully!', errors: {} };
    } catch (error) {
        console.error('Failed to update history image:', error);
        return { message: 'Failed to update image.', errors: {} };
    }
}


// Academics Page Actions
const academicsContentFilePath = path.join(process.cwd(), 'src/lib/data/academics-content.json');

const defaultAcademicsContent: Course[] = [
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

export async function getAcademicsContent(): Promise<Course[]> {
    try {
        const fileContent = await fs.readFile(academicsContentFilePath, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            const dataDir = path.dirname(academicsContentFilePath);
            await fs.mkdir(dataDir, { recursive: true });
            await fs.writeFile(academicsContentFilePath, JSON.stringify(defaultAcademicsContent, null, 2));
            return defaultAcademicsContent;
        }
        throw error;
    }
}

async function saveAcademicsContent(data: Course[]) {
    const dataDir = path.dirname(academicsContentFilePath);
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(academicsContentFilePath, JSON.stringify(data, null, 2));
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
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

    const newDepartment: Course = {
        id: `dept-${validatedFields.data.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        faculty: [],
    };
    
    const currentData = await getAcademicsContent();
    await saveAcademicsContent([...currentData, newDepartment]);

    return { message: 'Department added successfully!', errors: {} };
}

export async function deleteDepartmentAction(deptId: string) {
    const currentData = await getAcademicsContent();
    const updatedData = currentData.filter(d => d.id !== deptId);
    await saveAcademicsContent(updatedData);
}

const saveStaffSchema = z.object({
  deptId: z.string(),
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  originalName: z.string().optional(),
});

export async function saveStaffAction(prevState: any, formData: FormData) {
    const validatedFields = saveStaffSchema.safeParse({
        deptId: formData.get('deptId'),
        name: formData.get('name'),
        title: formData.get('title'),
        originalName: formData.get('originalName'),
    });
    
    if (!validatedFields.success) {
        // Handle error - though in this UI, it's less likely to happen
        return;
    }

    const { deptId, name, title, originalName } = validatedFields.data;
    const currentData = await getAcademicsContent();
    
    const updatedData = currentData.map(dept => {
        if (dept.id === deptId) {
            if (originalName) { // Editing existing staff
                 const updatedFaculty = dept.faculty.map(staff => 
                    staff.name === originalName ? { ...staff, name, title } : staff
                );
                return { ...dept, faculty: updatedFaculty };
            } else { // Adding new staff
                const newStaff: Faculty = {
                    name,
                    title,
                    avatar: "https://placehold.co/100x100.png",
                    avatarHint: "person portrait",
                };
                return { ...dept, faculty: [...dept.faculty, newStaff] };
            }
        }
        return dept;
    });

    await saveAcademicsContent(updatedData);
}

export async function deleteStaffAction(deptId: string, staffName: string) {
    const currentData = await getAcademicsContent();
    const updatedData = currentData.map(dept => {
        if (dept.id === deptId) {
            const updatedFaculty = dept.faculty.filter(staff => staff.name !== staffName);
            return { ...dept, faculty: updatedFaculty };
        }
        return dept;
    });
    await saveAcademicsContent(updatedData);
}

// News & Events Actions
const eventsFilePath = path.join(process.cwd(), 'src/lib/data/events.json');

const defaultEvents: Event[] = [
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

export async function getEvents(): Promise<Event[]> {
  try {
    const fileContent = await fs.readFile(eventsFilePath, 'utf-8');
    const events = JSON.parse(fileContent);
    return events.map((event: any) => ({...event, id: Number(event.id)}));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      const dataDir = path.dirname(eventsFilePath);
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(eventsFilePath, JSON.stringify(defaultEvents, null, 2));
      return defaultEvents;
    }
    throw error;
  }
}

async function saveEvents(data: Event[]) {
    const dataDir = path.dirname(eventsFilePath);
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(eventsFilePath, JSON.stringify(data, null, 2));
    revalidatePath('/news');
    revalidatePath('/news/upcoming');
    revalidatePath('/admin/dashboard/news');
}

const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  image: z.instanceof(File).refine((file) => file.size > 0, 'Image is required.').refine(file => file.size < 4 * 1024 * 1024, 'Image must be less than 4MB'),
  otherImages: z.array(z.instanceof(File)).optional(),
});

const updateEventSchema = eventSchema.extend({
  id: z.coerce.number(),
  image: z.instanceof(File).refine(file => file.size < 4 * 1024 * 1024, 'Image must be less than 4MB').optional(),
});


async function saveFile(file: File): Promise<string> {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `${Date.now()}-${file.name}`;
    await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
    return `/uploads/${filename}`;
}

export async function addEventAction(prevState: any, formData: FormData) {
  const validatedFields = eventSchema.safeParse({
    title: formData.get('title'),
    date: formData.get('date'),
    description: formData.get('description'),
    image: formData.get('image'),
    otherImages: formData.getAll('otherImages').filter(f => (f as File).size > 0),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
    };
  }

  const { title, date, description, image, otherImages } = validatedFields.data;
  
  try {
    const imagePath = await saveFile(image);
    
    const otherImagePaths = [];
    if (otherImages) {
        for (const file of otherImages) {
            const path = await saveFile(file);
            otherImagePaths.push(path);
        }
    }

    const newEvent: Event = {
      id: Date.now(),
      title,
      date,
      description,
      image: imagePath,
      imageHint: 'school event',
      otherImages: otherImagePaths,
    };

    const currentEvents = await getEvents();
    await saveEvents([...currentEvents, newEvent]);
    return {
      message: `Event "${title}" added successfully!`,
      errors: {},
    };
  } catch (error) {
      console.error('Failed to save event:', error);
      return { message: 'Failed to save event.', errors: {} };
  }
}

export async function updateEventAction(prevState: any, formData: FormData) {
    const validatedFields = updateEventSchema.safeParse({
        id: formData.get('id'),
        title: formData.get('title'),
        date: formData.get('date'),
        description: formData.get('description'),
        image: formData.get('image'),
        otherImages: formData.getAll('otherImages').filter(f => (f as File).size > 0),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation failed.",
        };
    }

    const { id, title, date, description, image, otherImages } = validatedFields.data;

    try {
        const currentEvents = await getEvents();
        const eventToUpdate = currentEvents.find(event => event.id === id);
        if (!eventToUpdate) {
            return { message: 'Event not found.', errors: {} };
        }

        let imagePath = eventToUpdate.image;
        if (image && image.size > 0) {
            imagePath = await saveFile(image);
        }
        
        const otherImagePaths = eventToUpdate.otherImages || [];
        if (otherImages && otherImages.length > 0) {
            for (const file of otherImages) {
                const path = await saveFile(file);
                otherImagePaths.push(path);
            }
        }

        const updatedEvents = currentEvents.map(event =>
            event.id === id ? { ...event, title, date, description, image: imagePath, otherImages: otherImagePaths } : event
        );
        await saveEvents(updatedEvents);
        return {
            message: `Event "${title}" updated successfully!`,
            errors: {},
        };
    } catch (error) {
        console.error('Failed to update event:', error);
        return { message: 'Failed to update event.', errors: {} };
    }
}


export async function deleteEventAction(eventId: number) {
    const currentData = await getEvents();
    const updatedData = currentData.filter(d => d.id !== eventId);
    await saveEvents(updatedData);
}

// Achievements Actions
const achievementsFilePath = path.join(process.cwd(), 'src/lib/data/achievements.json');

const defaultAchievements: Achievement[] = [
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
    {
        id: "ach-3",
        category: "Cultural",
        title: "State-Level Painting Competition",
        studentName: "Anjali Verma, Grade 9",
        date: "2024-03-10",
        description: "Won the top prize at the state-level art competition, praised for creativity and artistic expression.",
        image: "https://placehold.co/600x400.png"
    },
    {
        id: "ach-4",
        category: "Educational",
        title: "Mathematics Excellence Award",
        studentName: "Rohan Kumar, Grade 12",
        date: "2024-02-28",
        description: "Recognized for outstanding performance and achieving a perfect score in the International Math Challenge.",
        image: "https://placehold.co/600x400.png"
    }
];

export async function getAchievements(): Promise<Achievement[]> {
    try {
        const fileContent = await fs.readFile(achievementsFilePath, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            const dataDir = path.dirname(achievementsFilePath);
            await fs.mkdir(dataDir, { recursive: true });
            await fs.writeFile(achievementsFilePath, JSON.stringify(defaultAchievements, null, 2));
            return defaultAchievements;
        }
        throw error;
    }
}
