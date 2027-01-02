import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/sidebar/Sidebar';
import { Navbar } from '../components/navbar/Navbar';
import { useState } from 'react';
import type { EditableProfile, ProfileContextValue } from '../types/profile.types';
import { mockUsers, mockLocations } from '../data/mockData';

const PROFILE_STORAGE_KEY = 'impacthub-profile';

const isEditableProfile = (value: unknown): value is EditableProfile => {
  if (typeof value !== 'object' || value === null) return false;

  const profile = value as Record<string, unknown>;
  return typeof profile.name === 'string'
    && typeof profile.email === 'string'
    && typeof profile.phoneNumber === 'string';
};

const loadProfile = (fallback: EditableProfile): EditableProfile => {
  try {
    const storedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!storedProfile) return fallback;

    const parsedProfile: unknown = JSON.parse(storedProfile);
    if (!isEditableProfile(parsedProfile)) {
      throw new Error('Saved profile data is invalid.');
    }

    return parsedProfile;
  } catch (error) {
    console.error('Unable to load saved profile from local storage.', error);
    return fallback;
  }
};

export const MainLayout: React.FC = () => {
  const currentUser = mockUsers[0];
  const defaultProfile: EditableProfile = {
    name: currentUser.name,
    email: currentUser.email,
    phoneNumber: currentUser.phoneNumber ?? ''
  };
  const [profile, setProfile] = useState<EditableProfile>(() => loadProfile(defaultProfile));

  const updateProfile = (nextProfile: EditableProfile): boolean => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch (error) {
      console.error('Unable to save profile to local storage.', error);
      return false;
    }

    setProfile(nextProfile);
    return true;
  };

  const locationName = mockLocations.find(l => l.id === currentUser.locationId)?.name || 'Unknown';
  
  const currentUserProfile = {
    ...currentUser,
    ...profile,
    role: currentUser.role,
    location: `${locationName} - Dharavi region`
  };
  const location = useLocation();
  
  const getPageTitle = (path: string) => {
    switch(path) {
      case '/': return 'Impact Dashboard';
      case '/skill-matcher': return 'Skill Matcher';
      case '/needs-heat-map': return 'Needs Heat Map';
      case '/urgency-scoring': return 'Urgency Scoring';
      case '/data-pipeline': return 'Data Pipeline';
      case '/offline-field-app': return 'Offline Field App';
      case '/my-profile': return 'My Profile';
      default: return 'ImpactHub';
    }
  };

  return (
    <>
      <Sidebar userProfile={currentUserProfile} />
      <main className="main-content">
        <Navbar title={getPageTitle(location.pathname)} userProfile={currentUserProfile} />
        <Outlet context={{ profile, updateProfile } satisfies ProfileContextValue} />
      </main>
    </>
  );
};
