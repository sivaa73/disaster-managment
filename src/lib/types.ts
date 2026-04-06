export type Role = 'Citizen' | 'Volunteer' | 'Official' | 'NGO' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export type ResourceType = 'Food' | 'Water' | 'Medicine' | 'Shelter';

export interface Resource {
  id: string;
  warehouseId: string;
  type: ResourceType;
  quantity: number;
  unit: string;
}

export interface LocationPoint {
  lat: number;
  lng: number;
}

export type VerificationStatus = 'Pending' | 'AI_Verified' | 'Human_Verified' | 'Rejected';

export interface DisasterReport {
  id: string;
  reporterId: string;
  location: LocationPoint;
  description: string;
  mediaUrls?: string[];
  status: VerificationStatus;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  createdAt: string;
}

export interface AidRequest {
  id: string;
  citizenId: string;
  requestType: string;
  location: LocationPoint;
  status: 'Open' | 'Assigned' | 'In_Transit' | 'Fulfilled';
  priorityScore: number;
  createdAt: string;
}

export interface Infrastructure {
  id: string;
  type: 'Hospital' | 'Shelter' | 'Warehouse';
  name: string;
  location: LocationPoint;
  capacity?: number;
  currentOccupancy?: number;
}
