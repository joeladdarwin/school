
'use server';

import {z} from 'zod';
import {revalidatePath} from 'next/cache';
import { db, storage } from './firebase';
import { ref, get, set, remove, child, update } from 'firebase/database';
import { 
    ref as storageRef, 
    uploadBytes, 
    getDownloadURL,
    deleteObject
} from 'firebase/storage';
import type { AboutUsContent, Course, Faculty, Event, Achievement, AchievementCategory, ContactInfo, Resource, ManagerConfig, PrincipalConfig, AccountantConfig, TeacherConfig, LibrarianConfig, StudentConfig, MenuConfig, PageMetadata, Remark } from './types';

// Default data for seeding
import { defaultAboutUsContent, defaultAcademicsContent, defaultEvents, defaultAchievements, defaultContactInfo, defaultResources, defaultManagerConfig, defaultPrincipalConfig, defaultAccountantConfig, defaultTeacherConfig, defaultLibrarianConfig, defaultStudentConfig, defaultMenuConfig, defaultSchoolName, defaultMetadata } from './mock-data';

// Helper function to seed data if a path doesn't exist
async function seedData<T>(path: string, defaultData: T): Promise<T> {
    const dbRef = ref(db);
    const snapshot = await get(child(dbRef, path));
    if (!snapshot.exists()) {
        await set(ref(db, path), defaultData);
        return defaultData;
    }
    return snapshot.val();
}

// School Name Actions
export async function getSchoolName(): Promise<string> {
    return seedData<string>('schoolName', defaultSchoolName);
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
    await set(ref(db, 'schoolName'), validatedFields.data.schoolName);
    revalidatePath('/', 'layout'); // Revalidate all pages to update metadata and components
    return { message: 'School name updated successfully!' };
  } catch (error) {
    console.error('Failed to update school name:', error);
    return { message: 'Failed to update school name.', errors: {} };
  }
}


// Welcome Message Actions
const welcomeMessageSchema = z.object({
  welcomeMessage: z.string().min(10, 'Message must be at least 10 characters'),
});

const defaultWelcomeMessage = "Welcome to St. Lassalle Thoothukudi! We're dedicated to fostering a vibrant learning community where students can achieve their full potential through academic excellence, a vibrant community, and innovative programs.";

export async function getWelcomeMessage() {
  const snapshot = await get(ref(db, 'welcomeMessage'));
  if (snapshot.exists()) {
    return snapshot.val();
  }
  // Seed if not exists
  await set(ref(db, 'welcomeMessage'), defaultWelcomeMessage);
  return defaultWelcomeMessage;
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
    await set(ref(db, 'welcomeMessage'), validatedFields.data.welcomeMessage);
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
    const dbRef = ref(db, 'bannerImages');
    const snapshot = await get(dbRef);
    const currentImages = snapshot.val() || [];
    await set(dbRef, [...currentImages, imageUrl]);

    revalidatePath('/');
    revalidatePath('/admin/dashboard/home');
    return { message: 'Banner image uploaded successfully!', errors: {} };
  } catch (error) {
    console.error('Failed to upload banner image:', error);
    return { message: 'Failed to upload image.', errors: {} };
  }
}

export async function getBannerImages(): Promise<string[]> {
    const snapshot = await get(ref(db, 'bannerImages'));
    return snapshot.exists() ? snapshot.val() : [];
}

// About Us Page Actions
export async function getAboutUsContent(): Promise<AboutUsContent> {
  return seedData<AboutUsContent>('aboutUs', defaultAboutUsContent);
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
    await update(ref(db, 'aboutUs'), validatedFields.data);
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
        await set(ref(db, 'aboutUs/historyImage'), imageUrl);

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
  return seedData<Course[]>('academics', defaultAcademicsContent);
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
        
        const currentData = await getAcademicsContent();
        const index = currentData.length;
        await set(ref(db, `academics/${index}`), newDepartment);
        
        revalidatePath('/academics');
        revalidatePath('/admin/dashboard/academics');
        return { message: 'Department added successfully!', errors: {} };
    } catch (error) {
        console.error('Failed to add department:', error);
        return { message: 'Failed to add department.', errors: {} };
    }
}

