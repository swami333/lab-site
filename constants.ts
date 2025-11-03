import { HealthPackage, Test, Doctor, Machine, ContactCenter, Report, Patient } from './types';

export const HEALTH_PACKAGES: HealthPackage[] = [
  { id: 'hp1', name: 'Basic Wellness Checkup', price: 1499, originalPrice: 1999, testsIncluded: ['Complete Blood Count', 'Fasting Blood Sugar', 'Lipid Profile', 'Urine Routine'], isOffer: true },
  { id: 'hp2', name: 'Advanced Heart Health', price: 3499, testsIncluded: ['Lipid Profile', 'ECG', 'ECHO', 'TMT', 'Hs-CRP'] },
  { id: 'hp3', name: 'Comprehensive Diabetes Panel', price: 2999, testsIncluded: ['Fasting Blood Sugar', 'HbA1c', 'Creatinine', 'Microalbuminuria'] },
  { id: 'hp4', name: 'Full Body Checkup - Male', price: 5999, testsIncluded: ['All basic tests', 'Prostate-Specific Antigen (PSA)', 'Vitamin D & B12'] },
  { id: 'hp5', name: 'Full Body Checkup - Female', price: 6499, testsIncluded: ['All basic tests', 'Pap Smear', 'Mammography', 'Vitamin D & B12'] },
  { id: 'hp6', name: 'Fever Panel', price: 2200, testsIncluded: ['CBC', 'Dengue NS1', 'Malaria Antigen', 'Widal Test'] },
];

export const TESTS: Test[] = [
  { id: 't1', name: 'Complete Blood Count (CBC)', category: 'Hematology', price: 350, machine: 'Sysmex XN-1000' },
  { id: 't2', name: 'Fasting Blood Sugar (FBS)', category: 'Biochemistry', price: 150, machine: 'Roche Cobas 8000' },
  { id: 't3', name: 'Lipid Profile', category: 'Biochemistry', price: 800, machine: 'Roche Cobas 8000' },
  { id: 't4', name: 'Thyroid Function Test (TFT)', category: 'Hormones', price: 900, machine: 'Siemens Atellica' },
  { id: 't5', name: 'Vitamin D (25-Hydroxy)', category: 'Vitamins', price: 1500, machine: 'Roche Cobas e801' },
  { id: 't6', name: 'HbA1c (Glycated Hemoglobin)', category: 'Biochemistry', price: 600, machine: 'Bio-Rad D-100' },
  { id: 't7', name: 'RT-PCR for COVID-19', category: 'Microbiology', price: 500, machine: 'Thermo Fisher QuantStudio 5' },
  { id: 't8', name: 'Prostate-Specific Antigen (PSA)', category: 'Hormones', price: 850, machine: 'Siemens Atellica' },
  { id: 't9', name: 'Urine Routine & Microscopy', category: 'Clinical Pathology', price: 200 },
];

export const DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dr. Anjali Mehta', specialty: 'Chief Pathologist', imageUrl: 'https://picsum.photos/seed/doc1/400/400' },
  { id: 'd2', name: 'Dr. Rohan Sharma', specialty: 'Microbiologist', imageUrl: 'https://picsum.photos/seed/doc2/400/400' },
  { id: 'd3', name: 'Dr. Priya Desai', specialty: 'Biochemist', imageUrl: 'https://picsum.photos/seed/doc3/400/400' },
  { id: 'd4', name: 'Dr. Sameer Verma', specialty: 'Hematologist', imageUrl: 'https://picsum.photos/seed/doc4/400/400' },
];

