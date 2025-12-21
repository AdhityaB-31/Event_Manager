import connectDB from '@/lib/database';
import Event from '@/models/Event';
import Link from 'next/link';
import EventForm from './EventForm'; // Import the new component

export default async function AdminDashboard() {
  await connectDB();
  const events = await Event.find({}).sort({createdAt: -1});

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <Link href="/" className="text-blue-600 hover:underline">View Student Site &rarr;</Link>
        </div>
        
        {/* REPLACE THE OLD FORM WITH THIS LINE */}
        <EventForm /> 
        
        {/* List Existing Events */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Existing Events</h2>
        <div className="space-y-4">
          {events.map(event => (
            <div key={event._id} className="bg-white border p-4 rounded-lg shadow-sm flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{event.title}</h3>
                <p className="text-sm text-gray-500">{new Date(event.date).toDateString()}</p>
                {/* Safe check for old events that might have the old structure */}
                <p className="text-xs text-gray-400">
                  {event.speakers ? `${event.speakers.length} Speakers` : '1 Speaker'}
                </p>
              </div>
              <Link href={`/admin/registrations/${event._id}`} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">
                View Registrations
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}