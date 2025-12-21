'use client'; // This makes the button interactive
import { useState } from 'react';
import { createEvent } from '@/app/actions';

export default function EventForm() {
  // We start with 1 speaker slot
  const [speakerCount, setSpeakerCount] = useState([1]);

  function addSpeakerSlot() {
    setSpeakerCount([...speakerCount, speakerCount.length + 1]);
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-10 border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-indigo-600 border-b pb-2">Post New Event</h2>
      
      <form action={createEvent} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Basic Info */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Event Title</label>
          <input name="title" className="mt-1 w-full p-2 border rounded text-black" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input name="date" type="date" className="mt-1 w-full p-2 border rounded text-black" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Venue</label>
          <input name="venue" className="mt-1 w-full p-2 border rounded text-black" required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" rows="3" className="mt-1 w-full p-2 border rounded text-black" required />
        </div>

        {/* --- DYNAMIC SPEAKER SECTION --- */}
        <div className="md:col-span-2 bg-gray-50 p-4 rounded border border-gray-200">
          <h3 className="font-bold text-gray-600 mb-2">Speakers</h3>
          
          {speakerCount.map((_, index) => (
            <div key={index} className="grid grid-cols-2 gap-2 mb-2">
              <input 
                name="speakerName" 
                placeholder={`Speaker ${index + 1} Name`} 
                className="w-full p-2 border rounded text-black" 
                required 
              />
              <input 
                name="speakerRole" 
                placeholder="Role (e.g. Lead Dev)" 
                className="w-full p-2 border rounded text-black" 
              />
            </div>
          ))}

          <button 
            type="button" // Important: type="button" prevents form submission
            onClick={addSpeakerSlot}
            className="text-sm bg-gray-200 text-gray-800 px-3 py-1 rounded hover:bg-gray-300 mt-2"
          >
            + Add Another Speaker
          </button>
        </div>
        {/* ------------------------------- */}

        {/* Session Info (Simplified for MVP) */}
        <h3 className="md:col-span-2 font-bold text-gray-600 mt-2">Initial Session</h3>
        <div>
          <input name="sessionTopic" placeholder="Topic" className="w-full p-2 border rounded text-black" required />
        </div>
        <div>
          <input name="sessionTime" placeholder="Time" className="w-full p-2 border rounded text-black" required />
        </div>
        
        <div className="md:col-span-2 mt-4">
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded hover:bg-indigo-700">
            Publish Event
          </button>
        </div>
      </form>
    </div>
  );
}