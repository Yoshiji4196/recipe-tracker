import React from 'react';
import { Profile } from '../types';
import { User, Plus, Settings } from 'lucide-react';

interface ProfileSelectorProps {
  profiles: Profile[];
  selectedProfileId: string;
  onProfileSelect: (profileId: string) => void;
  onAddProfile: () => void;
  onEditProfile: (profile: Profile) => void;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  profiles,
  selectedProfileId,
  onProfileSelect,
  onAddProfile,
  onEditProfile,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Profiles</h2>
      <div className="flex flex-wrap gap-3">
        {profiles.map((profile) => (
          <button
            key={profile.id}
            onClick={() => onProfileSelect(profile.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
              selectedProfileId === profile.id
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            }`}
          >
            <User size={16} />
            <span className="font-medium">{profile.name}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEditProfile(profile);
              }}
              className="ml-2 p-1 hover:bg-gray-100 rounded"
            >
              <Settings size={14} />
            </button>
          </button>
        ))}
        <button
          onClick={onAddProfile}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 text-gray-600 hover:text-gray-800 transition-all"
        >
          <Plus size={16} />
          <span>Add Profile</span>
        </button>
      </div>
    </div>
  );
};
