import connectDB from '@/lib/database';
import Event from '@/models/Event';
import { registerForEvent } from '@/app/actions';
import Link from 'next/link';

export default async function EventPage({ params }) {
  // We must await params in Next.js 15+
  const { id } = await params;
  
  await connectDB();
  const event = await Event.findById(id);

  if (!event) return <div className="text-center p-10">Event not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center items-start">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* LEFT COLUMN: Event Details */}
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100">
          <Link href="/" className="text-sm text-gray-500 hover:text-indigo-600 mb-6 block">&larr; Back to Events</Link>
          
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{event.title}</h1>
          <p className="text-indigo-600 font-bold text-lg mb-6">{new Date(event.date).toDateString()} @ {event.venue}</p>
          
          <h3 className="font-bold text-gray-800 border-b pb-2 mb-3">About the Event</h3>
          <p className="text-gray-600 leading-relaxed mb-8">{event.description}</p>

          <div className="bg-indigo-50 p-5 rounded-lg border border-indigo-100">
            <h3 className="font-bold text-indigo-900 mb-2">Guest Speakers</h3>
            <div className="space-y-3">
              {event.speakers && event.speakers.map((speaker, index) => (
                <div key={index} className="border-b border-indigo-200 last:border-0 pb-2 last:pb-0">
                  <p className="text-gray-800 font-semibold text-lg">{speaker.name}</p>
                  <p className="text-gray-600 text-sm">{speaker.role}</p>
                </div>
              ))}
              {/* Fallback for old events if you didn't delete them */}
              {!event.speakers && event.speaker && (
                <div>
                  <p className="text-gray-800 font-semibold text-lg">{event.speaker.name}</p>
                  <p className="text-gray-600 text-sm">{event.speaker.role}</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-gray-800 mb-3">Agenda</h3>
            <ul className="space-y-2">
              {event.sessions.map((s, i) => (
                <li key={i} className="flex justify-between items-center text-gray-700 bg-gray-50 p-3 rounded">
                  <span>{s.topic}</span>
                  <span className="font-mono text-sm bg-gray-200 px-2 py-1 rounded">{s.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: Registration Form */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-indigo-600 h-fit sticky top-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Reserve Your Spot</h2>
          <p className="text-gray-500 mb-6 text-sm">Fill in your details to register immediately.</p>
          
          <form action={registerForEvent} className="flex flex-col gap-5">
            <input type="hidden" name="eventId" value={event._id.toString()} />
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
              <input 
                name="studentName" 
                placeholder="Ex: Adhitya B" 
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 outline-none transition text-black placeholder-gray-400" 
                required 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Registration Number</label>
              <input 
                name="studentRegNo" 
                placeholder="Ex: 91234..." 
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 outline-none transition text-black placeholder-gray-400" 
                required 
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
              <input 
                name="studentEmail" 
                type="email"
                placeholder="student@college.edu" 
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 outline-none transition text-black placeholder-gray-400" 
                required 
              />
            </div>
            
            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-lg hover:bg-indigo-700 transition shadow-lg mt-2">
              Confirm Registration
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}