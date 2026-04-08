"use client";

import { useState } from "react";
import {
  activityFeed,
  bookingRequests,
  fileRecords,
  storageSpaces,
  storageZones
} from "@/data/fileStorage";

function statusPillClass(status: string) {
  if (status === "Available" || status === "Approved" || status === "Stored") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  if (status === "Reserved" || status === "Pending" || status === "Requested") {
    return "border-amber-200 bg-amber-50 text-amber-700";
  }

  if (status === "Ready For Pickup") {
    return "border-sky-200 bg-sky-50 text-sky-700";
  }

  if (status === "Audit Hold") {
    return "border-rose-200 bg-rose-50 text-rose-700";
  }

  return "border-slate-200 bg-slate-50 text-slate-700";
}

export function BarcodeStoragePrototype() {
  const [query, setQuery] = useState("");
  const [selectedZone, setSelectedZone] = useState("all");

  const normalizedQuery = query.trim().toLowerCase();
  const visibleSpaces = storageSpaces.filter((space) => {
    const matchesZone = selectedZone === "all" || space.zoneId === selectedZone;
    const matchesQuery =
      !normalizedQuery ||
      space.barcode.toLowerCase().includes(normalizedQuery) ||
      space.rack.toLowerCase().includes(normalizedQuery) ||
      space.shelf.toLowerCase().includes(normalizedQuery) ||
      (space.assignedTo ?? "").toLowerCase().includes(normalizedQuery);

    return matchesZone && matchesQuery;
  });

  const matchingRecords = fileRecords.filter((record) => {
    const relatedSpace = storageSpaces.find((space) => space.id === record.spaceId);
    const matchesZone = selectedZone === "all" || relatedSpace?.zoneId === selectedZone;

    if (!matchesZone) {
      return false;
    }

    return (
      !normalizedQuery ||
      record.barcode.toLowerCase().includes(normalizedQuery) ||
      record.title.toLowerCase().includes(normalizedQuery) ||
      record.clientName.toLowerCase().includes(normalizedQuery) ||
      record.owner.toLowerCase().includes(normalizedQuery)
    );
  });

  const featuredRecord = matchingRecords[0] ?? fileRecords[0];
  const featuredSpace =
    storageSpaces.find((space) => space.id === featuredRecord.spaceId) ?? storageSpaces[0];
  const availableSpaces = storageSpaces.filter((space) => space.status === "Available").length;
  const pendingBookings = bookingRequests.filter((item) => item.status === "Pending").length;
  const retrievalsToday = activityFeed.filter((item) => item.type === "Scan Out").length;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(13,148,136,0.18),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(180,83,9,0.16),_transparent_28%),linear-gradient(180deg,#f5efe2_0%,#f8faf8_44%,#edf6f3_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <section className="overflow-hidden rounded-[36px] border border-white/60 bg-white/80 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur">
          <div className="border-b border-slate-200/70 bg-[linear-gradient(135deg,#0f3b4c_0%,#145a6b_48%,#1f8a70_100%)] px-6 py-8 text-white sm:px-8 lg:px-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-100/90">
                  Barcode File Management
                </p>
                <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
                  A simple way to book storage space and trace physical files by barcode.
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-teal-50/90 sm:text-base">
                  Start with the physical workflow that matters most: users reserve space, operations
                  assigns a rack and shelf barcode, and every file movement is tracked with a scan.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[420px]">
                <div className="rounded-[24px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.18em] text-teal-100">Open spaces</p>
                  <p className="mt-3 text-3xl font-semibold">{availableSpaces}</p>
                </div>
                <div className="rounded-[24px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.18em] text-teal-100">Pending bookings</p>
                  <p className="mt-3 text-3xl font-semibold">{pendingBookings}</p>
                </div>
                <div className="rounded-[24px] border border-white/20 bg-white/10 px-4 py-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.18em] text-teal-100">Retrievals today</p>
                  <p className="mt-3 text-3xl font-semibold">{retrievalsToday}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-slate-200/70 bg-[#f7fbfb] px-6 py-6 sm:px-8 lg:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-800">
                  Quick scan lookup
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Search by file barcode, client, owner, rack, or shelf. This input is ready to
                  become the scanner entry point when we wire in real barcode devices.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 lg:max-w-2xl lg:flex-row">
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-600"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try FILE-240107 or B-R04-S12"
                  value={query}
                />
                <select
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-600"
                  onChange={(event) => setSelectedZone(event.target.value)}
                  value={selectedZone}
                >
                  <option value="all">All zones</option>
                  {storageZones.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {["FILE-240107", "FILE-240225", "A-R01-S02", "Board Minutes"].map((sample) => (
                <button
                  key={sample}
                  className="rounded-full border border-teal-200 bg-white px-3 py-2 text-xs font-semibold text-teal-800 transition hover:border-teal-500"
                  onClick={() => setQuery(sample)}
                  type="button"
                >
                  Scan sample: {sample}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 px-6 py-6 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Barcode result
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                    {featuredRecord.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    {featuredRecord.clientName} | Owner: {featuredRecord.owner} | {featuredRecord.department}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3 py-2 text-xs font-semibold ${statusPillClass(featuredRecord.status)}`}
                >
                  {featuredRecord.status}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] bg-[#f7faf9] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">File barcode</p>
                  <p className="mt-2 text-xl font-semibold">{featuredRecord.barcode}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {featuredRecord.boxes} box{featuredRecord.boxes === 1 ? "" : "es"} linked to this record.
                  </p>
                </div>
                <div className="rounded-[22px] bg-[#f7faf9] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Storage slot</p>
                  <p className="mt-2 text-xl font-semibold">{featuredSpace.barcode}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {featuredSpace.rack} / {featuredSpace.shelf} / {featuredSpace.size}
                  </p>
                </div>
                <div className="rounded-[22px] bg-[#f7faf9] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Retention</p>
                  <p className="mt-2 text-xl font-semibold">{featuredRecord.retentionUntil}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Use this to avoid accidental disposal or wrong movement.
                  </p>
                </div>
                <div className="rounded-[22px] bg-[#f7faf9] p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Last movement</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">
                    {featuredRecord.lastMovement}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#fdfcf8_0%,#f8fbfa_100%)] p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Core workflow
              </p>
              <div className="mt-5 space-y-4">
                {[
                  "User books storage space for a batch of files or boxes.",
                  "Operations assigns a zone, rack, and shelf barcode.",
                  "Staff scans the file barcode and shelf barcode during placement.",
                  "Retrieval and return scans keep the movement log up to date."
                ].map((step, index) => (
                  <div
                    key={step}
                    className="flex gap-4 rounded-[22px] border border-slate-200/80 bg-white/90 px-4 py-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-7 text-slate-700">{step}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[22px] border border-dashed border-amber-300 bg-amber-50/80 px-4 py-4 text-sm leading-7 text-amber-900">
                Best first release: booking, location assignment, barcode check-in, retrieval log.
                Reports and disposal workflows can come after the scanning loop is stable.
              </div>
            </section>
          </div>

          <div className="grid gap-6 px-6 pb-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Space booking board
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                    Pending and approved intake requests
                  </h3>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
                  {bookingRequests.length} active requests
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {bookingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="rounded-[24px] border border-slate-200 bg-[#fbfcfb] p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-base font-semibold text-slate-900">
                          {request.requester} | {request.department}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">{request.purpose}</p>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-2 text-xs font-semibold ${statusPillClass(request.status)}`}
                      >
                        {request.status}
                      </span>
                    </div>
                    <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                          Requested on
                        </p>
                        <p className="mt-1 font-medium text-slate-900">{request.requestedOn}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                          Preferred zone
                        </p>
                        <p className="mt-1 font-medium text-slate-900">{request.preferredZone}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                          File count
                        </p>
                        <p className="mt-1 font-medium text-slate-900">{request.fileCount}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Zones and shelf availability
              </p>
              <div className="mt-5 space-y-4">
                {storageZones.map((zone) => {
                  const zoneSpaces = storageSpaces.filter((space) => space.zoneId === zone.id);
                  const freeCount = zoneSpaces.filter((space) => space.status === "Available").length;

                  return (
                    <div
                      key={zone.id}
                      className="rounded-[24px] border border-slate-200 bg-[#fbfcfb] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-lg font-semibold text-slate-900">{zone.name}</p>
                          <p className="mt-1 text-sm text-slate-600">{zone.location}</p>
                        </div>
                        <button
                          className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700"
                          onClick={() => setSelectedZone(zone.id)}
                          type="button"
                        >
                          Filter zone
                        </button>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{zone.description}</p>
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate-500">
                          <span>Occupancy</span>
                          <span>
                            {zone.occupancy}/{zone.capacity}
                          </span>
                        </div>
                        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[linear-gradient(90deg,#0f766e_0%,#14b8a6_100%)]"
                            style={{
                              width: `${Math.min(100, (zone.occupancy / zone.capacity) * 100)}%`
                            }}
                          />
                        </div>
                      </div>
                      <p className="mt-4 text-sm font-medium text-teal-800">
                        {freeCount} free shelves with barcode prefix {zone.barcodePrefix}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="grid gap-6 px-6 pb-6 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-10">
            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Matching records
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                    Files and storage spaces linked to your search
                  </h3>
                </div>
                <button
                  className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400"
                  onClick={() => {
                    setQuery("");
                    setSelectedZone("all");
                  }}
                  type="button"
                >
                  Reset filters
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {matchingRecords.length === 0 ? (
                  <div className="rounded-[22px] border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-sm text-slate-600">
                    No files matched this barcode or keyword yet. The next step is connecting real scanner input.
                  </div>
                ) : (
                  matchingRecords.map((record) => {
                    const relatedSpace =
                      storageSpaces.find((space) => space.id === record.spaceId) ?? featuredSpace;

                    return (
                      <div
                        key={record.id}
                        className="rounded-[22px] border border-slate-200 bg-[#fbfcfb] px-4 py-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="text-base font-semibold text-slate-900">{record.title}</p>
                            <p className="mt-1 text-sm text-slate-600">
                              {record.barcode} | {record.clientName}
                            </p>
                          </div>
                          <span
                            className={`rounded-full border px-3 py-2 text-xs font-semibold ${statusPillClass(record.status)}`}
                          >
                            {record.status}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                          Stored at {relatedSpace.barcode} ({relatedSpace.rack} / {relatedSpace.shelf})
                        </p>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Available spaces
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                Shelf slots matching the current filter
              </h3>

              <div className="mt-5 space-y-3">
                {visibleSpaces.map((space) => (
                  <div
                    key={space.id}
                    className="rounded-[22px] border border-slate-200 bg-[#fbfcfb] px-4 py-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-base font-semibold text-slate-900">{space.barcode}</p>
                        <p className="mt-1 text-sm text-slate-600">
                          {space.rack} / {space.shelf} / {space.size}
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-2 text-xs font-semibold ${statusPillClass(space.status)}`}
                      >
                        {space.status}
                      </span>
                    </div>
                    {space.assignedTo ? (
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        Assigned to {space.assignedTo}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm leading-6 text-emerald-700">
                        Ready for immediate booking
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="grid gap-6 px-6 pb-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
            <section className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#fffaf0_0%,#fffdf8_100%)] p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                What to build next
              </p>
              <div className="mt-5 space-y-4">
                {[
                  "Barcode label generation for files, boxes, racks, and shelves",
                  "Check-in and check-out forms with staff and timestamp capture",
                  "Database-backed audit history for every movement and booking",
                  "Role-based access for requesters, records staff, and supervisors"
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[22px] border border-amber-200 bg-white/90 px-4 py-4 text-sm leading-7 text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Movement log
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                Recent barcode activity
              </h3>

              <div className="mt-5 space-y-3">
                {activityFeed.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[22px] border border-slate-200 bg-[#fbfcfb] px-4 py-4"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-800">
                          {item.type}
                        </p>
                        <p className="mt-2 text-base font-semibold text-slate-900">{item.barcode}</p>
                      </div>
                      <p className="text-sm text-slate-500">{item.timestamp}</p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                    <p className="mt-2 text-sm font-medium text-slate-900">Handled by {item.operator}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>

        <p className="mt-4 text-center text-sm text-slate-500">
          Prototype data only. Built as the starting point for a barcode-based physical file storage system.
        </p>
      </div>
    </main>
  );
}
