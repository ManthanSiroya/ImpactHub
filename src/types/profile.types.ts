export interface EditableProfile {
  name: string;
  email: string;
  phoneNumber: string;
}

export interface ProfileContextValue {
  profile: EditableProfile;
  updateProfile: (profile: EditableProfile) => boolean;
}
