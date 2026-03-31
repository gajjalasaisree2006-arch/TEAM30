const BRANCHES = ['CSE', 'ECE', 'EEE', 'IT', 'AI&ML'];

const REPORT_SECTIONS = [
  {
    id: 'generalPoints',
    title: '1. General Points',
    type: 'text',
    columns: []
  },
  {
    id: 'facultyJoinedRelieved',
    title: '2. Faculty Joined / Relieved',
    type: 'table',
    columns: ['S.No', 'Name of Faculty', 'Joined/Relieved', 'Designation', 'Date', 'Remarks']
  },
  {
    id: 'facultyAchievements',
    title: '3. Faculty Achievements',
    type: 'table',
    columns: ['S.No', 'Faculty Name', 'Achievement', 'Date', 'Remarks']
  },
  {
    id: 'studentAchievements',
    title: '4. Student Achievements',
    type: 'table',
    columns: ['S.No', 'Student Name', 'Class/Year', 'Achievement', 'Date', 'Remarks']
  },
  {
    id: 'departmentAchievements',
    title: '5. Department Achievements',
    type: 'table',
    columns: ['S.No', 'Achievement', 'Category', 'Date', 'Remarks']
  },
  {
    id: 'facultyEventsConducted',
    title: '6. Faculty Events Conducted',
    type: 'table',
    columns: ['S.No', 'Event Title', 'Date', 'Venue', 'Participants', 'Remarks']
  },
  {
    id: 'studentEventsConducted',
    title: '7. Student Events Conducted',
    type: 'table',
    columns: ['S.No', 'Event Title', 'Date', 'Venue', 'Participants', 'Remarks']
  },
  {
    id: 'nonTechnicalEvents',
    title: '8. Non-Technical Events',
    type: 'table',
    columns: ['S.No', 'Event Title', 'Date', 'Venue', 'Participants', 'Remarks']
  },
  {
    id: 'industryVisits',
    title: '9. Industry Visits',
    type: 'table',
    columns: ['S.No', 'Industry/Organization', 'Date', 'Participants', 'Purpose', 'Remarks']
  },
  {
    id: 'hackathonParticipation',
    title: '10. Hackathon Participation',
    type: 'table',
    columns: ['S.No', 'Hackathon Name', 'Team/Student Name', 'Date', 'Result', 'Remarks']
  },
  {
    id: 'facultyCertifications',
    title: '11. Faculty Certifications',
    type: 'table',
    columns: ['S.No', 'Faculty Name', 'Certification', 'Issuing Body', 'Date', 'Remarks']
  },
  {
    id: 'facultyVisits',
    title: '12. Faculty Visits',
    type: 'table',
    columns: ['S.No', 'Faculty Name', 'Organization/Institution', 'Date', 'Purpose', 'Remarks']
  },
  {
    id: 'patents',
    title: '13. Patents',
    type: 'table',
    columns: ['S.No', 'Title', 'Inventor(s)', 'Application No.', 'Date', 'Status']
  },
  {
    id: 'vedicPrograms',
    title: '14. VEDIC Programs (Students & Faculty)',
    type: 'table',
    columns: ['S.No', 'Program Title', 'Participants', 'Date', 'Organizer', 'Remarks']
  },
  {
    id: 'placements',
    title: '15. Placements',
    type: 'table',
    columns: ['S.No', 'Student Name', 'Company', 'Package', 'Date', 'Remarks']
  },
  {
    id: 'mous',
    title: '16. MoUs',
    type: 'table',
    columns: ['S.No', 'Organization', 'Date', 'Scope', 'Validity', 'Remarks']
  },
  {
    id: 'skillDevelopmentPrograms',
    title: '17. Skill Development Programs',
    type: 'table',
    columns: ['S.No', 'Program Title', 'Date', 'Participants', 'Resource Person', 'Remarks']
  }
];

const SECTION_IDS = REPORT_SECTIONS.map((section) => section.id);

module.exports = {
  BRANCHES,
  REPORT_SECTIONS,
  SECTION_IDS
};