export async function deleteDepartmentAction(deptId: string) {
    const currentData = await getAcademicsContent();
    const updatedData = currentData.filter(d => d.id !== deptId);
    await set(ref(db, 'academics'), updatedData);
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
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
    
    if (!validatedFields.success) { return; }

    const { deptId, name, title, originalName } = validatedFields.data;
    const allCourses = await getAcademicsContent();
    
    const courseIndex = allCourses.findIndex(c => c.id === deptId);
    if(courseIndex === -1) return;

    let faculty = allCourses[courseIndex].faculty || [];

    if (originalName) { // Editing
        const staffIndex = faculty.findIndex(s => s.name === originalName);
        if(staffIndex !== -1) {
            faculty[staffIndex] = { ...faculty[staffIndex], name, title };
        }
    } else { // Adding
        faculty.push({ name, title, avatar: "https://placehold.co/100x100.png", avatarHint: "person portrait" });
    }
    
    await set(ref(db, `academics/${courseIndex}/faculty`), faculty);
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
}

export async function deleteStaffAction(deptId: string, staffName: string) {
    const allCourses = await getAcademicsContent();
    const courseIndex = allCourses.findIndex(c => c.id === deptId);
    if (courseIndex === -1) return;

    let faculty = allCourses[courseIndex].faculty || [];
    const updatedFaculty = faculty.filter(staff => staff.name !== staffName);
    
    await set(ref(db, `academics/${courseIndex}/faculty`), updatedFaculty);
    revalidatePath('/academics');
    revalidatePath('/admin/dashboard/academics');
}

// News & Events Actions
export async function getEvents(): Promise<Event[]> {
    const snapshot = await get(ref(db, 'events'));
    const eventsData = snapshot.val();
    if (eventsData) {
        return Object.values(eventsData);
    }
    const defaultEventsData = defaultEvents.reduce((acc, event) => ({ ...acc, [event.id]: event }), {});
    await set(ref(db, 'events'), defaultEventsData);
    return defaultEvents;
}


const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title cannot exceed 100 characters'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  image: z.instanceof(File).refine(file => file.size > 0, 'Image is required for a full event post.').optional(),
  otherImages: z.array(z.instanceof(File)).optional(),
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
  };
  
  // Handle case where image is not present (from upcoming events popup)
  let finalData = {...rawData};
  if (!rawData.image || (rawData.image instanceof File && rawData.image.size === 0)) {
    delete finalData.image; // Remove it so Zod doesn't try to validate a file
  }

  const validatedFields = eventSchema.safeParse(finalData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the form for errors.',
    };
  }
  const { title, date, description, image, otherImages } = validatedFields.data;
  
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
    };

    await set(ref(db, `events/${id}`), newEvent);
    revalidatePath('/news');
    revalidatePath('/news/upcoming');
    revalidatePath('/admin/dashboard/news');
    revalidatePath('/admin/dashboard/upcoming-events');
    revalidatePath('/principal/dashboard/events-calendar');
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
        const snapshot = await get(ref(db, `events/${id}`));
        if (!snapshot.exists()) {
            return { message: 'Event not found.', errors: {} };
        }
        const eventToUpdate = snapshot.val();
        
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
        await set(ref(db, `events/${id}`), updatedEventData);
        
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
    await remove(ref(db, `events/${eventId}`));
    revalidatePath('/news');
    revalidatePath('/news/upcoming');
    revalidatePath('/admin/dashboard/news');
    revalidatePath('/principal/dashboard/events-calendar');
}

// Achievements Actions
export async function getAchievements(): Promise<Achievement[]> {
    const snapshot = await seedData<Record<string, Achievement>>('achievements', defaultAchievements.reduce((acc, a) => ({...acc, [a.id]: a}), {}));
    const achievements = snapshot ? Object.values(snapshot) : [];
    // Ensure every achievement has an ID from its key
    if (snapshot) {
      Object.keys(snapshot).forEach(key => {
        if (achievements.find(a => a.id === key)) {
          achievements.find(a => a.id === key)!.id = key;
        }
      });
    }
    return achievements;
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
    await set(ref(db, `achievements/${id}`), newAchievement);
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
    const snapshot = await get(ref(db, `achievements/${id}`));
    if (!snapshot.exists()) {
      return { message: 'Achievement not found.', errors: {} };
    }
    const currentAchievement = snapshot.val();
    let imageUrl = currentAchievement.image;

    if (image && image.size > 0) {
      imageUrl = await saveFileAndGetURL(image, 'achievements');
    }
    
    const updatedAchievement = { ...currentAchievement, ...achievementData, image: imageUrl };
    await set(ref(db, `achievements/${id}`), updatedAchievement);
    
    revalidatePath('/achievements');
    revalidatePath('/admin/dashboard/achievements');
    return { message: 'Achievement updated successfully!', errors: {} };
  } catch (error) {
    return { message: 'Failed to update achievement.', errors: {} };
  }
}

export async function deleteAchievementAction(achievementId: string) {
    await remove(ref(db, `achievements/${achievementId}`));
    revalidatePath('/achievements');
    revalidatePath('/admin/dashboard/achievements');
}


