"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { toast } from 'sonner';

interface AppointmentFormProps {
  doctorName: string
}

type FormData = {
  patientName: string
  email: string
  date: string
  time: string
  phone?: string
  notes?: string
}

const initialFormData: FormData = {
  patientName: "",
  email: "",
  date: "",
  time: "",
  phone: "",
  notes: ""
}

export function AppointmentForm({ doctorName }: AppointmentFormProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (errors.submit) {
      // Scroll to the first error
      const firstError = Object.keys(errors)[0]
      if (firstError) {
        document.getElementById(firstError)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
      }
    }
  }, [errors])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^[0-9]{10}$/

    if (!formData.patientName.trim()) {
      newErrors.patientName = "Full name is required"
    } else if (formData.patientName.trim().length < 3) {
      newErrors.patientName = "Name must be at least 3 characters"
    }

    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number"
    }

    if (!formData.date) {
      newErrors.date = "Please select a date"
    } else {
      const selectedDate = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      if (selectedDate < today) {
        newErrors.date = "Please select a future date"
      }
    }

    if (!formData.time) {
      newErrors.time = "Please select a time"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return
    }

    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Show success toast
      toast.success('Appointment booked successfully!', {
        description: `Your appointment with ${doctorName} has been scheduled.`,
        duration: 5000,
      });
      
      // Reset form
      setFormData(initialFormData)
      setErrors({})
      
    } catch (error) {
      // Show error toast
      toast.error('Failed to book appointment', {
        description: 'An error occurred while booking your appointment. Please try again.',
      });
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative">
      <Card className="w-full max-w-2xl mx-auto relative overflow-hidden">
        {/* Loading overlay */}
        {isSubmitting && (
          <div 
            className={cn(
              "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
            )}
          >
            <div className="rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        )}

        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Book an Appointment with {doctorName}
          </CardTitle>
          <p className="text-sm text-center text-gray-500">
            Please fill in your details to book an appointment
          </p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.submit && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md flex items-start space-x-2">
                <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700">{errors.submit}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="patientName" className="font-medium">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="patientName"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={cn(
                    errors.patientName ? "border-red-500 focus-visible:ring-red-400" : "",
                    "h-11"
                  )}
                />
                {errors.patientName && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <XCircle className="h-4 w-4 mr-1" />
                    {errors.patientName}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-medium">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={cn(
                    errors.email ? "border-red-500 focus-visible:ring-red-400" : "",
                    "h-11"
                  )}
                />
                {errors.email && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <XCircle className="h-4 w-4 mr-1" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="font-medium">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(123) 456-7890"
                  className={cn(
                    errors.phone ? "border-red-500 focus-visible:ring-red-400" : "",
                    "h-11"
                  )}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600 flex items-center mt-1">
                    <XCircle className="h-4 w-4 mr-1" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date" className="font-medium">
                    Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={cn(
                      errors.date ? "border-red-500 focus-visible:ring-red-400" : "",
                      "h-11"
                    )}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.date && (
                    <p className="text-sm text-red-600 flex items-center mt-1">
                      <XCircle className="h-4 w-4 mr-1" />
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="font-medium">
                    Time <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={cn(
                      errors.time ? "border-red-500 focus-visible:ring-red-400" : "",
                      "h-11"
                    )}
                  />
                  {errors.time && (
                    <p className="text-sm text-red-600 flex items-center mt-1">
                      <XCircle className="h-4 w-4 mr-1" />
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="font-medium">
                  Additional Notes (Optional)
                </Label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[80px]"
                  placeholder="Any additional information or concerns..."
                />
              </div>
            </div>

            <div className="pt-2">
              <Button 
                type="submit" 
                className="w-full h-12 text-base font-medium"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Booking...
                  </>
                ) : (
                  'Book Appointment'
                )}
              </Button>
              
              <p className="text-xs text-gray-500 mt-3 text-center">
                By booking an appointment, you agree to our{' '}
                <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
