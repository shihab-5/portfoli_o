'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ExperienceForm({ id }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    company_name: '',
    company_url: '',
    designation: '',
    description: '',
    start_date: '',
    end_date: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id && id !== 'new') {
      fetchExperience();
    }
  }, [id]);

  const fetchExperience = async () => {
    try {
      const res = await fetch(`/api/experience/${id}`);
      if (res.ok) {
        const data = await res.json();
        setFormData(data.data);
      }
    } catch (err) {
      setError('Failed to load experience');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const method = id === 'new' ? 'POST' : 'PUT';
      const url = id === 'new' ? '/api/experience' : `/api/experience/${id}`;
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        router.push('/admin');
      } else {
        setError(data.error || 'Failed to save');
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this?')) return;
    
    try {
      const res = await fetch(`/api/experience/${id}`, { method: 'DELETE' });
      if (res.ok) {
        router.push('/admin');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#005461] text-white p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">{id === 'new' ? 'Add' : 'Edit'} Experience</h1>
          <Link href="/admin" className="bg-[#3BC1A8] px-4 py-2 rounded hover:bg-[#3BC1A8]/80">
            Back
          </Link>
        </div>

        {error && <div className="bg-red-500 p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="bg-[#0C7779]/60 p-6 rounded-lg space-y-4">
          <div>
            <label className="block mb-2">Company Name *</label>
            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
              className="w-full bg-[#005461] border border-[#3BC1A8] rounded px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block mb-2">Company URL</label>
            <input
              type="url"
              name="company_url"
              value={formData.company_url}
              onChange={handleChange}
              className="w-full bg-[#005461] border border-[#3BC1A8] rounded px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block mb-2">Designation *</label>
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              required
              className="w-full bg-[#005461] border border-[#3BC1A8] rounded px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full bg-[#005461] border border-[#3BC1A8] rounded px-3 py-2 text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Start Date</label>
              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                className="w-full bg-[#005461] border border-[#3BC1A8] rounded px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block mb-2">End Date</label>
              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                className="w-full bg-[#005461] border border-[#3BC1A8] rounded px-3 py-2 text-white"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#F63049] px-6 py-2 rounded hover:bg-[#F63049]/80 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            {id !== 'new' && (
              <button
                type="button"
                onClick={handleDelete}
                className="bg-red-600 px-6 py-2 rounded hover:bg-red-700"
              >
                Delete
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
