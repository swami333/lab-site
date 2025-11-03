export interface HealthPackage {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  testsIncluded: string[];
  isOffer?: boolean;
}

export interface Test {
  id: string;
  name: string;
  category: string;
  price: number;
  machine?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
}

export interface Machine {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface ContactCenter {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl: string;
}

export interface Report {
    id:string;
    testName: string;
    collectedDate: string;
    reportedDate: string;
    status: 'Released' | 'Pending';
    results?: { 
        parameter: string; 
        result: string; 
        unit: string;
        range: string; 
        flag: 'Normal' | 'Low' | 'High';
    }[];
}

export interface Patient {
    id: string;
    name: string;
    age: number;
    sex: 'Male' | 'Female';
    password?: string; // In a real app, this would be a hash
    reportIds: string[];
}