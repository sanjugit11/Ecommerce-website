import React from "react";
import AdminMenus from "../../components/atoms/AdminMenus";
import { useAuth } from "../../components/context/auth";

const AdminDashboard = () => {
  const [auth] = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Top Navigation / Menus Section */}
      <div className="bg-white shadow-sm mb-8 border-b border-gray-100">
        <AdminMenus />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar: Admin Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all hover:shadow-2xl">
              {/* Profile Header Background */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-28 w-full relative">
                <div className="absolute inset-0 opacity-20 pattern-grid-lg"></div>
              </div>
              
              <div className="px-6 pb-8 text-center">
                {/* Profile Avatar */}
                <div className="relative -mt-14 inline-block">
                  <div className="h-28 w-28 rounded-full border-4 border-white bg-gradient-to-tr from-blue-100 to-indigo-100 flex items-center justify-center text-blue-600 text-4xl font-extrabold uppercase shadow-lg">
                    {auth?.user?.name?.charAt(0) || "A"}
                  </div>
                  <div className="absolute bottom-1 right-1 h-6 w-6 bg-green-500 border-2 border-white rounded-full"></div>
                </div>

                <div className="mt-4">
                  <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                    {auth?.user?.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-center space-x-2">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest border border-blue-100">
                      System Admin
                    </span>
                  </div>
                </div>

                <div className="mt-8 space-y-4 text-left">
                  <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-gray-100 group transition-colors hover:bg-white hover:border-blue-200">
                    <div className="p-2 rounded-lg bg-white shadow-sm text-gray-400 group-hover:text-blue-500 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Email Address</p>
                      <p className="text-sm font-semibold text-gray-700 truncate">{auth?.user?.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center p-3 rounded-xl bg-gray-50 border border-gray-100 group transition-colors hover:bg-white hover:border-blue-200">
                    <div className="p-2 rounded-lg bg-white shadow-sm text-gray-400 group-hover:text-blue-500 mr-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Phone Number</p>
                      <p className="text-sm font-semibold text-gray-700">{auth?.user?.phone || "+91 98765 43210"}</p>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 bg-gray-900 hover:bg-black text-white py-3 rounded-xl transition-all duration-300 font-bold shadow-lg hover:shadow-xl active:scale-[0.98]">
                  Manage Account
                </button>
              </div>
            </div>
          </div>

          {/* Right Content: Stats and Overview */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Header Text */}
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">Dashboard Overview</h2>
              <p className="text-gray-500 mt-1">Welcome back! Here's what's happening with your store today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group transition-all hover:border-blue-200 hover:shadow-md">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Products</p>
                  <p className="text-3xl font-black text-gray-900">452</p>
                  <p className="text-xs text-green-500 font-bold mt-2 flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5V10a1 1 0 11-2 0V7.414l-4.293 4.293a1 1 0 01-1.414 0L7 9.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 8.586 15.586 4H12z" clipRule="evenodd" />
                    </svg>
                    +12.5%
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group transition-all hover:border-green-200 hover:shadow-md">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Orders</p>
                  <p className="text-3xl font-black text-gray-900">1,284</p>
                  <p className="text-xs text-green-500 font-bold mt-2 flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5V10a1 1 0 11-2 0V7.414l-4.293 4.293a1 1 0 01-1.414 0L7 9.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 8.586 15.586 4H12z" clipRule="evenodd" />
                    </svg>
                    +8.2%
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group transition-all hover:border-purple-200 hover:shadow-md">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Revenue</p>
                  <p className="text-3xl font-black text-gray-900">$84,250</p>
                  <p className="text-xs text-red-500 font-bold mt-2 flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 13a1 1 0 110 2H5V10a1 1 0 112 0v2.586l4.293-4.293a1 1 0 011.414 0L13 10.586l4.293-4.293a1 1 0 111.414 1.414l-5 5a1 1 0 01-1.414 0L11 11.414 6.414 16H9z" clipRule="evenodd" />
                    </svg>
                    -2.4%
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Quick Actions / Activity Feed Placeholder */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Operational Status</h3>
                  <p className="text-sm text-gray-500">Quick actions and system health</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Systems Active</span>
                </div>
              </div>
              
              <div className="p-10 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-blue-50 text-blue-600 mb-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Everything looks great!</h4>
                <p className="text-gray-500 max-w-md mx-auto mb-8">
                  Your store's performance is up by 15% compared to last week. You have <span className="font-bold text-blue-600">8 new orders</span> waiting to be processed.
                </p>
                
                <div className="flex flex-wrap justify-center gap-4">
                  <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95">
                    View New Orders
                  </button>
                  <button className="px-6 py-3 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold transition-all active:scale-95">
                    Generate Report
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
