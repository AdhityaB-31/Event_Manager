import connectDB from '@/lib/database';
import Registration from '@/models/Registration';
import Event from '@/models/Event';
import Link from 'next/link';

export default async function ViewRegistrations({ params }) {
  const { id } = await params; // Await params for Next.js 15+
  await connectDB();
  
  // 1. Fetch the Event details (to show the title)
  const event = await Event.findById(id);

  // 2. Fetch all Registrations for this specific event
  //    Sort by newest first (descending order)
  const registrations = await Registration.find({ eventId: id }).sort({ createdAt: -1 });

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Header with Back Button */}
        <div className="mb-8">
          <Link href="/admin" className="text-indigo-600 hover:underline font-semibold flex items-center gap-2">
            &larr; Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">Event Registrations</h1>
          {event && (
            <p className="text-gray-500 text-lg mt-1">For: <span className="font-bold text-gray-800">{event.title}</span></p>
          )}
        </div>

        {/* Stats Card */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6 inline-block">
          <span className="text-gray-500 font-medium">Total Registered:</span>
          <span className="text-2xl font-bold text-indigo-600 ml-2">{registrations.length}</span>
        </div>

        {/* Registrations Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs font-bold">
              <tr>
                <th className="p-4 border-b">Student Name</th>
                <th className="p-4 border-b">Reg Number</th>
                <th className="p-4 border-b">Email</th>
                <th className="p-4 border-b">Registered At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {registrations.length > 0 ? (
                registrations.map((reg) => (
                  <tr key={reg._id} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-900">{reg.studentName}</td>
                    <td className="p-4 text-gray-600">{reg.studentRegNo}</td>
                    <td className="p-4 text-gray-600">{reg.studentEmail}</td>
                    <td className="p-4 text-gray-500 text-sm">
                      {new Date(reg.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-8 text-center text-gray-500 italic" colSpan="4">
                    No students have registered for this event yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}