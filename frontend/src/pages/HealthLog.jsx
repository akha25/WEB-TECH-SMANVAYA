import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api';
import { localDateKey } from '../utils/localDate';
import { Save, Loader2 } from 'lucide-react';

const HealthLog = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: localDateKey(),
    steps: '',
    calories: '',
    weight: '',
    water: '',
    sleep: '',
    heartRate: '',
    mood: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const moods = [
    { id: 'great', emoji: '😄', label: 'Great' },
    { id: 'good', emoji: '🙂', label: 'Good' },
    { id: 'okay', emoji: '😐', label: 'Okay' },
    { id: 'bad', emoji: '😞', label: 'Bad' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setLoading(true);

    try {
      await axios.post('/health/log', formData);
      navigate('/dashboard', { state: { healthLogSaved: formData.date } });
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'We could not save your log. Your entries are still here. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10">
      <header>
        <h1 className="text-4xl font-syne font-extrabold mb-2">Log Your Vitals 📝</h1>
        <p className="text-textMuted font-medium">Choose a date and enter what you tracked. Blank fields keep their previously saved values.</p>
      </header>

      {error && <p role="alert" className="glass rounded-2xl border border-danger/40 p-4">{error}</p>}

      <form onSubmit={handleSubmit} aria-busy={loading} className="glass p-5 sm:p-8 md:p-12 rounded-[32px] grid md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="log-date" className="text-xs font-bold text-textMuted uppercase tracking-wider ml-1">Log Date</label>
          <input
            type="date"
            name="date"
            id="log-date"
            required
            className="glass bg-transparent px-5 py-4 rounded-2xl border-border focus:border-accent outline-none transition-colors"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        {[
          { label: 'Steps Taken', name: 'steps', type: 'number', placeholder: 'e.g. 8000', unit: 'steps' },
          { label: 'Calories Consumed', name: 'calories', type: 'number', placeholder: 'e.g. 2100', unit: 'kcal' },
          { label: 'Body Weight', name: 'weight', type: 'number', placeholder: 'e.g. 65.5', unit: 'kg' },
          { label: 'Water Intake', name: 'water', type: 'number', placeholder: 'e.g. 2.5', unit: 'L' },
          { label: 'Sleep Duration', name: 'sleep', type: 'number', placeholder: 'e.g. 7.5', unit: 'hours' },
          { label: 'Avg Heart Rate', name: 'heartRate', type: 'number', placeholder: 'e.g. 72', unit: 'bpm' },
        ].map((field) => (
          <div key={field.name} className="flex flex-col gap-2">
            <label htmlFor={field.name} className="text-xs font-bold text-textMuted uppercase tracking-wider ml-1">
              {field.label} ({field.unit})
            </label>
            <input
              type={field.type}
              name={field.name}
              id={field.name}
              min={field.name === 'weight' ? 0.01 : 0}
              max={field.name === 'sleep' ? 24 : undefined}
              step={['water', 'weight', 'sleep'].includes(field.name) ? 'any' : 1}
              placeholder={field.placeholder}
              className="glass bg-transparent px-5 py-4 rounded-2xl border-border focus:border-accent outline-none transition-colors"
              value={formData[field.name]}
              onChange={handleChange}
            />
          </div>
        ))}

        <div className="flex flex-col gap-4 md:col-span-2">
          <label className="text-xs font-bold text-textMuted uppercase tracking-wider ml-1">How are you feeling today?</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {moods.map((mood) => (
              <button
                key={mood.id}
                type="button"
                aria-pressed={formData.mood === mood.id}
                onClick={() => setFormData({ ...formData, mood: formData.mood === mood.id ? '' : mood.id })}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                  formData.mood === mood.id 
                    ? 'bg-accent/10 border-accent scale-105' 
                    : 'glass border-transparent grayscale hover:grayscale-0'
                }`}
              >
                <span className="text-3xl">{mood.emoji}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-textMuted">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="md:col-span-2 mt-4 bg-accent hover:scale-[1.01] active:scale-[0.99] transition-all py-5 rounded-2xl font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? <><Loader2 className="animate-spin" size={20} /> Saving...</> : <><Save size={20} /> Save Health Log</>}
        </button>
      </form>
    </div>
  );
};

export default HealthLog;
