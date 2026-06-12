export interface Education {
  title: string
  institution: string
}

export interface Professional {
  name: string
  crp: string
  title: string
  specialization: string
  bio: string
  education: Education[]
  yearsOfExperience: number
  patientsServed: number
  satisfactionRate: number
  modalityCount: number
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
  duration: string
  modality: string
}

export interface Testimonial {
  id: string
  text: string
  author: string
  monthsInTherapy: number
  rating: number
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface BusinessHours {
  weekdays: string
  saturday: string
}

export interface ContactInfo {
  phone: string
  phoneFormatted: string
  email: string
  address: string
  neighborhood: string
  instagram: string
  hours: BusinessHours
  whatsappMessage: string
}

export interface NavLink {
  label: string
  href: string
}

export interface Step {
  number: number
  title: string
  description: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}
