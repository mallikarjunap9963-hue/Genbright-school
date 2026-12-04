export type SchoolFormRoute = {
  kind: string
  interest?: string
  role?: string
  subject?: string
}

const formRoutes: Record<string, SchoolFormRoute> = {
  admissions: { kind: 'campus-visit', interest: 'Admissions information' },
  'campus-visit': { kind: 'campus-visit' },
  'student-application': { kind: 'student-application' },
  'community-enquiry': { kind: 'community-enquiry' },
  'little-circle': { kind: 'community-enquiry', interest: 'Little Circle', role: 'Preschool', subject: 'Preschool Partnership Enquiry' },
  'weekend-club': { kind: 'community-enquiry', interest: 'Weekend Club', role: 'Weekend Club family', subject: 'Weekend Club Enquiry' },
  'community-partner': { kind: 'community-enquiry', interest: 'Partnerships', role: 'Collaborator', subject: 'Community Partnership Enquiry' },
  'events-enquiry': { kind: 'community-enquiry', interest: 'Events', subject: 'Events Enquiry' },
  'bright-times-enquiry': { kind: 'community-enquiry', subject: 'Bright Times Enquiry' },
  'archives-enquiry': { kind: 'community-enquiry', subject: 'Archives Enquiry' },
  careers: { kind: 'community-enquiry', role: 'Applicant', subject: 'Careers Enquiry' },
}

export function getSchoolForm(id: string) {
  return Object.hasOwn(formRoutes, id) ? formRoutes[id] : undefined
}
