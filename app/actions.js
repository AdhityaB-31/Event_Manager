'use server'
import connectDB from '@/lib/database';
import Event from '@/models/Event';
import Registration from '@/models/Registration';
import { revalidatePath } from 'next/cache';
import Admin from '@/models/Admin';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// 1. Admin: Create Event
export async function createEvent(formData) {
  await connectDB();
  
  const title = formData.get('title');
  const date = formData.get('date');
  const venue = formData.get('venue');
  const description = formData.get('description');
  
  
  const speakerNames = formData.getAll('speakerName'); 
  const speakerRoles = formData.getAll('speakerRole');

  
  const speakers = speakerNames.map((name, index) => ({
    name: name,
    role: speakerRoles[index] || 'Speaker'
  }));
  

  const sessionTopic = formData.get('sessionTopic');
  const sessionTime = formData.get('sessionTime');

  const newEvent = new Event({
    title, date, venue, description,
    speakers: speakers, // Save the array of speakers
    sessions: [{ topic: sessionTopic, time: sessionTime }] 
  });

  await newEvent.save();
  // Refresh the page so the new event shows up immediately
  revalidatePath('/');
  revalidatePath('/admin');
}


// 2. Student: Register for Event
export async function registerForEvent(formData) {
  await connectDB();
  
  const eventId = formData.get('eventId');
  const studentName = formData.get('studentName');
  const studentRegNo = formData.get('studentRegNo');
  const studentEmail = formData.get('studentEmail');
  
  await Registration.create({ eventId, studentName, studentRegNo, studentEmail });
  revalidatePath(`/event/${eventId}`);
}

// 3. Admin Login
export async function loginAdmin(formData) {
  await connectDB();
  
  const username = formData.get('username');
  const password = formData.get('password');

  // --- MAGIC SETUP (Run once) ---
  // If no admin exists at all, create one with these credentials!
  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    await Admin.create({ username, password });
  }
  // -----------------------------

  // Check Database
  const admin = await Admin.findOne({ username, password });
  
  if (!admin) {
    // If wrong, redirect back to login (you could add error handling here)
    redirect('/login');
  }

  // If correct, set a "Cookie" to remember the user
  const cookieStore = await cookies();
  cookieStore.set('admin_token', 'secure_token_value', { 
    httpOnly: true, 
    path: '/',
    maxAge: 60 * 60 * 24 // 1 day
  });

  redirect('/admin');
}