# File Management Testing

Barcode-based file storage prototype for booking physical storage space, assigning rack and shelf barcodes, and tracking file movement.

## MVP focus

- Book space for incoming files or archive boxes
- Assign storage locations by zone, rack, and shelf barcode
- Search files by barcode or location
- View recent scan activity and retrieval requests

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Current structure

- `app/page.tsx`: standalone homepage for the prototype
- `components/BarcodeStoragePrototype.tsx`: main UI
- `data/fileStorage.ts`: mock records, spaces, zones, bookings, and activity feed

## Next build steps

- Add real barcode input handling
- Add database models for files, boxes, locations, and bookings
- Add check-in and check-out actions
- Add user roles for requesters and records staff
