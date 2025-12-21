import connectDB from '@/lib/database';
import Event from '@/models/Event';
import Link from 'next/link';

export default async function Home() {
  await connectDB();
  // Fetch events, sorted by newest first
  const events = await Event.find({}).sort({ date: 1 });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Campus <span className="text-indigo-600">Tech Events</span>
          </h1>
          <Link href="/admin" className="text-sm font-semibold text-gray-500 hover:text-indigo-600 transition">
            Admin Login &rarr;
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.length === 0 ? (
            <p className="col-span-3 text-center text-gray-500 text-xl mt-10">
              No upcoming events at the moment.
            </p>
          ) : (
            events.map((event) => (
              <div key={event._id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition duration-300 flex flex-col">
                
                {/* Event Date Badge */}
                <div className="bg-indigo-600 text-white p-2 text-center text-sm font-bold uppercase tracking-wider">
                  {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                </div>

                <div className="p-6 flex-grow">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{event.title}</h2>
                  <p className="text-sm text-indigo-500 font-semibold mb-4">{event.venue}</p>
                  <p className="text-gray-600 line-clamp-3 mb-4">{event.description}</p>
                  
                  <div className="text-sm text-gray-500 border-t pt-4 mt-auto">
                    <span className="font-bold text-gray-700">Speaker:</span> 
                    {/* SAFE CHECK: Check if speakers array exists and has items */}
                    {event.speakers && event.speakers.length > 0 
                      ? ` ${event.speakers[0].name}` 
                      : (event.speaker ? ` ${event.speaker.name}` : ' TBA') // Fallback for old data
                    }
                    {event.speakers && event.speakers.length > 1 && <span className="text-xs text-gray-400"> (+{event.speakers.length - 1} others)</span>}
                  </div>
                </div>

                <Link 
                  href={`/event/${event._id}`} 
                  className="block w-full text-center bg-gray-900 text-white py-4 font-bold hover:bg-indigo-600 transition duration-300"
                >
                  View Details & Register
                </Link>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}