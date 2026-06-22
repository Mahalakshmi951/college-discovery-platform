"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import CollegeCard from "./components/CollegeCard";
import SearchBar from "./components/SearchBar";
import { colleges } from "./data/colleges";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="p-6">
        <h2 className="text-3xl font-bold mb-4">
          Top Colleges
        </h2>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div className="grid md:grid-cols-2 gap-4">
          {filteredColleges.map((college) => (
            <CollegeCard
              key={college.id}
              name={college.name}
              location={college.location}
              fees={college.fees}
              rating={college.rating}
              placements={college.placements}
            />
          ))}
        </div>

        {filteredColleges.length === 0 && (
          <p className="mt-4 text-red-500">
            No colleges found
          </p>
        )}
      </main>
    </>
  );
}