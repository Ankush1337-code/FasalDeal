import { DirectoryUserProfile, UserRole } from '../types';

export function resolveDirectoryProfile(params: {
  directoryProfiles: DirectoryUserProfile[];
  uid?: string;
  name: string;
  role: UserRole;
  location: string;
  vehicleLabel?: string;
}): DirectoryUserProfile {
  if (params.uid) {
    const byUid = params.directoryProfiles.find((p) => p.uid === params.uid);
    if (byUid) return byUid;
  }

  const normalizedName = params.name.trim().toLowerCase();
  const byNameAndRole = params.directoryProfiles.find(
    (p) => p.role === params.role && p.displayName.trim().toLowerCase() === normalizedName
  );
  if (byNameAndRole) return byNameAndRole;

  const slug = normalizedName.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'user';
  return {
    uid: params.uid || `demo-${params.role}-${slug}`,
    displayName: params.name.trim() || 'FasalDeal User',
    role: params.role,
    location: params.location.trim() || 'India',
    ...(params.vehicleLabel ? { vehicleLabel: params.vehicleLabel } : {}),
    isFirestore: false,
  };
}
