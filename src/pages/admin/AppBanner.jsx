import React, { useEffect, useState } from 'react';
import {
  Upload,
  Trash2,
  Eye
} from 'lucide-react';

import {
  collection,
  addDoc,
  deleteDoc,
  doc,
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

const AppBanner = () => {

  const [banners, setBanners] = useState([]);
  const [uploading, setUploading] = useState(false);

  /* ---------------- FETCH BANNERS ---------------- */
  useEffect(() => {
    const q = query(
      collection(db, 'banners'),
      orderBy('createdAt', 'desc')
    );

    return onSnapshot(q, snap => {
      setBanners(
        snap.docs.map(d => ({
          id: d.id,
          ...d.data()
        }))
      );
    });
  }, []);

  /* ---------------- UPLOAD BANNER ---------------- */
  const handleUpload = async (file) => {
    if (!file) return;

    try {
      setUploading(true);

      const storageRef = ref(
        storage,
        `banners/${Date.now()}-${file.name}`
      );

      await uploadBytes(storageRef, file);
      const imageUrl = await getDownloadURL(storageRef);

      await addDoc(collection(db, 'banners'), {
        imageUrl,
        active: true,
        createdAt: serverTimestamp()
      });

    } catch (err) {
      console.error(err);
      alert('Banner upload failed');
    } finally {
      setUploading(false);
    }
  };

  /* ---------------- DELETE BANNER ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this banner?')) return;
    await deleteDoc(doc(db, 'banners', id));
  };

  return (
    <div className="space-y-6 animate-fade-in">

      <h1 className="text-3xl font-bold text-[#1e4d2b]">
        App Banner Management
      </h1>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
        <label className="border-dashed border-2 p-8 rounded-xl text-center cursor-pointer block hover:bg-gray-50">
          <Upload className="mx-auto mb-3 text-gray-400" />
          <p className="font-semibold">
            {uploading ? 'Uploading...' : 'Click to upload banner image'}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            JPG / PNG • Recommended: 16:9
          </p>

          <input
            type="file"
            accept="image/*"
            hidden
            disabled={uploading}
            onChange={e => handleUpload(e.target.files[0])}
          />
        </label>
      </div>

      {/* Banner List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {banners.map(banner => (
          <div
            key={banner.id}
            className="bg-white rounded-xl shadow-sm overflow-hidden border"
          >
            <img
              src={banner.imageUrl}
              alt="Banner"
              className="w-full h-40 object-cover"
            />

            <div className="flex justify-end p-3 space-x-2">
              <a
                href={banner.imageUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 hover:bg-gray-100 rounded"
              >
                <Eye className="w-4 h-4" />
              </a>

              <button
                onClick={() => handleDelete(banner.id)}
                className="p-2 hover:bg-red-50 text-red-500 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {banners.length === 0 && (
        <p className="text-gray-400">No banners uploaded yet.</p>
      )}

    </div>
  );
};

export default AppBanner;
