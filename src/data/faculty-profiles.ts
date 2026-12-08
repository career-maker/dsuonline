// "View profile" popup text per faculty member (client copy). Key = name in lower case without title. Members without an entry show role + qualifications only.
export type FacultyProfileText = { programme?: string; paragraphs: string[] };

export const facultyProfiles: Record<string, FacultyProfileText> = {
  'sushma hiremath': {
    programme: 'MCA',
    paragraphs: [
      'Sushma Hiremath holds a Master of Computer Applications (MCA) degree and has 5 years and 7 months of teaching experience in the field of Computer Science and Applications.',
      'She has academic expertise in programming and computer science subjects, with a particular interest in Core Java, J2EE, Software Testing, Python Programming, and Software Engineering. She has also completed certification courses in Core Java and J2EE, Software Testing, and Python Programming, enhancing her technical knowledge and subject expertise.',
    ],
  },
};

export const profileKey = (name: string) => name.replace(/^(prof|dr|mr|ms|mrs)\.?\s+/i, '').trim().toLowerCase();
