import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../../firebase/firebase";

const AdminModules = () => {
  const [modules, setModules] = useState([]);
  const [name, setName] = useState("");
  const [nameTamil, setNameTamil] = useState("");

  useEffect(() => {
    return onSnapshot(collection(db, "modules"), snap => {
      setModules(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
  }, []);

  const createModule = async () => {
    if (!name) return;
    await addDoc(collection(db, "modules"), {
      name,
      nameTamil,
      createdAt: serverTimestamp()
    });
    setName("");
    setNameTamil("");
  };

  const deleteModule = async (id) => {
    if (!confirm("Delete module?")) return;
    await deleteDoc(doc(db, "modules", id));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Modules</h1>

      <div className="bg-white p-4 rounded-xl space-y-3">
        <input
          placeholder="Module name (English)"
          className="w-full p-3 border rounded-xl"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Module name (Tamil)"
          className="w-full p-3 border rounded-xl"
          value={nameTamil}
          onChange={e => setNameTamil(e.target.value)}
        />
        <button
          onClick={createModule}
          className="w-full bg-[#0b2913] text-white py-3 rounded-xl"
        >
          <Plus className="inline mr-2" /> Create Module
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {modules.map(m => (
          <div key={m.id} className="bg-white p-4 rounded-xl flex justify-between">
            <div>
              <p className="font-semibold">{m.name}</p>
              <p className="text-sm text-gray-400">{m.nameTamil}</p>
            </div>
            <button
              onClick={() => deleteModule(m.id)}
              className="text-red-500"
            >
              <Trash2 />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminModules;
