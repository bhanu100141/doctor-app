import { useState, useMemo, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { DoctorCard } from "@/pages/doctoreDetails/DoctorCard"
import { doctors } from "@/data/doctors"


export default function DoctorsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [searchQuery, setSearchQuery] = useState("")

  const filteredDoctors = useMemo(() => {
    if (!searchQuery) {
      return doctors
    }
    const lowerCaseQuery = searchQuery.toLowerCase()
    return doctors.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(lowerCaseQuery) ||
        doctor.specialization.toLowerCase().includes(lowerCaseQuery),
    )
  }, [searchQuery])

  return (
    <>
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent mb-2">
          Find Your Trusted Healthcare Partner
        </h1>
      </div>
      <div className="max-w-md mx-auto mb-8">
        <Input
          type="text"
          placeholder="Search doctors by name or specialization..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full"
        />
      </div>
      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="flex justify-center">
                <DoctorCard doctor={doctor} />
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">No doctors found matching your search.</p>
          )}
        </div>
      </div>
    </div>
    
    </>
  )
}
