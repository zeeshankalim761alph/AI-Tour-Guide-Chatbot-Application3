import React from 'react';
import { TripDetails, TRAVEL_TYPES, LANGUAGES } from '../types';
import { Input } from './Input';
import { Select } from './Select';
import { MapPin, Calendar, Users, Languages } from 'lucide-react';

interface TripFormProps {
  details: TripDetails;
  onChange: (details: TripDetails) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const TripForm: React.FC<TripFormProps> = ({ details, onChange, onSubmit, isLoading }) => {
  
  const handleChange = (field: keyof TripDetails, value: string | number) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 flex flex-col gap-6">
      <div className="flex items-center gap-2 mb-2">
        <MapPin className="text-teal-500" />
        <h2 className="text-xl font-bold text-slate-800">Plan Your Journey</h2>
      </div>

      <Input 
        label="Destination" 
        placeholder="e.g., Kyoto, Japan or Paris, France"
        value={details.destination}
        onChange={(e) => handleChange('destination', e.target.value)}
        disabled={isLoading}
      />

      <div className="grid grid-cols-2 gap-4">
        <Select 
          label="Travel Type"
          options={TRAVEL_TYPES}
          value={details.travelType}
          onChange={(e) => handleChange('travelType', e.target.value)}
          disabled={isLoading}
        />
        
        <div className="flex flex-col gap-1 w-full">
           <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Duration (Days)</label>
           <input 
             type="number" 
             min="1" 
             max="30"
             className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
             value={details.duration}
             onChange={(e) => handleChange('duration', parseInt(e.target.value) || 1)}
             disabled={isLoading}
           />
        </div>
      </div>

      <Select 
        label="Language"
        options={LANGUAGES}
        value={details.language}
        onChange={(e) => handleChange('language', e.target.value)}
        disabled={isLoading}
      />

      <button
        onClick={onSubmit}
        disabled={isLoading || !details.destination}
        className={`mt-2 w-full py-3 px-4 rounded-xl font-bold text-white shadow-md transition-all flex items-center justify-center gap-2
          ${isLoading || !details.destination 
            ? 'bg-slate-300 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 hover:shadow-lg transform hover:-translate-y-0.5'
          }`}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Planning...
          </>
        ) : (
          <>
            <MapPin size={18} />
            Plan My Trip
          </>
        )}
      </button>

      {/* Quick Picks for Testing */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <p className="text-xs text-slate-400 mb-2 font-semibold uppercase">Quick Destinations</p>
        <div className="flex flex-wrap gap-2">
            {['Tokyo', 'Rome', 'Bali'].map(city => (
                <button 
                    key={city}
                    onClick={() => handleChange('destination', city)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-full transition-colors"
                >
                    {city}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};