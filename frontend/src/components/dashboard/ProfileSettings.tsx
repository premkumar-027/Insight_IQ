'use client';
import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, HardDrive, Key, Save, AlertTriangle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function ProfileSettings() {
  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        
        if (session && session.user) {
          setEmail(session.user.email || '');
          
          // Fetch from user_profiles table if it exists
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('full_name')
            .eq('id', session.user.id)
            .single();
            
          if (profile && profile.full_name) {
            setFullName(profile.full_name);
          } else if (session.user.user_metadata?.full_name) {
            setFullName(session.user.user_metadata.full_name);
          }
        }
      } catch (err) {
        console.error("Failed to fetch profile.", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);
  
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Profile & Settings</h2>
          <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">Manage your personal account, security, and storage.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl flex items-center gap-2 transition-colors shadow-sm">
          <Save size={16} /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-3xl text-center" style={{ border: '1px solid var(--card-border)' }}>
            <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 mx-auto flex items-center justify-center shadow-xl shadow-blue-500/20 mb-4">
              <span className="text-3xl font-extrabold text-white">{fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U'}</span>
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{fullName}</h3>
            <p className="text-slate-500 dark:text-gray-400 text-sm">Pro Member</p>
            
            <div className="mt-6 flex flex-col gap-3 text-sm text-left">
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-slate-500">Account Created</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">June 2, 2026</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-slate-500">Last Login</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Today, 14:20</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl" style={{ border: '1px solid var(--card-border)' }}>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <HardDrive size={16} className="text-blue-500" /> Storage Usage
            </h3>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-500">2.4 GB Used</span>
              <span className="text-slate-700 dark:text-slate-300 font-bold">10 GB</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '24%' }}></div>
            </div>
          </div>
        </div>

        {/* Settings Forms */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-3xl" style={{ border: '1px solid var(--card-border)' }}>
            <h3 className="font-bold text-lg mb-6 text-slate-900 dark:text-white flex items-center gap-2">
              <User size={20} /> Personal Information
            </h3>
            
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="dash-input w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl" style={{ border: '1px solid var(--card-border)' }}>
            <h3 className="font-bold text-lg mb-6 text-slate-900 dark:text-white flex items-center gap-2">
              <Shield size={20} /> Security Settings
            </h3>
            
            <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-200 dark:bg-slate-800 rounded-xl">
                  <Key size={20} className="text-slate-700 dark:text-slate-300" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">Account Password</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Change your password to keep your account secure.</p>
                </div>
              </div>
              <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Update
              </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-red-100 dark:border-red-900/30">
              <h4 className="font-bold text-sm text-red-600 dark:text-red-400 flex items-center gap-2 mb-2">
                <AlertTriangle size={16} /> Danger Zone
              </h4>
              <p className="text-xs text-slate-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
              <button className="px-4 py-2 bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-500 border border-red-200 dark:border-red-500/20 hover:bg-red-200 dark:hover:bg-red-500/20 rounded-xl text-xs font-bold transition-colors">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