export const MACHINES: Machine[] = [
  { id: 'm1', name: 'Roche Cobas 8000', description: 'A high-throughput modular analyzer for clinical chemistry and immunochemistry.', imageUrl: 'https://picsum.photos/seed/machine1/600/400' },
  { id: 'm2', name: 'Sysmex XN-1000', description: 'Advanced hematology analyzer providing CBC, differential, and reticulocyte parameters.', imageUrl: 'https://picsum.photos/seed/machine2/600/400' },
  { id: 'm3', name: 'Siemens Atellica Solution', description: 'Flexible, scalable, automation-ready immunoassay and clinical chemistry analyzers.', imageUrl: 'https://picsum.photos/seed/machine3/600/400' },
  { id: 'm4', name: 'Bio-Rad D-100', description: 'The gold standard for HbA1c testing, providing accurate results for diabetes management.', imageUrl: 'https://picsum.photos/seed/machine4/600/400' },
];

export const CONTACT_CENTERS: ContactCenter[] = [
    { id: 'c1', name: 'Pune Main Branch (Kothrud)', address: '123 Health St, Kothrud, Pune, Maharashtra 411038', phone: '+91 98765 43210', email: 'contact.kothrud@bluepearllabs.com', mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15134.195079366436!2d73.8001289!3d18.503487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf1f7b2735d9%3A0x867253586a11e4f4!2sKothrud%2C%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1628082156942!5m2!1sen!2sin' },
    { id: 'c2', name: 'Pune East Branch (Viman Nagar)', address: '456 Wellness Ave, Viman Nagar, Pune, Maharashtra 411014', phone: '+91 98765 43211', email: 'contact.viman@bluepearllabs.com', mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15130.34293144211!2d73.914394!3d18.547144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1409391c2a7%3A0x6b9338e21079315!2sViman%20Nagar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1628082218987!5m2!1sen!2sin' },
];

export const REPORTS: Report[] = [
    { 
      id: 'r1', testName: 'Complete Blood Count (CBC)', collectedDate: '2024-07-15 08:00 AM', reportedDate: '2024-07-15 04:30 PM', status: 'Released',
      results: [
        { parameter: 'Hemoglobin', result: '14.5', unit: 'g/dL', range: '13.5 - 17.5', flag: 'Normal' },
        { parameter: 'WBC Count', result: '7,500', unit: '/uL', range: '4,500 - 11,000', flag: 'Normal' },
        { parameter: 'Platelet Count', result: '250,000', unit: '/uL', range: '150,000 - 450,000', flag: 'Normal' }
      ]
    },
    { 
      id: 'r2', testName: 'Lipid Profile', collectedDate: '2024-07-15 08:00 AM', reportedDate: '2024-07-15 06:00 PM', status: 'Released',
      results: [
        { parameter: 'Total Cholesterol', result: '210', unit: 'mg/dL', range: '< 200', flag: 'High' },
        { parameter: 'Triglycerides', result: '120', unit: 'mg/dL', range: '< 150', flag: 'Normal' },
        { parameter: 'HDL Cholesterol', result: '38', unit: 'mg/dL', range: '> 40', flag: 'Low' },
        { parameter: 'LDL Cholesterol', result: '135', unit: 'mg/dL', range: '< 100', flag: 'High' },
      ]
    },
    { 
      id: 'r3', testName: 'Thyroid Function Test (TFT)', collectedDate: '2024-06-28 09:00 AM', reportedDate: '2024-06-28 05:00 PM', status: 'Released',
      results: [
        { parameter: 'TSH', result: '2.5', unit: 'mIU/L', range: '0.4 - 4.0', flag: 'Normal' },
        { parameter: 'Free T4', result: '1.2', unit: 'ng/dL', range: '0.8 - 1.8', flag: 'Normal' },
      ]
    },
    { id: 'r4', testName: 'Vitamin D (25-Hydroxy)', collectedDate: '2024-06-10 10:00 AM', reportedDate: '2024-06-12 11:00 AM', status: 'Pending' },
];


export const PATIENTS: Patient[] = [
    { id: 'PID-001', name: 'Ravi Kumar', age: 45, sex: 'Male', password: 'password123', reportIds: ['r1', 'r2', 'r4'] },
    { id: 'PID-002', name: 'Sunita Sharma', age: 38, sex: 'Female', password: 'password123', reportIds: ['r3'] },
];