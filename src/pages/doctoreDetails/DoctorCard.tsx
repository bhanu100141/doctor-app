import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import type { Doctor } from "@/data/doctors";
import { cn } from "@/lib/utils";

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const availabilityColor = {
    "Available Today": "text-green-600",
    "Fully Booked": "text-red-600",
    "On Leave": "text-amber-600",
  }[doctor.availabilityStatus];

  return (
    <>
      {/* Mobile/Tablet View (no flip) */}
      <div className="lg:hidden h-full">
        <Card className="h-full flex flex-col">
          <div className="flex justify-center pt-6">
            <div className="relative h-40 w-40">
              <img
                src={doctor.image || "/placeholder-doctor.png"}
                alt={doctor.name}
                className="h-full w-full rounded-full object-cover border-4 border-white shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder-doctor.png";
                }}
              />
            </div>
          </div>
          <CardContent className="p-4 flex-1 flex flex-col">
            <div className="space-y-2 flex-1">
              <h3 className="font-semibold text-lg">{doctor.name}</h3>
              <p className="text-sm text-gray-600">{doctor.specialization}</p>
              <p className={`text-sm font-medium ${availabilityColor}`}>
                {doctor.availabilityStatus}
              </p>
              <p className="text-sm text-gray-600 mt-2">{doctor.bio}</p>
            </div>
            <div className="mt-4">
              <Link
                to={`/doctor/${doctor.id}`}
                className="inline-block w-full text-center py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                View Profile →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Desktop View (with flip) */}
      <div className="hidden lg:block group h-full [perspective:1000px ] w-[300px]">
        <div className="relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
          {/* Front of Card */}
          <Card className="h-full flex flex-col [backface-visibility:hidden] rounded-md">
            <div className="flex justify-center pt-6">
              <div className="relative h-40 w-40">
                <img
                  src={doctor.image || "/placeholder-doctor.png"}
                  alt={doctor.name}
                  className="h-full w-full rounded-full object-cover border-4 border-white shadow-md"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/placeholder-doctor.png";
                  }}
                />
              </div>
            </div>
            <CardContent className="p-4 flex-1 flex flex-col">
              <div className="space-y-2 text-center">
                <h3 className="font-semibold text-lg">{doctor.name}</h3>
                <p className="text-sm text-gray-600">{doctor.specialization}</p>
                <p className={`text-sm font-medium ${availabilityColor}`}>
                  {doctor.availabilityStatus}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Back of Card */}
          <Card className="absolute inset-0 h-full w-full bg-black/10 [backface-visibility:hidden] [transform:rotateY(180deg)] p-6 flex flex-col">
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-4">About {doctor.name}</h3>
              <p className="text-sm text-gray-600 mb-6">{doctor.bio}</p>
            </div>
            <div className="mt-auto">
              <Link
                to={`/doctor/${doctor.id}`}
                className="block w-full text-center py-2 px-4 text-blue-600 rounded-md hover:border-blue-600 border transition-colors mb-2"
              >
                View Profile →
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}