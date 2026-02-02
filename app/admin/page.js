'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPanel() {
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [expRes, eduRes] = await Promise.all([
        fetch('/api/experience'),
        fetch('/api/education')
      ]);
      
      if (expRes.ok) {
        const data = await expRes.json();
        setExperience(data.data || []);
      }
      if (eduRes.ok) {
        const data = await eduRes.json();
        setEducation(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#005461] text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Panel</h1>
          <Link href="/" className="bg-[#3BC1A8] px-4 py-2 rounded hover:bg-[#3BC1A8]/80">
            Back to Portfolio
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Experience Section */}
          <div className="bg-[#0C7779]/60 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Experience</h2>
              <Link href="/admin/experience/new" className="bg-[#F63049] px-3 py-1 rounded hover:bg-[#F63049]/80">
                Add +
              </Link>
            </div>
            {loading ? (
              <p>Loading...</p>
            ) : experience.length > 0 ? (
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id} className="bg-[#005461] p-3 rounded flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{exp.company_name}</p>
                      <p className="text-sm text-gray-300">{exp.designation}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/admin/experience/${exp.id}`} className="text-[#3BC1A8] hover:underline">
                        Edit
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No experience added yet.</p>
            )}
          </div>

          {/* Education Section */}
          <div className="bg-[#0C7779]/60 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Education</h2>
              <Link href="/admin/education/new" className="bg-[#F63049] px-3 py-1 rounded hover:bg-[#F63049]/80">
                Add +
              </Link>
            </div>
            {loading ? (
              <p>Loading...</p>
            ) : education.length > 0 ? (
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="bg-[#005461] p-3 rounded flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{edu.school_name}</p>
                      <p className="text-sm text-gray-300">{edu.degree}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/admin/education/${edu.id}`} className="text-[#3BC1A8] hover:underline">
                        Edit
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No education added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
