import { create } from 'zustand';
import { mockUsers } from '../data/mockData';

interface EditableProfile {
  name: string;
  email: string;
  phoneNumber: string;
}

interface ProfileStore {
  profile: EditableProfile;
  updateProfile: (profile: EditableProfile) => void;
}

const currentUser = mockUsers[0];

export const useProfileStore = create<ProfileStore>((set) => ({
  profile: {
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    phoneNumber: currentUser?.phoneNumber ?? ''
  },
  updateProfile: (profile) => set({ profile })
}));
