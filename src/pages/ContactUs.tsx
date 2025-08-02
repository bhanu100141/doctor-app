import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useEffect } from 'react';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const ContactInfo = () => (
  <div className="space-y-6">
    <div className="flex items-start space-x-4">
      <div className="bg-blue-100 p-3 rounded-full">
        <MapPin className="h-6 w-6 text-blue-600" />
      </div>
      <div>
        <h3 className="font-medium text-gray-900">Our Location</h3>
        <p className="text-gray-600">123 Medical Plaza, Health Street, City, 100001</p>
      </div>
    </div>
    
    <div className="flex items-start space-x-4">
      <div className="bg-blue-100 p-3 rounded-full">
        <Phone className="h-6 w-6 text-blue-600" />
      </div>
      <div>
        <h3 className="font-medium text-gray-900">Phone Number</h3>
        <p className="text-gray-600">+1 (555) 123-4567</p>
        <p className="text-gray-600">+1 (555) 987-6543 (Emergency)</p>
      </div>
    </div>
    
    <div className="flex items-start space-x-4">
      <div className="bg-blue-100 p-3 rounded-full">
        <Mail className="h-6 w-6 text-blue-600" />
      </div>
      <div>
        <h3 className="font-medium text-gray-900">Email Address</h3>
        <p className="text-gray-600">info@niroggyan.com</p>
        <p className="text-gray-600">support@niroggyan.com</p>
      </div>
    </div>
    
    <div className="flex items-start space-x-4">
      <div className="bg-blue-100 p-3 rounded-full">
        <Clock className="h-6 w-6 text-blue-600" />
      </div>
      <div>
        <h3 className="font-medium text-gray-900">Working Hours</h3>
        <p className="text-gray-600">Monday - Friday: 8:00 AM - 8:00 PM</p>
        <p className="text-gray-600">Saturday: 9:00 AM - 5:00 PM</p>
        <p className="text-gray-600">Sunday: Emergency Services Only</p>
      </div>
    </div>
  </div>
);

export function ContactUs() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const onSubmit = (data: ContactFormData) => {
    // Simulate form submission
    console.log('Form submitted:', data);
    
    // Show success message
    toast.success('Message Sent!', {
      description: 'Thank you for contacting us. We will get back to you soon!',
      duration: 5000,
    });
    
    // Reset form
    reset();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Have questions or need assistance? Reach out to us using the form below or contact us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Card className="p-6">
          <CardHeader className="p-0 mb-8">
            <CardTitle className="text-2xl">Send us a Message</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  {...register('name', { required: 'Name is required' })}
                  className={errors.name ? 'border-red-500' : ''}
                />
                {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@example.com" 
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                <Input 
                  id="subject" 
                  placeholder="How can we help you?" 
                  {...register('subject', { required: 'Subject is required' })}
                  className={errors.subject ? 'border-red-500' : ''}
                />
                {errors.subject && <p className="text-sm text-red-500 mt-1">{errors.subject.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Your Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Type your message here..." 
                  rows={5}
                  {...register('message', { required: 'Message is required' })}
                  className={errors.message ? 'border-red-500' : ''}
                />
                {errors.message && <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>}
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                <Send className="mr-2 h-4 w-4" /> Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h2>
          <p className="text-gray-600 mb-8">
            We're here to help and answer any questions you might have. We look forward to hearing from you.
          </p>
          
          <div className="bg-gray-50 rounded-xl p-6">
            <ContactInfo />
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Find Us on Map</h3>
            <div className="bg-gray-200 rounded-xl aspect-video flex items-center justify-center text-gray-400">
              Map Integration Placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;