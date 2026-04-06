import { create } from 'zustand';
import { DisasterReport, AidRequest, Resource, User, Infrastructure } from '../lib/types';

interface DisasterState {
    currentUser: User | null;
    reports: DisasterReport[];
    aidRequests: AidRequest[];
    resources: Resource[];
    infrastructure: Infrastructure[];

    // Actions
    setCurrentUser: (user: User | null) => void;
    addReport: (report: DisasterReport) => void;
    updateReportStatus: (id: string, status: DisasterReport['status']) => void;
    addAidRequest: (request: AidRequest) => void;
    updateAidRequestStatus: (id: string, status: AidRequest['status']) => void;
    setInfrastructure: (data: Infrastructure[]) => void;
}

// Mock Data for initial design
const MOCK_USER: User = {
    id: 'u-1',
    name: 'Admin Official',
    email: 'admin@gov.in',
    role: 'Official',
};

export const useDisasterStore = create<DisasterState>((set) => ({
    currentUser: MOCK_USER,
    reports: [
        {
            id: 'rep-1',
            reporterId: 'c-1',
            location: { lat: 28.6139, lng: 77.2090 },
            description: 'Severe flooding reported downtown.',
            status: 'Human_Verified',
            severity: 'Critical',
            createdAt: '2023-10-27T10:00:00.000Z',
        },
        {
            id: 'rep-2',
            reporterId: 'c-2',
            location: { lat: 28.5355, lng: 77.3910 },
            description: 'Building collapse after earthquake.',
            status: 'AI_Verified',
            severity: 'High',
            createdAt: '2023-10-27T10:30:00.000Z',
        }
    ],
    aidRequests: [],
    resources: [],
    infrastructure: [
        {
            id: 'inf-1',
            type: 'Hospital',
            name: 'City General Hospital',
            location: { lat: 28.6219, lng: 77.2140 },
            capacity: 500,
            currentOccupancy: 450,
        },
        {
            id: 'inf-2',
            type: 'Shelter',
            name: 'Community Relief Center',
            location: { lat: 28.6100, lng: 77.2200 },
            capacity: 1000,
            currentOccupancy: 200,
        }
    ],

    setCurrentUser: (user) => set({ currentUser: user }),
    addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
    updateReportStatus: (id, status) => set((state) => ({
        reports: state.reports.map((r) => r.id === id ? { ...r, status } : r)
    })),
    addAidRequest: (request) => set((state) => ({ aidRequests: [request, ...state.aidRequests] })),
    updateAidRequestStatus: (id, status) => set((state) => ({
        aidRequests: state.aidRequests.map((r) => r.id === id ? { ...r, status } : r)
    })),
    setInfrastructure: (data) => set({ infrastructure: data })
}));
