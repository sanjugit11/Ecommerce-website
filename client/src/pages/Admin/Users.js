import React from "react";
import AdminMenus from "../../components/atoms/AdminMenus";

const Users = () => {
  // Mock data for users - in a real app, this would come from an API
  const users = [
    { id: 1, name: "Al Noor Istiak", email: "alnoor@ebrand.in", role: "Admin", status: "Active", joined: "May 2024" },
    { id: 2, name: "Rahul Sharma", email: "rahul@example.com", role: "User", status: "Active", joined: "June 2024" },
    { id: 3, name: "Priya Patel", email: "priya@example.com", role: "User", status: "Inactive", joined: "July 2024" },
    { id: 4, name: "Amit Kumar", email: "amit@example.com", role: "User", status: "Active", joined: "August 2024" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Navigation */}
      <div className="bg-white shadow-sm mb-8 border-b border-gray-100">
        <AdminMenus />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">User Directory</h2>
              <p className="text-gray-500 mt-1 font-medium">Oversee customer accounts and administrative access levels.</p>
            </div>
            
            <div className="flex gap-3">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search users..." 
                  className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all w-full md:w-64 shadow-sm"
                />
                <svg className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white rounded-xl text-sm font-bold shadow-lg shadow-gray-200 transition-all active:scale-95 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export
              </button>
            </div>
          </div>

          {/* Main Content Card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Profile</th>
                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Account Info</th>
                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Access Level</th>
                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Account Status</th>
                    <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-blue-50/30 transition-all duration-200 group">
                      <td className="px-8 py-5">
                        <div className="flex items-center">
                          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-lg font-black shadow-lg shadow-blue-200 mr-4 transform group-hover:scale-110 transition-transform">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <span className="block text-sm font-bold text-gray-900">{user.name}</span>
                            <span className="block text-[11px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5">ID: #00{user.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="block text-sm font-semibold text-gray-700">{user.email}</span>
                        <span className="block text-xs text-gray-400 mt-0.5">Joined: {user.joined}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${user.role === 'Admin' ? 'bg-blue-50 text-blue-600 border border-blue-100 shadow-sm' : 'bg-gray-50 text-gray-500 border border-gray-200'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center">
                          <div className={`h-2 w-2 rounded-full mr-2.5 ${user.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-red-400'}`}></div>
                          <span className={`text-sm font-bold ${user.status === 'Active' ? 'text-gray-900' : 'text-gray-400'}`}>{user.status}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button title="Edit User" className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button title="Delete User" className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Area */}
            <div className="px-8 py-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center bg-gray-50/30 gap-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Showing <span className="text-gray-900">1 to 4</span> of 4 records
              </span>
              <div className="flex gap-2">
                <button disabled className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-400 cursor-not-allowed bg-white">Previous</button>
                <button className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-white hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm">Next</button>
              </div>
            </div>
          </div>
          
          {/* Bottom Alert */}
          <div className="mt-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-start gap-4">
            <div className="p-2 bg-white rounded-xl shadow-sm text-indigo-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-indigo-900">Security Note</p>
              <p className="text-xs text-indigo-700/80 mt-0.5 leading-relaxed">Administrator actions are logged. Changes to user permissions will be recorded in the system audit trail for security compliance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
