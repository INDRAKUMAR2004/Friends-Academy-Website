import React, { useEffect, useState } from 'react';
import {
  Plus,
  FileText,
  Upload,
  Trash2,
  Eye,
  Clock
} from 'lucide-react';

import {
  collection,
  addDoc,
  deleteDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from 'firebase/firestore';

import {
  ref,
  uploadBytes,
  getDownloadURL
} from 'firebase/storage';

import { db, storage } from '../../firebase/firebase';

const Test = () => {

  const [tests, setTests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [newTest, setNewTest] = useState({
    title: '',
    subject: '',
    pdfFile: null
  });

  /* ---------------- FETCH TESTS ---------------- */
  useEffect(() => {
    const q = query(
      collection(db, 'tests'),
      orderBy('createdAt', 'desc')
    );

    return onSnapshot(q, snap => {
      setTests(
        snap.docs.map(d => ({ id: d.id, ...d.data() }))
      );
    });
  }, []);

  /* ---------------- ADD TEST ---------------- */
  const handleAddTest = async (e) => {
    e.preventDefault();
    if (!newTest.pdfFile) return alert('Please select a PDF');

    try {
      setUploading(true);

      // Upload to Firebase Storage
      const storageRef = ref(
        storage,
        `tests/pdfs/${Date.now()}-${newTest.pdfFile.name}`
      );

      await uploadBytes(storageRef, newTest.pdfFile);
      const pdfUrl = await getDownloadURL(storageRef);

      // Save metadata to Firestore
      await addDoc(collection(db, 'tests'), {
        title: newTest.title,
        subject: newTest.subject,
        pdfUrl,
        isActive: true,
        createdAt: serverTimestamp()
      });

      setIsModalOpen(false);
      setNewTest({ title: '', subject: '', pdfFile: null });

    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  /* ---------------- DELETE TEST ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this test?')) return;
    await deleteDoc(collection(db, 'tests').doc?.(id));
  };

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Tests</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-[#0b2913] text-white rounded-xl flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Test
        </button>
      </div>

      {/* Tests Table */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="p-4 text-left">Title</th>
              <th className="p-4 text-left">Subject</th>
              <th className="p-4 text-left">Added</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tests.map(test => (
              <tr key={test.id} className="hover:bg-gray-50">
                <td className="p-4 font-medium">{test.title}</td>
                <td className="p-4">{test.subject}</td>
                <td className="p-4 text-sm text-gray-400 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {test.createdAt?.toDate().toLocaleDateString()}
                </td>
                <td className="p-4 text-right space-x-2">
                  <a
                    href={test.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 hover:bg-gray-100 rounded inline-block"
                  >
                    <Eye className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => handleDelete(test.id)}
                    className="p-2 hover:bg-red-50 text-red-500 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {tests.length === 0 && (
          <div className="p-10 text-center text-gray-500">
            <FileText className="w-10 h-10 mx-auto mb-3 text-gray-300" />
            No tests uploaded yet.
          </div>
        )}
      </div>

      {/* ADD TEST MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative bg-white rounded-2xl p-6 w-full max-w-md z-10">
            <h2 className="text-lg font-bold mb-4">Add Test PDF</h2>

            <form onSubmit={handleAddTest} className="space-y-4">
              <input
                required
                placeholder="Test Title"
                className="w-full p-3 border rounded-xl"
                value={newTest.title}
                onChange={e => setNewTest({ ...newTest, title: e.target.value })}
              />

              <input
                required
                placeholder="Subject"
                className="w-full p-3 border rounded-xl"
                value={newTest.subject}
                onChange={e => setNewTest({ ...newTest, subject: e.target.value })}
              />

              <input
                type="file"
                accept="application/pdf"
                required
                onChange={e => setNewTest({ ...newTest, pdfFile: e.target.files[0] })}
              />

              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-[#0b2913] text-white py-3 rounded-xl"
              >
                {uploading ? 'Uploading...' : 'Upload Test PDF'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Test;
