import React from 'react';

const AboutUs = () => {
  return (
    <div id="about" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">About NirogGyan Hospital</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Expert Healthcare Services</h3>
            <p className="text-gray-600 mb-6">
              At NirogGyan Hospital, we are committed to providing exceptional healthcare services with compassion and expertise. 
              Our team of highly skilled doctors and medical professionals is dedicated to your well-being.
            </p>
            <p className="text-gray-600">
              With state-of-the-art facilities and a patient-centered approach, we ensure that you receive the best possible care 
              in a comfortable and supportive environment.
            </p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">Why Choose Us?</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Experienced and qualified doctors</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Advanced medical technology</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Personalized patient care</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>24/7 emergency services</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;