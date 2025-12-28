import React, { useEffect, useState } from 'react';
import {
    Users,
    BookOpen,
    FileQuestion,
    UserPlus,
    Upload,
    Clock
} from 'lucide-react';

import {
    collection,
    getCountFromServer,
    query,
    where,
    orderBy,
    limit,
    onSnapshot
} from 'firebase/firestore';
import { db } from '../../firebase/firebase';

const Dashboard = () => {

    const [stats, setStats] = useState([]);
    const [latestUsers, setLatestUsers] = useState([]);
    const [latestMaterials, setLatestMaterials] = useState([]);

    /* ---------------------- FETCH STATS ---------------------- */
    useEffect(() => {
        const fetchStats = async () => {
            const usersCount = await getCountFromServer(collection(db, 'users'));
            const activeTestsCount = await getCountFromServer(
                query(collection(db, 'tests'), where('isActive', '==', true))
            );
            const materialsCount = await getCountFromServer(collection(db, 'materials'));

            setStats([
                {
                    title: 'Total Users',
                    value: usersCount.data().count,
                    icon: Users,
                    color: 'bg-blue-50 text-blue-600'
                },
                {
                    title: 'Active Tests',
                    value: activeTestsCount.data().count,
                    icon: FileQuestion,
                    color: 'bg-purple-50 text-purple-600'
                },
                {
                    title: 'Study Materials',
                    value: materialsCount.data().count,
                    icon: BookOpen,
                    color: 'bg-amber-50 text-amber-600'
                }
            ]);
        };

        fetchStats();
    }, []);

    /* ---------------------- LATEST USERS ---------------------- */
    useEffect(() => {
        const q = query(
            collection(db, 'users'),
            orderBy('createdAt', 'desc'),
            limit(5)
        );

        return onSnapshot(q, snap => {
            setLatestUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        });
    }, []);

    /* ---------------------- LATEST MATERIALS ---------------------- */
    useEffect(() => {
        const q = query(
            collection(db, 'materials'),
            orderBy('createdAt', 'desc'),
            limit(5)
        );

        return onSnapshot(q, snap => {
            setLatestMaterials(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        });
    }, []);

    return (
        <div className="space-y-8 animate-fade-in">

            {/* Header */}
            <h1 className="text-2xl font-bold text-gray-800">
                Welcome back, Admin! 👋
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-sm text-gray-500">{stat.title}</p>
                                    <p className="text-2xl font-bold">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Latest Updates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Latest Users */}
                <div className="bg-white rounded-2xl border p-6">
                    <h2 className="font-bold mb-4 flex items-center">
                        <UserPlus className="w-5 h-5 mr-2" />
                        Recently Added Users
                    </h2>
                    <ul className="space-y-3">
                        {latestUsers.map(user => (
                            <li key={user.id} className="flex justify-between text-sm">
                                <span>{user.name || 'Unnamed User'}</span>
                                <span className="text-gray-400">
                                    {user.createdAt?.toDate().toLocaleDateString()}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Latest Materials */}
                <div className="bg-white rounded-2xl border p-6">
                    <h2 className="font-bold mb-4 flex items-center">
                        <Upload className="w-5 h-5 mr-2" />
                        Recently Uploaded Materials
                    </h2>
                    <ul className="space-y-3">
                        {latestMaterials.map(mat => (
                            <li key={mat.id} className="flex justify-between text-sm">
                                <span>{mat.title}</span>
                                <span className="text-gray-400">
                                    {mat.createdAt?.toDate().toLocaleDateString()}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;
