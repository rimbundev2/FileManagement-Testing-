export type StorageZone = {
  id: string;
  name: string;
  location: string;
  description: string;
  occupancy: number;
  capacity: number;
  barcodePrefix: string;
};

export type StorageSpace = {
  id: string;
  zoneId: string;
  barcode: string;
  rack: string;
  shelf: string;
  size: "File" | "Box" | "Archive";
  status: "Available" | "Reserved" | "Occupied" | "Audit Hold";
  assignedTo?: string;
  dueBack?: string;
};

export type FileRecord = {
  id: string;
  barcode: string;
  title: string;
  clientName: string;
  owner: string;
  department: string;
  spaceId: string;
  retentionUntil: string;
  status: "Stored" | "Requested" | "Ready For Pickup";
  lastMovement: string;
  boxes: number;
};

export type BookingRequest = {
  id: string;
  requester: string;
  department: string;
  requestedOn: string;
  preferredZone: string;
  fileCount: number;
  purpose: string;
  status: "Pending" | "Approved" | "Awaiting Intake";
};

export type ActivityItem = {
  id: string;
  timestamp: string;
  type: "Scan In" | "Scan Out" | "Booking" | "Return";
  barcode: string;
  description: string;
  operator: string;
};

export const storageZones: StorageZone[] = [
  {
    id: "zone-a",
    name: "Zone A",
    location: "Level 1 Archive Room",
    description: "Fast access shelves for active client files that move often.",
    occupancy: 82,
    capacity: 120,
    barcodePrefix: "A"
  },
  {
    id: "zone-b",
    name: "Zone B",
    location: "Level 2 Compactus",
    description: "Standard box storage for most departments and project archives.",
    occupancy: 164,
    capacity: 220,
    barcodePrefix: "B"
  },
  {
    id: "zone-c",
    name: "Zone C",
    location: "Offsite Annex",
    description: "Long retention archive with scheduled weekly retrieval trips.",
    occupancy: 241,
    capacity: 320,
    barcodePrefix: "C"
  }
];

export const storageSpaces: StorageSpace[] = [
  {
    id: "space-a-01",
    zoneId: "zone-a",
    barcode: "A-R01-S01",
    rack: "Rack 01",
    shelf: "Shelf 01",
    size: "File",
    status: "Occupied",
    assignedTo: "Claims 2024 active cabinet",
    dueBack: "12 Apr 2026"
  },
  {
    id: "space-a-02",
    zoneId: "zone-a",
    barcode: "A-R01-S02",
    rack: "Rack 01",
    shelf: "Shelf 02",
    size: "File",
    status: "Available"
  },
  {
    id: "space-a-03",
    zoneId: "zone-a",
    barcode: "A-R02-S04",
    rack: "Rack 02",
    shelf: "Shelf 04",
    size: "Box",
    status: "Reserved",
    assignedTo: "Board file intake batch",
    dueBack: "10 Apr 2026"
  },
  {
    id: "space-b-01",
    zoneId: "zone-b",
    barcode: "B-R04-S12",
    rack: "Rack 04",
    shelf: "Shelf 12",
    size: "Box",
    status: "Occupied",
    assignedTo: "Vendor contracts archive",
    dueBack: "30 Jun 2026"
  },
  {
    id: "space-b-02",
    zoneId: "zone-b",
    barcode: "B-R06-S03",
    rack: "Rack 06",
    shelf: "Shelf 03",
    size: "Archive",
    status: "Available"
  },
  {
    id: "space-b-03",
    zoneId: "zone-b",
    barcode: "B-R09-S05",
    rack: "Rack 09",
    shelf: "Shelf 05",
    size: "Box",
    status: "Audit Hold",
    assignedTo: "Board records legal hold",
    dueBack: "No release date"
  },
  {
    id: "space-c-01",
    zoneId: "zone-c",
    barcode: "C-R02-S08",
    rack: "Rack 02",
    shelf: "Shelf 08",
    size: "Archive",
    status: "Occupied",
    assignedTo: "Tax archive FY2018",
    dueBack: "04 Aug 2027"
  },
  {
    id: "space-c-02",
    zoneId: "zone-c",
    barcode: "C-R03-S01",
    rack: "Rack 03",
    shelf: "Shelf 01",
    size: "Archive",
    status: "Available"
  }
];

