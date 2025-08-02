import DrEmilyWhite from "@/assets/DoctersImages/Dr. Emily White.jpg"
import DrJohnSmith from "@/assets/DoctersImages/Dr. John Smith.jpg"
import DrSarahLee from "@/assets/DoctersImages/Dr. Sarah Lee.jpg"
import DrMichaelBrown from "@/assets/DoctersImages/Dr. Michael Brown.jpg"
import DrJenniferPatel from "@/assets/DoctersImages/Dr. Jennifer Patel.jpg"
import DrRobertChen from "@/assets/DoctersImages/Dr. Robert Chen.jpg"
import DrMariaGarcia from "@/assets/DoctersImages/Dr. Maria Gacia.jpg"
import DrDavidKim from "@/assets/DoctersImages/Dr. David Kim.jpg"
import DrLisaWong from "@/assets/DoctersImages/Dr. Lisa Wong.jpg"
import DrJamesWilson from "@/assets/DoctersImages/Dr. James Wilson.jpg"
import DrAjayKumar from "@/assets/DoctersImages/Dr. AjayKumar.jpg"
import DrBhanuPrasad from "@/assets/DoctersImages/Dr. Bhanu Prasad.jpg"

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  availabilityStatus: "Available Today" | "Fully Booked" | "On Leave";
  bio: string;
  schedule: {
    day: string;
    slots: string[];
  }[];
}

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Emily White",
    specialization: "Cardiologist",
    image: DrEmilyWhite,
    availabilityStatus: "Available Today",
    bio: "Dr. Emily White is a board-certified cardiologist with over 15 years of experience in diagnosing and treating heart conditions. She is dedicated to providing compassionate and comprehensive care to her patients.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM"] }
    ]
  },
  {
    id: "2",
    name: "Dr. John Smith",
    specialization: "Pediatrician",
    image: DrJohnSmith,
    availabilityStatus: "Fully Booked",
    bio: "Dr. John Smith is a dedicated pediatrician focused on the health and well-being of children from infancy through adolescence. He believes in a holistic approach to pediatric care.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Thursday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] }
    ]
  },
  {
    id: "3",
    name: "Dr. Sarah Lee",
    specialization: "Dermatologist",
    image: DrSarahLee,
    availabilityStatus: "On Leave",
    bio: "Dr. Sarah Lee specializes in medical and cosmetic dermatology, offering personalized treatments for various skin conditions. She is committed to helping patients achieve healthy and radiant skin.",
    schedule: [
      { day: "Monday", slots: [] },
      { day: "Tuesday", slots: [] },
      { day: "Wednesday", slots: [] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: [] }
    ]
  },
  {
    id: "4",
    name: "Dr. Michael Brown",
    specialization: "Orthopedic Surgeon",
    image: DrMichaelBrown,
    availabilityStatus: "Available Today",
    bio: "Dr. Michael Brown is an experienced orthopedic surgeon specializing in joint replacement and sports injuries. He focuses on restoring mobility and improving the quality of life for his patients.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Thursday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] }
    ]
  },
  {
    id: "5",
    name: "Dr. Jennifer Patel",
    specialization: "Neurologist",
    image: DrJenniferPatel,
    availabilityStatus: "Available Today",
    bio: "Dr. Jennifer Patel is a board-certified neurologist with expertise in treating complex neurological disorders. She is known for her patient-centered approach and commitment to innovative treatments.",
    schedule: [
      { day: "Monday", slots: ["10:00 AM", "11:00 AM", "03:00 PM", "04:00 PM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "02:00 PM"] },
      { day: "Wednesday", slots: ["10:00 AM", "11:00 AM"] },
      { day: "Thursday", slots: ["09:00 AM", "10:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Friday", slots: ["10:00 AM", "11:00 AM"] }
    ]
  },
  {
    id: "6",
    name: "Dr. Robert Chen",
    specialization: "Ophthalmologist",
    image: DrRobertChen,
    availabilityStatus: "Fully Booked",
    bio: "Dr. Robert Chen is an experienced ophthalmologist specializing in cataract surgery and laser vision correction. He is dedicated to providing exceptional eye care using the latest technologies.",
    schedule: [
      { day: "Monday", slots: [] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
      { day: "Wednesday", slots: ["02:00 PM", "03:00 PM", "04:00 PM"] },
      { day: "Thursday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Friday", slots: ["10:00 AM", "11:00 AM", "02:00 PM"] }
    ]
  },
  {
    id: "7",
    name: "Dr. Maria Garcia",
    specialization: "Gynecologist",
    image: DrMariaGarcia,
    availabilityStatus: "Available Today",
    bio: "Dr. Maria Garcia is a compassionate gynecologist providing comprehensive women's health services. She focuses on preventive care and patient education for women of all ages.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM", "02:00 PM"] },
      { day: "Tuesday", slots: ["11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Thursday", slots: ["10:00 AM", "11:00 AM", "02:00 PM"] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM"] }
    ]
  },
  {
    id: "8",
    name: "Dr. David Kim",
    specialization: "ENT Specialist",
    image: DrDavidKim,
    availabilityStatus: "On Leave",
    bio: "Dr. David Kim is an ear, nose, and throat specialist with expertise in treating both common and complex ENT conditions. He is known for his gentle approach with patients of all ages.",
    schedule: [
      { day: "Monday", slots: [] },
      { day: "Tuesday", slots: [] },
      { day: "Wednesday", slots: [] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: [] }
    ]
  },
  {
    id: "9",
    name: "Dr. Lisa Wong",
    specialization: "Psychiatrist",
    image: DrLisaWong,
    availabilityStatus: "Available Today",
    bio: "Dr. Lisa Wong is a board-certified psychiatrist specializing in mood disorders and anxiety. She provides compassionate mental health care with a focus on evidence-based treatments.",
    schedule: [
      { day: "Monday", slots: ["10:00 AM", "11:00 AM", "03:00 PM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Wednesday", slots: ["02:00 PM", "03:00 PM", "04:00 PM"] },
      { day: "Thursday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Friday", slots: ["10:00 AM", "11:00 AM", "02:00 PM"] }
    ]
  },
  {
    id: "10",
    name: "Dr. James Wilson",
    specialization: "Urologist",
    image: DrJamesWilson,
    availabilityStatus: "Fully Booked",
    bio: "Dr. James Wilson is a skilled urologist with expertise in minimally invasive procedures. He is committed to providing personalized care for urological conditions.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Tuesday", slots: ["11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM"] },
      { day: "Thursday", slots: ["10:00 AM", "11:00 AM", "02:00 PM"] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM"] }
    ]
  },
  {
    id: "11",
    name: "Dr. Bhanu Prasad",
    specialization: "Cardiologist",
    image: DrBhanuPrasad,
    availabilityStatus: "Available Today",
    bio: "Dr. Bhanu Prasad is a board-certified cardiologist with over 15 years of experience in diagnosing and treating heart conditions. She is dedicated to providing compassionate and comprehensive care to her patients.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM"] }
    ]
  },
  {
    id: "12",
    name: "Dr. Ajay Kumar",
    specialization: "Cardiologist",
    image: DrAjayKumar,
    availabilityStatus: "Available Today",
    bio: "Dr. Ajay Kumar is a board-certified cardiologist with over 15 years of experience in diagnosing and treating heart conditions. She is dedicated to providing compassionate and comprehensive care to her patients.",
    schedule: [
      { day: "Monday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Tuesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
      { day: "Wednesday", slots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"] },
      { day: "Thursday", slots: [] },
      { day: "Friday", slots: ["09:00 AM", "10:00 AM"] }
    ]
  },
];