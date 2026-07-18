// Mock data modeled 1:1 on the real entity schema in Rime's hosputal (Hospital Management) repo
// (Patient, Doctor, Appointment, Prescription, MedicationInventory, WorkOrder, SparePart,
// real Spring Boot + MySQL app, simulated here in JS since there's no live server to hit)

window.HOSPITAL_DATA = {
  doctors: [
    { doctorId: "DR-001", name: "Dr. Sarah Chen", specialization: "Cardiology", yearsOfExperience: 9, email: "sarah.chen@hospital.com" },
    { doctorId: "DR-002", name: "Dr. Amine Fassi", specialization: "General Practice", yearsOfExperience: 5, email: "amine.fassi@hospital.com" }
  ],
  patients: [
    { patientId: "PT-1001", name: "Leila Mansouri", dateOfBirth: "1990-04-12", bloodGroup: "O+", allergies: "Penicillin" },
    { patientId: "PT-1002", name: "Karim Idrissi", dateOfBirth: "1985-11-02", bloodGroup: "A-", allergies: "None known" }
  ],
  appointments: [
    { appointmentNumber: "APT-3001", patient: "Leila Mansouri", doctor: "Dr. Sarah Chen", date: "2026-07-20", time: "09:30", status: "SCHEDULED", reasonForVisit: "Follow-up ECG" },
    { appointmentNumber: "APT-3002", patient: "Karim Idrissi", doctor: "Dr. Amine Fassi", date: "2026-07-18", time: "14:00", status: "COMPLETED", reasonForVisit: "Annual check-up", diagnosis: "Healthy, routine bloodwork ordered" }
  ],
  prescriptions: [
    { prescriptionNumber: "RX-9001", patient: "Karim Idrissi", doctor: "Dr. Amine Fassi", medicationName: "Atorvastatin", dosage: "10mg", frequency: "once daily", duration: 30, status: "ACTIVE" }
  ],
  medicationInventory: [
    { medicationCode: "MED-01", medicationName: "Atorvastatin", currentStock: 240, reorderLevel: 50, unitPrice: 0.42 },
    { medicationCode: "MED-02", medicationName: "Amoxicillin", currentStock: 18, reorderLevel: 40, unitPrice: 0.15 },
    { medicationCode: "MED-03", medicationName: "Ibuprofen", currentStock: 500, reorderLevel: 100, unitPrice: 0.05 }
  ],
  workOrders: [
    { workOrderNumber: "WO-501", title: "MRI machine calibration", priority: "HIGH", status: "IN_PROGRESS", location: "Radiology, Floor 2", assignedTo: "Tech. Hassan Idrissi" },
    { workOrderNumber: "WO-502", title: "Replace ward lighting", priority: "LOW", status: "PENDING", location: "Ward B", assignedTo: "Unassigned" }
  ],
  spareParts: [
    { partCode: "SP-11", partName: "MRI coolant filter", stockQuantity: 3, reorderLevel: 2, category: "Radiology" },
    { partCode: "SP-12", partName: "LED ward light panel", stockQuantity: 22, reorderLevel: 10, category: "Facilities" }
  ]
};
