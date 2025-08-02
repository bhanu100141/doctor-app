import { Stethoscope, HeartPulse, Brain, Bone, Syringe, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

type Service = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    id: 1,
    title: 'General Consultation',
    description: 'Comprehensive health check-ups and consultations with our experienced general physicians.',
    icon: <Stethoscope className="h-8 w-8 text-blue-600" />,
  },
  {
    id: 2,
    title: 'Cardiology',
    description: 'Expert care for your heart with advanced diagnostic and treatment options.',
    icon: <HeartPulse className="h-8 w-8 text-red-600" />,
  },
  {
    id: 3,
    title: 'Neurology',
    description: 'Specialized care for disorders of the nervous system and brain.',
    icon: <Brain className="h-8 w-8 text-purple-600" />,
  },
  {
    id: 4,
    title: 'Orthopedics',
    description: 'Expert care for bones, joints, ligaments, tendons, and muscles.',
    icon: <Bone className="h-8 w-8 text-green-600" />,
  },
  {
    id: 5,
    title: 'Vaccinations',
    description: 'Complete vaccination services for all age groups with proper immunization schedules.',
    icon: <Syringe className="h-8 w-8 text-yellow-600" />,
  },
  {
    id: 6,
    title: 'Diagnostic Services',
    description: 'State-of-the-art diagnostic facilities with accurate and timely results.',
    icon: <Microscope className="h-8 w-8 text-cyan-600" />,
  },
];

const Services = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Healthcare Services</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We provide comprehensive healthcare services with the highest standards of quality and care.
          Our team of specialists is here to support your health journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {services.map((service) => (
          <Card key={service.id} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="bg-blue-50 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <CardTitle className="text-xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 mb-4">
                {service.description}
              </CardDescription>
              <Button 
                variant="link" 
                className="p-0 text-blue-600 hover:text-blue-800"
                onClick={() => navigate('/doctors')} 
              >
                Book Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Can't find what you're looking for?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Contact us directly and our team will help you find the right specialist for your needs.
        </p>
        <Button 
          size="lg" 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => navigate('/contact')}
        >
          Contact Us
        </Button>
      </div>
    </div>
  );
};

export default Services;