import React, { useEffect, useState } from "react";
import {
  collection,
  doc,
  getDocs,
  setDoc
} from "firebase/firestore";
import { db } from "../../firebase/firebase"; 

const StudyMaterial = () => {
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);

  const [moduleId, setModuleId] = useState("");
  const [lessonId, setLessonId] = useState("");

  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");

  /* ---------------- FETCH MODULES ---------------- */
  useEffect(() => {
    const fetchModules = async () => {
      const snap = await getDocs(collection(db, "modules"));
      setModules(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchModules();
  }, []);

  /* ---------------- FETCH LESSONS ---------------- */
  useEffect(() => {
    if (!moduleId) return;

    const fetchLessons = async () => {
      const snap = await getDocs(
        collection(db, "modules", moduleId, "lessons")
      );
      setLessons(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };

    fetchLessons();
  }, [moduleId]);

  /* ---------------- SAVE CONTENT ---------------- */
  const handleSave = async () => {
    if (!moduleId || !lessonId) {
      alert("Select module and lesson");
      return;
    }

    const contentRef = doc(
      db,
      "modules",
      moduleId,
      "lessons",
      lessonId,
      "content",
      "main"
    );

    const payload = {};

    if (youtubeUrl) {
      payload.video1 = {
        type: "video",
        youtubeUrl
      };
    }

    if (pdfUrl) {
      payload.pdf1 = {
        type: "pdf",
        pdfUrl
      };
    }

    if (Object.keys(payload).length === 0) {
      alert("Add at least one content");
      return;
    }

    await setDoc(contentRef, payload, { merge: true });

    alert("Study material saved successfully");

    setYoutubeUrl("");
    setPdfUrl("");
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Study Material (Admin)
      </h1>

      {/* MODULE SELECT */}
      <select
        className="w-full border p-3 rounded"
        value={moduleId}
        onChange={e => {
          setModuleId(e.target.value);
          setLessonId("");
        }}
      >
        <option value="">Select Module</option>
        {modules.map(m => (
          <option key={m.id} value={m.id}>
            {m.title}
          </option>
        ))}
      </select>

      {/* LESSON SELECT */}
      {moduleId && (
        <select
          className="w-full border p-3 rounded"
          value={lessonId}
          onChange={e => setLessonId(e.target.value)}
        >
          <option value="">Select Lesson</option>
          {lessons.map(l => (
            <option key={l.id} value={l.id}>
              {l.title}
            </option>
          ))}
        </select>
      )}

      {/* YOUTUBE INPUT */}
      <input
        className="w-full border p-3 rounded"
        placeholder="YouTube Video URL"
        value={youtubeUrl}
        onChange={e => setYoutubeUrl(e.target.value)}
      />

      {/* PDF INPUT */}
      <input
        className="w-full border p-3 rounded"
        placeholder="PDF URL"
        value={pdfUrl}
        onChange={e => setPdfUrl(e.target.value)}
      />

      {/* SAVE BUTTON */}
      <button
        onClick={handleSave}
        className="w-full bg-[#0b2913] text-white py-3 rounded font-semibold"
      >
        Save Study Material
      </button>
    </div>
  );
};

export default StudyMaterial;
