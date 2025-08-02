import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { doctors } from "@/data/doctors";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

export default function DoctorProfilePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { id } = useParams<{ id: string }>();
  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Doctor not found.</h1>
        <p className="text-muted-foreground mt-2">Please check the URL or go back to the home page.</p>
        <Link to="/" className="mt-4 inline-block">
          <Button>Go to Home</Button>
        </Link>
      </div>
    );
  }

  const availabilityColor =
    doctor.availabilityStatus === "Available Today"
      ? "text-green-600"
      : doctor.availabilityStatus === "Fully Booked"
        ? "text-yellow-600"
        : "text-red-600"

  return (
    <>
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 flex flex-col items-center text-center">
          <img
            src={doctor.image || "/placeholder.svg"}
            alt={doctor.name}
            className="w-48 h-48 rounded-full object-cover mb-6"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/placeholder.svg";
            }}
          />

          <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
          <p className="text-xl text-muted-foreground mb-4">{doctor.specialization}</p>
          <p className={cn("text-lg font-semibold mb-6", availabilityColor)}>{doctor.availabilityStatus}</p>
          <Link to={`/book/${doctor.id}`} className="w-full">
            <Button size="lg" className="w-full">
              Book Appointment
            </Button>
          </Link>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>About {doctor.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{doctor.bio}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Availability Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctor.schedule.map((daySchedule) => (
                  <div key={daySchedule.day} className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">{daySchedule.day}</h4>
                    {daySchedule.slots.length > 0 ? (
                      <ul className="list-disc list-inside text-muted-foreground">
                        {daySchedule.slots.map((slot) => (
                          <li key={slot}>{slot}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground text-sm">No slots available.</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
    </div>
    </>
  )
}
