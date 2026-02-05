export interface GroceryStore {
  id: string;
  name: string;
  address: string;
  distance: number; // in miles
  location: {
    lat: number;
    lng: number;
  };
  rating?: number;
  isOpenNow?: boolean;
  openingHours?: {
    weekdayText?: string[];
  };
  phoneNumber?: string;
  types: string[];
  coverageScore?: number;
  coveredDepartments?: string[];
  placeId: string;
}

export interface StoreSearchParams {
  latitude: number;
  longitude: number;
  radius: number; // in meters
  type?: string;
  openNow?: boolean;
}

export interface DepartmentCoverage {
  department: string;
  items: string[];
}
