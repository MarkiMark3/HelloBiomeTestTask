"use client";

import { microbes } from "../data/mictobes";
import MicrobeCard from "./MicrobeCard";
import { MicrobeType } from "../types/microbes";
import { useState } from "react";

export default function MicrobeList() {
  const [selectedType, setSelectedType] = useState<MicrobeType | "all">("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredAndSortedMicrobes = [...microbes]
    .filter((microbe) =>
      selectedType === "all" ? true : microbe.type === selectedType,
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.abundance - b.abundance
        : b.abundance - a.abundance,
    );

  return (
    <div>
      <div className="mt-6 mb-4">
        <label className="mr-2 font-medium">Filter:</label>
        <select
          value={selectedType}
          onChange={(e) =>
            setSelectedType(e.target.value as MicrobeType | "all")
          }
          className="border p-2 rounded bg-white text-black"
        >
          <option value="all">All</option>
          <option value="bacteria">Bacteria</option>
          <option value="fungi">Fungi</option>
        </select>

        <label className="ml-6 mr-2 font-medium">Sort:</label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          className="border p-2 rounded bg-white text-black"
        >
          <option value="desc">High → Low</option>
          <option value="asc">Low → High</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredAndSortedMicrobes.map((microbe) => (
          <MicrobeCard key={microbe.id} microbe={microbe} />
        ))}
      </div>
    </div>
  );
}
