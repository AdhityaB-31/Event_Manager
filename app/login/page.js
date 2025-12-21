import { loginAdmin } from '@/app/actions';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96 border border-gray-200">
        <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">Admin Login</h1>
        
        <form action={loginAdmin} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input 
              name="username" 
              type="text" 
              placeholder="admin" 
              className="mt-1 w-full p-2 border rounded text-black" 
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              name="password" 
              type="password" 
              placeholder="••••••" 
              className="mt-1 w-full p-2 border rounded text-black" 
              required 
            />
          </div>

          <button type="submit" className="bg-indigo-600 text-white font-bold py-2 rounded hover:bg-indigo-700 transition mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}