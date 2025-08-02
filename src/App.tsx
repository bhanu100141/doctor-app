import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import LandingPage from "@/pages/LandingPage/LandingPage";
import DoctorProfilePage from "@/pages/DoctorProfilePage";
import BookAppointmentPage from "@/pages/appointmentBooking/BookAppointmentPage";
import DoctorsPage from "@/pages/doctoreDetails/DoctorsPage";
import { Toaster } from "sonner";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <>
      <Toaster 
        position="top-right" 
        richColors 
        closeButton 
        toastOptions={{
          className: 'toast',
          style: {
            zIndex: 100000,
          },
        }}
      />
      <Router>
        <Routes>
          {/* Redirect /home to / */}
          <Route path="/home" element={<Navigate to="/" replace />} />
          
          <Route
            path="/"
            element={
              <Layout hideFooter>
                <LandingPage />
              </Layout>
            }
          />
          
          <Route
            path="/doctors"
            element={
              <Layout>
                <DoctorsPage />
              </Layout>
            }
          />
          
          <Route
            path="/doctor/:id"
            element={
              <Layout>
                <DoctorProfilePage />
              </Layout>
            }
          />
          
          <Route
            path="/book/:id"
            element={
              <Layout>
                <BookAppointmentPage />
              </Layout>
            }
          />

          <Route
            path="/services"
            element={
              <Layout>
                <Services />
              </Layout>
            }
          />

          <Route
            path="/contact"
            element={
              <Layout>
                <ContactUs />
              </Layout>
            }
          />
          
          {/* Catch-all route redirects to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;