export const fileRecords: FileRecord[] = [
  {
    id: "record-001",
    barcode: "FILE-240031",
    title: "Maybank Vendor Agreements",
    clientName: "Maybank Shared Services",
    owner: "Farah",
    department: "Legal",
    spaceId: "space-b-01",
    retentionUntil: "31 Dec 2030",
    status: "Stored",
    lastMovement: "Scanned into Rack 04 Shelf 12 on 06 Apr 2026",
    boxes: 3
  },
  {
    id: "record-002",
    barcode: "FILE-240107",
    title: "Tax Evidence Bundle",
    clientName: "Mutiara Manufacturing",
    owner: "Zul",
    department: "Finance",
    spaceId: "space-c-01",
    retentionUntil: "30 Jun 2028",
    status: "Requested",
    lastMovement: "Requested for retrieval on 08 Apr 2026",
    boxes: 5
  },
  {
    id: "record-003",
    barcode: "FILE-240188",
    title: "Board Minutes 2019-2022",
    clientName: "Rimbun Capital",
    owner: "Nadia",
    department: "Corporate",
    spaceId: "space-b-03",
    retentionUntil: "Legal hold",
    status: "Stored",
    lastMovement: "Audit hold applied on 02 Apr 2026",
    boxes: 2
  },
  {
    id: "record-004",
    barcode: "FILE-240225",
    title: "Claims Supporting Files",
    clientName: "Amanah Trustees",
    owner: "Azim",
    department: "Operations",
    spaceId: "space-a-01",
    retentionUntil: "15 Sep 2027",
    status: "Ready For Pickup",
    lastMovement: "Prepared at dispatch desk on 08 Apr 2026",
    boxes: 1
  }
];

export const bookingRequests: BookingRequest[] = [
  {
    id: "booking-01",
    requester: "Nadia",
    department: "Corporate",
    requestedOn: "08 Apr 2026",
    preferredZone: "Zone A",
    fileCount: 12,
    purpose: "Quarterly board file intake",
    status: "Pending"
  },
  {
    id: "booking-02",
    requester: "Farah",
    department: "Legal",
    requestedOn: "07 Apr 2026",
    preferredZone: "Zone B",
    fileCount: 6,
    purpose: "Renewed contract box placement",
    status: "Approved"
  },
  {
    id: "booking-03",
    requester: "Ravi",
    department: "Finance",
    requestedOn: "07 Apr 2026",
    preferredZone: "Zone C",
    fileCount: 20,
    purpose: "Year-end offsite archive booking",
    status: "Awaiting Intake"
  }
];

export const activityFeed: ActivityItem[] = [
  {
    id: "activity-01",
    timestamp: "08 Apr 2026, 9:12 AM",
    type: "Scan Out",
    barcode: "FILE-240107",
    description: "Retrieval request confirmed for Mutiara Manufacturing tax archive.",
    operator: "Nurul"
  },
  {
    id: "activity-02",
    timestamp: "08 Apr 2026, 8:45 AM",
    type: "Booking",
    barcode: "A-R01-S02",
    description: "Shelf reserved for Corporate quarterly intake.",
    operator: "System"
  },
  {
    id: "activity-03",
    timestamp: "07 Apr 2026, 5:38 PM",
    type: "Scan In",
    barcode: "FILE-240031",
    description: "Vendor agreement boxes checked into Zone B.",
    operator: "Farah"
  },
  {
    id: "activity-04",
    timestamp: "07 Apr 2026, 4:22 PM",
    type: "Return",
    barcode: "FILE-240225",
    description: "Claims file returned to dispatch after review.",
    operator: "Azim"
  }
];
