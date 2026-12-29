// Announcement categories. The first three are the KEC notice categories
// (Circulars / Exam Updates / Holidays); the legacy values are retained so the
// existing announcements keep their category and remain editable.
export const ANNOUNCEMENT_CATEGORIES = [
  'All',
  'Circulars',
  'Exam Updates',
  'Holidays',
  'Events',
  'Workshops',
  'Competitions',
  'Clubs',
  'Sports',
  'Academic',
  'General',
];

// Filters shown on the student Announcements page.
export const ANNOUNCEMENT_CATEGORY_FILTERS = [
  'All',
  'Circulars',
  'Exam Updates',
  'Holidays',
];

export const ANNOUNCEMENT_YEARS = [
  'All Years',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
];

export const ANNOUNCEMENT_SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'All Semesters',
  'Not Applicable',
];

// 4th Year offers Semester 1 only; every other year offers both.
export const YEAR_SEMESTER_OPTIONS = {
  '1st Year': ['Semester 1', 'Semester 2', 'All Semesters', 'Not Applicable'],
  '2nd Year': ['Semester 1', 'Semester 2', 'All Semesters', 'Not Applicable'],
  '3rd Year': ['Semester 1', 'Semester 2', 'All Semesters', 'Not Applicable'],
  '4th Year': ['Semester 1', 'All Semesters', 'Not Applicable'],
  'All Years': ['All Semesters', 'Not Applicable'],
};

export const ANNOUNCEMENT_PRIORITIES = ['Normal', 'Important', 'Urgent'];

export const semesterOptionsForYear = (year) =>
  YEAR_SEMESTER_OPTIONS[year] ?? ANNOUNCEMENT_SEMESTERS;