// Contact Page Actions
export async function getContactInfo(): Promise<ContactInfo> {
  return seedData<ContactInfo>('contactInfo', defaultContactInfo);
}

const contactInfoSchema = z.object({
  name: z.string().min(3, 'Office name is required.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(10, 'Phone number is required.'),
  address: z.string().min(10, 'Address is required.'),
});

export async function updateContactInfoAction(prevState: any, formData: FormData) {
  const validatedFields = contactInfoSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    address: formData.get('address'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    await set(ref(db, 'contactInfo'), validatedFields.data);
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
    const snapshot = await get(ref(db, 'themeConfig'));
    if (snapshot.exists()) {
        return snapshot.val();
    }
    const defaultConfig = { colorTheme: 'theme-default', backgroundTheme: 'bg-theme-default' };
    await set(ref(db, 'themeConfig'), defaultConfig);
    return defaultConfig;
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
    await set(ref(db, 'themeConfig'), validatedFields.data);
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
    const snapshot = await get(ref(db, 'admissions/brochureUrl'));
    return snapshot.exists() ? snapshot.val() : null;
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
        await set(ref(db, 'admissions/brochureUrl'), url);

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
    const snapshot = await seedData<Record<string, Resource>>('resources', defaultResources.reduce((acc, r) => ({...acc, [r.id]: r}), {}));
    return snapshot ? Object.values(snapshot) : [];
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
        
        await set(ref(db, `resources/${id}`), newResource);
        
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
        await remove(ref(db, `resources/${resourceId}`));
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
    return seedData<ManagerConfig>('configuration/manager', defaultManagerConfig);
}

export async function updateManagerConfigAction(newConfig: ManagerConfig) {
    try {
        await set(ref(db, 'configuration/manager'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Manager configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getPrincipalConfig(): Promise<PrincipalConfig> {
    return seedData<PrincipalConfig>('configuration/principal', defaultPrincipalConfig);
}

export async function updatePrincipalConfigAction(newConfig: PrincipalConfig) {
    try {
        await set(ref(db, 'configuration/principal'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Principal configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getAccountantConfig(): Promise<AccountantConfig> {
    return seedData<AccountantConfig>('configuration/accountant', defaultAccountantConfig);
}

export async function updateAccountantConfigAction(newConfig: AccountantConfig) {
    try {
        await set(ref(db, 'configuration/accountant'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Accountant configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getTeacherConfig(): Promise<TeacherConfig> {
    return seedData<TeacherConfig>('configuration/teacher', defaultTeacherConfig);
}

export async function updateTeacherConfigAction(newConfig: TeacherConfig) {
    try {
        await set(ref(db, 'configuration/teacher'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Teacher configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getLibrarianConfig(): Promise<LibrarianConfig> {
    return seedData<LibrarianConfig>('configuration/librarian', defaultLibrarianConfig);
}

export async function updateLibrarianConfigAction(newConfig: LibrarianConfig) {
    try {
        await set(ref(db, 'configuration/librarian'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Librarian configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}

export async function getStudentConfig(): Promise<StudentConfig> {
    return seedData<StudentConfig>('configuration/student', defaultStudentConfig);
}

export async function updateStudentConfigAction(newConfig: StudentConfig) {
    try {
        await set(ref(db, 'configuration/student'), newConfig);
        revalidatePath('/admin/dashboard/configuration');
        return { success: true, message: 'Student configuration updated successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to update configuration.' };
    }
}


// Menu Configuration Actions
export async function getMenuConfig(): Promise<MenuConfig> {
    return seedData<MenuConfig>('configuration/menu', defaultMenuConfig);
}

export async function updateMenuConfigAction(newConfig: MenuConfig) {
    try {
        await set(ref(db, 'configuration/menu'), newConfig);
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
    const allMetadata = await seedData<Record<string, PageMetadata>>('metadata', defaultMetadata);
    return allMetadata[pageKey] || null;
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
        await set(ref(db, `metadata/${pageKey}`), {
            title: metaTitle,
            description: metaDescription,
        });
        revalidatePath(`/${pageKey}`, 'layout');
        return { message: 'Metadata updated successfully!', errors: {} };
    } catch (error) {
        return { message: 'Failed to update metadata.', errors: {} };
    }
}

// Remarks/Homework Actions
export async function getTodaysRemarks(): Promise<Remark[]> {
    const today = new Date().toISOString().split('T')[0];
    const remarksRef = ref(db, `remarks/${today}`);
    const snapshot = await get(remarksRef);
    if(snapshot.exists()) {
        const data = snapshot.val();
        return Object.values(data);
    }
    return [];
}

    