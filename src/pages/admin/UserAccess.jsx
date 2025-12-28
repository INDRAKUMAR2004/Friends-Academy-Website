import React, { useState, useEffect } from 'react';
import {
    Search, Filter, MoreVertical, Shield,
    BookOpen, FileText, User, Mail, Phone, Lock, X
} from 'lucide-react';

import {
    collection,
    query,
    onSnapshot,
    doc,
    updateDoc,
    addDoc,
    serverTimestamp
} from 'firebase/firestore';

import { db } from '../../firebase/firebase';
import { auth } from '../../firebase/firebase';

const UserAccess = () => {

    /* -------------------- STATE -------------------- */
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        phone: '',
        password: '', // UI only (not stored)
        access: { tests: true, materials: true }
    });

    /* ---------------- FETCH USERS (REALTIME) ---------------- */
    useEffect(() => {
        const q = query(collection(db, 'users'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map(doc => {
        const data = doc.data();

        return {
            id: doc.id,
            name: data.name || '',
            email: data.email || '',
            phone: data.phone || '',
            status: data.status || 'active',
            access: data.access || {
                tests: false,
                materials: false
            }
        };
    });

    setUsers(list);
});


        return () => unsubscribe();
    }, []);

    /* ---------------- TOGGLE ACCESS ---------------- */
    const togglePermission = async (userId, type) => {
        const user = users.find(u => u.id === userId);
        if (!user) return;

        const ref = doc(db, 'users', userId);
        await updateDoc(ref, {
            access: {
                ...user.access,
                [type]: !user.access[type]
            }
        });
    };
    console.log("Current user:", auth.currentUser);

    /* ---------------- ADD USER (FIRESTORE ONLY) ---------------- */
    const handleAddUser = async (e) => {
    e.preventDefault();
    console.log("Create User clicked");

    try {
        await addDoc(collection(db, 'users'), {
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            role: 'student',
            status: 'active',
            standard: '12',
            access: newUser.access,
            createdAt: serverTimestamp()
        });

        console.log("User added successfully");

        setIsAddUserModalOpen(false);
        setNewUser({
            name: '',
            email: '',
            phone: '',
            password: '',
            access: { tests: true, materials: true }
        });

    } catch (error) {
        console.error("Error adding user:", error);
        alert(error.message);
    }
};


    /* ---------------- SEARCH ---------------- */
    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone?.includes(searchTerm)
    );

    /* ---------------- UI (UNCHANGED STRUCTURE) ---------------- */
    return (
        <div className="space-y-6 animate-fade-in relative z-0">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">User Access Control</h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Manage permissions for tests and study materials.
                    </p>
                </div>

                <button
                    onClick={() => setIsAddUserModalOpen(true)}
                    className="px-4 py-2 bg-[#0b2913] text-white rounded-xl flex items-center shadow-lg"
                >
                    <Shield className="w-4 h-4 mr-2" />
                    Add New User
                </button>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search by name, email or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl"
                />
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-50 text-xs text-gray-500">
                            <th className="p-4 text-left">User</th>
                            <th className="p-4 text-left">Contact</th>
                            <th className="p-4 text-center">Test Access</th>
                            <th className="p-4 text-center">Material Access</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">
                        {filteredUsers.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50">

                                <td className="p-4 font-semibold text-gray-800">
                                    {user.name}
                                </td>

                                <td className="p-4 text-sm">
                                    <div>{user.email}</div>
                                    <div className="text-gray-400">{user.phone}</div>
                                </td>

                                <td className="p-4 text-center">
                                    <button
                                        onClick={() => togglePermission(user.id, 'tests')}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                                            user.access?.tests ? 'bg-[#0b2913]' : 'bg-gray-200'
                                        }`}
                                    >
                                        <span
                                            className={`inline-block h-4 w-4 rounded-full bg-white transform transition-transform ${
                                                user.access?.tests ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                        />
                                    </button>
                                </td>

                                <td className="p-4 text-center">
                                    <button
                                        onClick={() => togglePermission(user.id, 'materials')}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                                            user.access?.materials ? 'bg-[#d97706]' : 'bg-gray-200'
                                        }`}
                                    >
                                        <span
                                            className={`inline-block h-4 w-4 rounded-full bg-white transform transition-transform ${
                                                user.access?.materials ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                        />
                                    </button>
                                </td>

                                <td className="p-4 text-right">
                                    <MoreVertical className="w-5 h-5 text-gray-400" />
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredUsers.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        No users found.
                    </div>
                )}
            </div>

            {/* Add User Modal (UI SAME, LOGIC FIXED) */}
          {isAddUserModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">

    {/* Backdrop */}
    <div
      className="absolute inset-0 bg-black/60"
      onClick={() => setIsAddUserModalOpen(false)}
    />

    {/* Modal */}
    <div className="relative z-10 bg-white rounded-2xl p-6 w-full max-w-lg">
      <form onSubmit={handleAddUser} className="space-y-4">

        <input
          required
          placeholder="Full Name"
          value={newUser.name}
          onChange={e => setNewUser({ ...newUser, name: e.target.value })}
          className="w-full p-3 border rounded-xl"
        />

        <input
          required
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={e => setNewUser({ ...newUser, email: e.target.value })}
          className="w-full p-3 border rounded-xl"
        />

        <input
          required
          placeholder="Phone"
          value={newUser.phone}
          onChange={e => setNewUser({ ...newUser, phone: e.target.value })}
          className="w-full p-3 border rounded-xl"
        />

        <button
          type="submit"
          className="w-full bg-[#0b2913] text-white py-3 rounded-xl font-bold"
        >
          Create User
        </button>

      </form>
    </div>

  </div>
)}
        </div>
    );
};

export default UserAccess;
