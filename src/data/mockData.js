// Mock data for the application

// Buildings
export const buildings = [
  {
    id: "1HDAB",
    name: "High-Density Admin Block A",
    location: "Central Campus",
    projectManager: "Emily Johnson",
    contactEngineer: "Michael Chen",
    startDate: "2025-01-15",
    estimatedCompletion: "2026-03-30",
    status: "In Progress",
    engineerEmails: [
      "michael.chen@example.com",
      "sarah.patel@example.com",
      "david.rodriguez@example.com",
      "lisa.wong@example.com"
    ],
    description: "A modern administrative building with advanced energy efficiency."
  },
  {
    id: "1HDCD",
    name: "High-Density Admin Block C & D",
    location: "Central Campus",
    projectManager: "Robert Williams",
    contactEngineer: "Sarah Patel",
    startDate: "2024-11-05",
    estimatedCompletion: "2026-05-20",
    status: "In Progress",
    engineerEmails: [
      "sarah.patel@example.com",
      "james.wilson@example.com",
      "anna.garcia@example.com"
    ],
    description: "Twin administrative blocks with shared facilities and green spaces."
  },
  {
    id: "1HNX",
    name: "High-Rise North Extension",
    location: "North Campus",
    projectManager: "Jennifer Lee",
    contactEngineer: "David Rodriguez",
    startDate: "2025-02-10",
    estimatedCompletion: "2026-01-15",
    status: "Planning",
    engineerEmails: [
      "david.rodriguez@example.com",
      "michelle.taylor@example.com",
      "kevin.brown@example.com"
    ],
    description: "Extension of existing high-rise building with new office spaces."
  },
  {
    id: "1HQA",
    name: "Headquarters Annex A",
    location: "Main Campus",
    projectManager: "Thomas Anderson",
    contactEngineer: "Lisa Wong",
    startDate: "2025-03-20",
    estimatedCompletion: "2026-06-10",
    status: "Planning",
    engineerEmails: [
      "lisa.wong@example.com",
      "ryan.martinez@example.com",
      "sophia.kim@example.com"
    ],
    description: "Annex building for additional headquarters capacity."
  },
  {
    id: "1HQB",
    name: "Headquarters Annex B",
    location: "Main Campus",
    projectManager: "Emily Johnson",
    contactEngineer: "Michael Chen",
    startDate: "2025-04-01",
    estimatedCompletion: "2026-07-15",
    status: "Planning",
    engineerEmails: [
      "michael.chen@example.com",
      "sarah.patel@example.com"
    ],
    description: "Second annex building for headquarters, focusing on collaborative spaces."
  },
  {
    id: "1HXA",
    name: "High-Tech X-Wing A",
    location: "Innovation Park",
    projectManager: "Robert Williams",
    contactEngineer: "Sarah Patel",
    startDate: "2025-05-10",
    estimatedCompletion: "2026-08-20",
    status: "In Progress",
    engineerEmails: [
      "sarah.patel@example.com",
      "james.wilson@example.com"
    ],
    description: "Cutting-edge research facility with specialized labs."
  },
  {
    id: "1HVL",
    name: "High-Value Logistics",
    location: "North Campus",
    projectManager: "Jennifer Lee",
    contactEngineer: "David Rodriguez",
    startDate: "2025-06-01",
    estimatedCompletion: "2026-09-30",
    status: "In Progress",
    engineerEmails: [
      "david.rodriguez@example.com",
      "michelle.taylor@example.com"
    ],
    description: "Logistics hub with advanced automation and storage solutions."
  },
  {
    id: "1HVD",
    name: "High-Value Data Center",
    location: "South Campus",
    projectManager: "Thomas Anderson",
    contactEngineer: "Lisa Wong",
    startDate: "2025-07-10",
    estimatedCompletion: "2026-10-25",
    status: "Planning",
    engineerEmails: [
      "lisa.wong@example.com",
      "ryan.martinez@example.com"
    ],
    description: "Secure data center with high-performance computing infrastructure."
  },
  {
    id: "2HDAB",
    name: "High-Density Admin Block B",
    location: "Central Campus",
    projectManager: "Emily Johnson",
    contactEngineer: "Michael Chen",
    startDate: "2025-08-01",
    estimatedCompletion: "2026-11-30",
    status: "Planning",
    engineerEmails: [
      "michael.chen@example.com",
      "sarah.patel@example.com"
    ],
    description: "Second phase of the administrative block development."
  },
  {
    id: "2HDCD",
    name: "High-Density Admin Block E & F",
    location: "Central Campus",
    projectManager: "Robert Williams",
    contactEngineer: "Sarah Patel",
    startDate: "25-09-01",
    estimatedCompletion: "2027-01-15",
    status: "Planning",
    engineerEmails: [
      "sarah.patel@example.com",
      "james.wilson@example.com"
    ],
    description: "Expansion of the administrative blocks with new facilities."
  },
  {
    id: "2HNX",
    name: "High-Rise South Extension",
    location: "South Campus",
    projectManager: "Jennifer Lee",
    contactEngineer: "David Rodriguez",
    startDate: "2025-10-01",
    estimatedCompletion: "2027-02-28",
    status: "Planning",
    engineerEmails: [
      "david.rodriguez@example.com",
      "michelle.taylor@example.com"
    ],
    description: "Extension of existing high-rise building in the south sector."
  },
  {
    id: "2HQC",
    name: "Headquarters Annex C",
    location: "Main Campus",
    projectManager: "Thomas Anderson",
    contactEngineer: "Lisa Wong",
    startDate: "2025-11-01",
    estimatedCompletion: "2027-03-30",
    status: "Planning",
    engineerEmails: [
      "lisa.wong@example.com",
      "ryan.martinez@example.com"
    ],
    description: "Third annex building for headquarters, focusing on innovation labs."
  }
];

