import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { doctors } from "@/data/doctors";
import { AppointmentForm } from "@/pages/appointmentBooking/AppointmentForm";

export default function BookAppointmentPage() {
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

  return (
    <>
    <div className="container mx-auto px-4 py-8 md:py-12">
      <AppointmentForm doctorName={doctor.name} />
    </div>
    </>
  );
}