export const ANNOUNCEMENTS = [
  {
    id: 'tech-fest-reg-open',
    title: 'KEC Tech Fest 2026 Registrations Now Open',
    category: 'Events',
    description:
      'Registrations are now open for the upcoming KEC Tech Fest. Students are invited to participate in technical competitions and activities.',
    fullDescription:
      'The flagship KEC Tech Fest returns for its 8th edition this October. This year\'s fest features a packed lineup including coding marathons, project showcases, robotics demos, and innovation challenges.\n\nAll registered students will receive participation certificates. Top performers in each event category will be eligible for prizes worth over ₹50,000.\n\nRegistration is free and open to all KEC students. Teams may consist of up to 4 members. Individual participation is also welcome for select events.',
    publishedDate: '10 October 2026',
    updatedDate: null,
    department: 'KEC Technical Club',
    organizer: 'KEC Technical Club',
    important: true,
    featured: true,
    eventId: 'kec-tech-fest',
    clubId: 'coding-club',
    officialLink: '#',
  },
  {
    id: 'ai-ml-workshop-notice',
    title: 'AI & ML Workshop — Register Before Seats Fill Up',
    category: 'Workshops',
    description:
      'An introductory workshop on Artificial Intelligence and Machine Learning will be conducted at the KEC Seminar Hall. Limited seats available.',
    fullDescription:
      'The KEC Innovation Cell is organizing a one-day hands-on workshop on Artificial Intelligence and Machine Learning. The session will cover fundamentals of machine learning, neural networks, and real-world AI applications.\n\nIndustry professionals from leading AI companies will be guest speakers. Participants will get hands-on experience with popular ML frameworks.\n\nNo prior programming experience is required. All KEC students are eligible to register. Seats are limited to 60 participants on a first-come, first-served basis.',
    publishedDate: '8 October 2026',
    updatedDate: null,
    department: 'KEC Innovation Cell',
    organizer: 'KEC Innovation Cell',
    important: false,
    featured: true,
    eventId: 'ai-ml-workshop',
    clubId: 'ai-ml-club',
    officialLink: '#',
  },
  {
    id: 'sports-meet-2026',
    title: 'Inter College Sports Meet 2026 — Team Registration Open',
    category: 'Sports',
    description:
      'The annual inter-college sports meet is approaching. Students can register through their department coordinators.',
    fullDescription:
      'KEC is proud to host the annual Inter College Sports Meet for 2026. This three-day event will feature track and field events, cricket, basketball, volleyball, badminton, and chess.\n\nDepartments are required to submit their team rosters by 1 November 2026. Each department may enter teams in up to 8 event categories.\n\nAll participants must carry a valid college ID and present a fitness clearance note from the college medical center.',
    publishedDate: '5 October 2026',
    updatedDate: null,
    department: 'KEC Sports Department',
    organizer: 'KEC Sports Department',
    important: false,
    featured: false,
    eventId: 'inter-college-sports-meet',
    clubId: 'sports-club',
    officialLink: '#',
  },
  {
    id: 'hackathon-announce',
    title: 'KEC Hackathon — 24-Hour Build Challenge',
    category: 'Competitions',
    description:
      'An intensive one-day buildathon to solve real-world problems with code and creativity. Teams of up to 4 members can register now.',
    fullDescription:
      'The KEC Hackathon 2026 challenges students to build innovative solutions to real-world problems in just 24 hours. Teams of up to 4 members from any department may participate.\n\nThe hackathon will take place in the Computer Lab with round-the-clock access. Food, refreshments, and workspace will be provided.\n\nTop three teams will receive cash prizes and internship opportunities with our industry partners.',
    publishedDate: '1 October 2026',
    updatedDate: null,
    department: 'KEC Technical Club & Innovation Cell',
    organizer: 'KEC Tech Club',
    important: true,
    featured: true,
    eventId: 'kec-hackathon',
    clubId: 'ai-ml-club',
    officialLink: '#',
  },
  {
    id: 'cultural-fest-notice',
    title: 'KEC Cultural Fest — Call for Performers',
    category: 'Events',
    description:
      'The annual cultural fest is looking for talented performers. Auditions will be held throughout October.',
    fullDescription:
      'The KEC Cultural Fest returns with an exciting lineup of music, dance, drama, and talent shows. The fest is scheduled for 25 October 2026 at the College Auditorium.\n\nStudents interested in performing are encouraged to attend auditions scheduled for 15–18 October. Slots are limited and will be allocated on a first-come, first-served basis.\n\nAll KEC students are welcome to participate. Solo and group performances are both accepted.',
    publishedDate: '30 September 2026',
    updatedDate: null,
    department: 'KEC Cultural Committee',
    organizer: 'KEC Cultural Committee',
    important: false,
    featured: false,
    eventId: 'kec-cultural-fest',
    clubId: 'cultural-club',
    officialLink: '#',
  },
  {
    id: 'coding-bootcamp-info',
    title: 'Coding Bootcamp — Intensive Problem Solving Sessions',
    category: 'Workshops',
    description:
      'An intensive problem-solving bootcamp for competitive programming enthusiasts. Open to all students with basic programming knowledge.',
    fullDescription:
      'The KEC Technical Club is organizing a 2-day coding bootcamp focused on competitive programming and problem-solving techniques. The sessions will cover data structures, algorithms, and contest strategies.\n\nParticipants should bring their own laptops. Basic knowledge of at least one programming language (C, C++, Java, or Python) is expected.\n\nThe bootcamp is free for all KEC students. Certificates of participation will be issued.',
    publishedDate: '28 September 2026',
    updatedDate: null,
    department: 'KEC Technical Club',
    organizer: 'KEC Technical Club',
    important: false,
    featured: false,
    eventId: 'coding-bootcamp',
    clubId: 'coding-club',
    officialLink: '#',
  },
  {
    id: 'robotics-meet-update',
    title: 'Robotics Club Weekly Meet — New Members Welcome',
    category: 'Clubs',
    description:
      'The Robotics Club invites new members to join weekly meets. Build, test and showcase prototypes in a collaborative environment.',
    fullDescription:
      'The KEC Robotics Club holds weekly meets every Wednesday from 4:00 PM to 6:00 PM in the Robotics Lab. New members are always welcome.\n\nThe club works on autonomous robots, line followers, and robotic arms. Members get access to the club\'s workshop and 3D printing facilities.\n\nNo prior experience in robotics is required. The club provides introductory sessions for all new members.',
    publishedDate: '25 September 2026',
    updatedDate: '2 October 2026',
    department: 'KEC Robotics Club',
    organizer: 'KEC Robotics Club',
    important: false,
    featured: false,
    eventId: null,
    clubId: 'robotics-club',
    officialLink: null,
  },
  {
    id: 'web-dev-seminar-notice',
    title: 'Web Development Seminar — Industry Experts Share Career Guidance',
    category: 'Academic',
    description:
      'Industry experts share modern web development practices and career guidance. Final-year students are especially encouraged to attend.',
    fullDescription:
      'The KEC Placement & Training Cell is hosting a full-day seminar on modern web development practices. Guest speakers from leading tech companies will cover frontend frameworks, backend architectures, and deployment strategies.\n\nThe seminar will also include a career guidance session focused on web development job opportunities and skill development paths.\n\nOpen to all KEC students. Final-year students are especially encouraged to attend.',
    publishedDate: '20 September 2026',
    updatedDate: null,
    department: 'KEC Placement & Training Cell',
    organizer: 'KEC Placement & Training Cell',
    important: false,
    featured: false,
    eventId: 'web-dev-seminar',
    clubId: null,
    officialLink: '#',
  },
  {
    id: 'clubs-fest-2026-info',
    title: 'Clubs Fest 2026 — All Clubs Come Together',
    category: 'Clubs',
    description:
      'All college clubs come together for recruitment, performances and open house activities. Don\'t miss the biggest club event of the year.',
    fullDescription:
      'Clubs Fest 2026 brings together all KEC student clubs for a day of recruitment drives, live performances, and interactive sessions. Each club will host an open house with demos and activities.\n\nThe fest will take place at the Open Grounds from 3:00 PM to 7:00 PM. Club membership is free and open to all KEC students.\n\nThis is the best opportunity to explore extracurricular activities and join clubs that match your interests.',
    publishedDate: '18 September 2026',
    updatedDate: null,
    department: 'Student Activities Council',
    organizer: 'Student Activities Council',
    important: false,
    featured: false,
    eventId: 'clubs-fest-2026',
    clubId: 'social-club',
    officialLink: '#',
  },
  {
    id: 'photography-exhibition-notice',
    title: 'Photography Exhibition — Student Photography Showcase',
    category: 'Events',
    description:
      'The KEC Photography Club presents a student photography exhibition showcasing the best campus photography.',
    fullDescription:
      'The KEC Photography Club invites all students to submit their best photographs for the upcoming exhibition at the Art Gallery. The exhibition will run from 10:00 AM to 4:30 PM.\n\nPhotographs may cover any theme — campus life, nature, portraits, architecture, or abstract. Each student may submit up to 3 entries.\n\nAll entries must be submitted through the Photography Club. Selected photographs will be displayed at the Art Gallery and featured on the college website.',
    publishedDate: '15 September 2026',
    updatedDate: null,
    department: 'KEC Photography Club',
    organizer: 'KEC Photography Club',
    important: false,
    featured: false,
    eventId: 'photography-exhibition',
    clubId: 'photography-club',
    officialLink: '#',
  },
  {
    id: 'academic-calendar-update',
    title: 'Academic Calendar Update — Mid-Term Examination Schedule',
    category: 'Academic',
    description:
      'The mid-term examination schedule for all departments has been revised. Students should check the updated timetable.',
    fullDescription:
      'The Academic Office has released the revised mid-term examination schedule for all departments. The examinations will commence from 20 October 2026.\n\nStudents are advised to review the updated timetable available on the college notice board and department portals. Any conflicts in the schedule should be reported to the Academic Office immediately.\n\nHall tickets will be distributed one week before the examinations begin.',
    publishedDate: '12 September 2026',
    updatedDate: '18 September 2026',
    department: 'KEC Academic Office',
    organizer: 'KEC Academic Office',
    important: true,
    featured: false,
    eventId: null,
    clubId: null,
    officialLink: null,
  },
  {
    id: 'culture-night-2026-recap',
    title: 'Culture Night 2026 — Recap and Highlights',
    category: 'General',
    description:
      'Culture Night 2026 was a grand success. Here\'s a recap of the performances and highlights from the evening.',
    fullDescription:
      'Culture Night 2026 was held on 30 August at the College Auditorium and was attended by over 400 students and faculty. The evening featured 18 performances including solo singing, group dance, drama, and poetry readings.\n\nThe best performance award went to the group dance team from the Department of Computer Science. The judges\' choice award was presented to the drama team from the Department of Electronics.\n\nPhotos and videos from the event are available on the college social media pages.',
    publishedDate: '2 September 2026',
    updatedDate: null,
    department: 'KEC Cultural Committee',
    organizer: 'KEC Cultural Committee',
    important: false,
    featured: false,
    eventId: 'culture-night-2026',
    clubId: 'cultural-club',
    officialLink: '#',
  },
  {
    id: 'annual-sports-day-2026',
    title: 'Annual Sports Day 2026 — Results and Highlights',
    category: 'Sports',
    description:
      'The Annual Sports Day was a grand success. Department of Computer Science emerged overall champions.',
    fullDescription:
      'The KEC Annual Sports Day 2026 was held on 22 August at the College Ground. Events included track and field, relays, and inter-department team games.\n\nThe Department of Computer Science emerged as the overall champions, followed by the Department of Electronics in second place and the Department of Mechanical Engineering in third.\n\nFull results and photographs are available on the college sports portal.',
    publishedDate: '24 August 2026',
    updatedDate: null,
    department: 'KEC Sports Department',
    organizer: 'KEC Sports Department',
    important: false,
    featured: false,
    eventId: 'annual-sports-day',
    clubId: 'sports-club',
    officialLink: '#',
  },
  {
    id: 'industry-4-0-recap',
    title: 'Guest Lecture: Industry 4.0 — Key Takeaways',
    category: 'Academic',
    description:
      'An expert talk on smart manufacturing, automation and the future of work. Here are the key takeaways from the session.',
    fullDescription:
      'The KEC Placement & Training Cell organized a guest lecture on Industry 4.0 on 18 August at the Main Auditorium. The session was led by industry experts who shared insights on smart manufacturing, automation, and emerging career opportunities.\n\nKey topics covered included IoT in manufacturing, AI-driven quality control, and the impact of automation on traditional engineering roles.\n\nStudents found the session highly informative and are encouraged to explore further resources shared by the speakers.',
    publishedDate: '20 August 2026',
    updatedDate: null,
    department: 'KEC Placement & Training Cell',
    organizer: 'KEC Placement & Training Cell',
    important: false,
    featured: false,
    eventId: 'industry-4-0-lecture',
    clubId: null,
    officialLink: '#',
  },
  {
    id: 'library-hours-extension',
    title: 'Library Hours Extended for Examination Period',
    category: 'General',
    description:
      'The KEC Central Library will remain open until 9:00 PM during the examination period to support student preparation.',
    fullDescription:
      'In preparation for the upcoming mid-term examinations, the KEC Central Library has extended its operating hours. The library will now remain open from 8:00 AM to 9:00 PM on all weekdays.\n\nWeekend hours will remain unchanged (9:00 AM – 5:00 PM). Additional study spaces have been arranged in the reading hall.\n\nStudents are reminded to return borrowed books on time to avoid overdue charges.',
    publishedDate: '10 September 2026',
    updatedDate: null,
    department: 'KEC Library',
    organizer: 'KEC Library',
    important: false,
    featured: false,
    eventId: null,
    clubId: null,
    officialLink: null,
  },
  {
    id: 'club-coordinator-changes',
    title: 'Club Coordinator Assignments Updated',
    category: 'Clubs',
    description:
      'Faculty coordinators for various student clubs have been updated for the academic year 2026–27.',
    fullDescription:
      'The Student Activities Council has announced updated faculty coordinator assignments for all student clubs for the academic year 2026–27.\n\nStudents are encouraged to reach out to their respective club coordinators for guidance, event approvals, and funding requests. The updated coordinator list is available on the student activities notice board.\n\nAny queries regarding club activities may be directed to the Student Activities Office.',
    publishedDate: '5 September 2026',
    updatedDate: null,
    department: 'Student Activities Council',
    organizer: 'Student Activities Council',
    important: false,
    featured: false,
    eventId: null,
    clubId: null,
    officialLink: null,
  },
];