// Engineers
export const engineers = [
  {
    id: 1,
    name: "Mohammed Tharwat",
    role: "Project Surveyor",
    email: "mohammed.tharwat@example.com",
    phone: "+1 (555) 111-2222",
    team: "Team 1",
    specialization: "Site Surveying",
    certifications: ["LS", "GISP"],
    projects: ["1HDAB", "1HVL"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Mert Guzel",
    role: "Senior Surveyor",
    email: "mert.guzel@example.com",
    phone: "+1 (555) 111-3333",
    team: "Team 2",
    specialization: "Topographic Survey",
    certifications: ["LS", "RPLS"],
    projects: ["1HDCD", "1HXA"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    id: 3,
    name: "Felipe Manrique",
    role: "Senior Surveyor",
    email: "felipe.manrique@example.com",
    phone: "+1 (555) 111-4444",
    team: "Team 3",
    specialization: "Construction Layout",
    certifications: ["LS", "CFedS"],
    projects: ["1HNX", "1HQA"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    id: 4,
    name: "Mikel Escudero",
    role: "Senior Surveyor",
    email: "mikel.escudero@example.com",
    phone: "+1 (555) 111-5555",
    team: "Team 1",
    specialization: "Boundary Survey",
    certifications: ["LS", "PLS"],
    projects: ["1HQB", "1HVD"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    id: 5,
    name: "Olaniyi Ogunmola",
    role: "Surveyor",
    email: "olaniyi.ogunmola@example.com",
    phone: "+1 (555) 111-6666",
    team: "Team 2",
    specialization: "ALTA/NSPS Survey",
    certifications: ["LSIT"],
    projects: ["2HDAB"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    id: 6,
    name: "Emmanuel Mohammed",
    role: "Surveyor",
    email: "emmanuel.mohammed@example.com",
    phone: "+1 (555) 111-7777",
    team: "Team 3",
    specialization: "Hydrographic Survey",
    certifications: ["LSIT"],
    projects: ["2HDCD"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/6.jpg"
  },
  {
    id: 7,
    name: "Faisal Salaam",
    role: "Surveyor",
    email: "faisal.salaam@example.com",
    phone: "+1 (555) 111-8888",
    team: "Team 1",
    specialization: "Geodetic Survey",
    certifications: ["LSIT"],
    projects: ["2HNX"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/7.jpg"
  },
  {
    id: 8,
    name: "Lawrence Olagunju",
    role: "Surveyor",
    email: "lawrence.olagunju@example.com",
    phone: "+1 (555) 111-9999",
    team: "Team 2",
    specialization: "Photogrammetry",
    certifications: ["LSIT"],
    projects: ["2HQC"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/8.jpg"
  },
  {
    id: 9,
    name: "Mateusz Romaniewicz",
    role: "Surveyor",
    email: "mateusz.romaniewicz@example.com",
    phone: "+1 (555) 222-1111",
    team: "Team 3",
    specialization: "UAV Surveying",
    certifications: ["LSIT"],
    projects: ["1HDAB"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/9.jpg"
  },
  {
    id: 10,
    name: "Chris Hourihane",
    role: "Assistant",
    email: "chris.hourihane@example.com",
    phone: "+1 (555) 222-2222",
    team: "Team 1",
    specialization: "Data Entry",
    certifications: [],
    projects: ["1HDCD"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/10.jpg"
  },
  {
    id: 11,
    name: "Jack Lloyd",
    role: "Assistant",
    email: "jack.lloyd@example.com",
    phone: "+1 (555) 222-3333",
    team: "Team 2",
    specialization: "Equipment Maintenance",
    certifications: [],
    projects: ["1HNX"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    id: 12,
    name: "Richard Green",
    role: "Assistant",
    email: "richard.green@example.com",
    phone: "+1 (555) 222-4444",
    team: "Team 3",
    specialization: "Field Support",
    certifications: [],
    projects: ["1HQA"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/12.jpg"
  },
  {
    id: 13,
    name: "Nicolas Silveira",
    role: "Assistant",
    email: "nicolas.silveira@example.com",
    phone: "+1 (555) 222-5555",
    team: "Team 1",
    specialization: "CAD Drafting",
    certifications: [],
    projects: ["1HQB"],
    availability: "Full-time",
    photo: "https://randomuser.me/api/portraits/men/13.jpg"
  }
];

// Teams
export const teams = [
  { id: "Team 1", name: "Team 1", lead: "Mohammed Tharwat", members: 8 },
  { id: "Team 2", name: "Team 2", lead: "Mert Guzel", members: 7 },
  { id: "Team 3", name: "Team 3", lead: "Felipe Manrique", members: 6 },
  { id: "Team 4", name: "Team 4", lead: "James Wilson", members: 5 },
  { id: "Team 5", name: "Team 5", lead: "Ryan Martinez", members: 7 },
  { id: "External", name: "External Engineers", lead: "Various", members: 12 }
];

// Initial tasks
export const initialTasks = [
  {
    id: "T001",
    building: "1HVL",
    description: "Foundation inspection for east wing",
    taskType: "Pre Pour",
    pourId: "P001",
    responsibleEngineer: "Mohammed Tharwat",
    teamAssignment: "Team 1",
    scheduledDate: "2025-09-07",
    status: "Scheduled",
    isScheduled: true,
    createdAt: "2025-08-15"
  },
  {
    id: "T002",
    building: "1HDCD",
    description: "Structural steel verification",
    taskType: "Control Points",
    responsibleEngineer: "Mert Guzel",
    teamAssignment: "Team 2",
    scheduledDate: "2025-09-12",
    status: "In Progress",
    isScheduled: true,
    createdAt: "2025-08-20"
  },
  {
    id: "T003",
    building: "1HNX",
    description: "Concrete curing assessment",
    taskType: "Post Pour",
    pourId: "P045",
    responsibleEngineer: "Felipe Manrique",
    teamAssignment: "Team 3",
    scheduledDate: "2025-09-15",
    status: "Scheduled",
    isScheduled: true,
    createdAt: "2025-08-25"
  },
  {
    id: "T004",
    building: "1HVL",
    description: "Emergency structural assessment after minor seismic activity",
    taskType: "Other",
    responsibleEngineer: "Mohammed Tharwat",
    teamAssignment: "Team 1",
    scheduledDate: null, // Unscheduled task
    status: "In Progress",
    isScheduled: false,
    createdAt: "2025-09-04"
  },
  {
    id: "T005",
    building: "1HQA",
    description: "Preliminary site inspection",
    taskType: "Control Points",
    responsibleEngineer: "Mikel Escudero",
    teamAssignment: "Team 1",
    scheduledDate: "2025-09-20",
    status: "Scheduled",
    isScheduled: true,
    createdAt: "2025-08-30"
  },
  {
    id: "T006",
    building: "1HQB",
    description: "Review architectural drawings",
    taskType: "Other",
    responsibleEngineer: "Olaniyi Ogunmola",
    teamAssignment: "Team 2",
    scheduledDate: "2025-09-22",
    status: "Scheduled",
    isScheduled: true,
    createdAt: "2025-09-01"
  },
  {
    id: "T007",
    building: "1HXA",
    description: "MEP system check",
    taskType: "Control Points",
    responsibleEngineer: "Emmanuel Mohammed",
    teamAssignment: "Team 3",
    scheduledDate: "2025-09-25",
    status: "In Progress",
    isScheduled: true,
    createdAt: "2025-09-02"
  },
  {
    id: "T008",
    building: "1HVD",
    description: "Final site cleanup",
    taskType: "Other",
    responsibleEngineer: "Faisal Salaam",
    teamAssignment: "Team 1",
    scheduledDate: "2025-09-28",
    status: "Scheduled",
    isScheduled: true,
    createdAt: "2025-09-03"
  },
  {
    id: "T009",
    building: "2HDAB",
    description: "Initial ground breaking ceremony setup",
    taskType: "Other",
    responsibleEngineer: "Lawrence Olagunju",
    teamAssignment: "Team 2",
    scheduledDate: null, // Unscheduled task
    status: "Scheduled",
    isScheduled: false,
    createdAt: "2025-09-05"
  },
  {
    id: "T010",
    building: "2HDCD",
    description: "Material delivery coordination",
    taskType: "Other",
    responsibleEngineer: "Mateusz Romaniewicz",
    teamAssignment: "Team 3",
    scheduledDate: "2025-10-01",
    status: "Scheduled",
    isScheduled: true,
    createdAt: "2025-09-06"
  }
];