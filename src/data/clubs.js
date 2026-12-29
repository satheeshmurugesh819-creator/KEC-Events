export const CLUB_CATEGORIES = [
  'All',
  'Technical',
  'AI & Technology',
  'Cultural',
  'Sports',
  'Entrepreneurship',
  'Literary',
  'Photography',
  'Social & Community',
  'Other',
];

const PHOTOGRAPHY_IMAGE = '/images/clubs/photography.svg';

export const CLUBS = [
  {
    id: 'coding-club',
    name: 'Coding Club',
    category: 'Technical',
    image: '/images/clubs/technical.svg',
    shortDescription:
      'A community for students interested in programming, competitive coding and software development.',
    description:
      'The Coding Club brings together students who love writing code. From competitive programming to building real-world software, the club runs a year-round calendar of coding contests, practice sessions and project nights that help members grow as developers.',
    mission:
      'To build a strong culture of programming on campus and help every member become a confident, job-ready developer.',
    activities: [
      'Coding contests',
      'Programming workshops',
      'DSA sessions',
      'Coding challenges',
    ],
    coordinator: 'Prof. S. Ramesh',
    department: 'Department of Computer Science & Engineering',
    contact: '+91 90000 00101',
    email: 'codingclub@kec.ac.in',
  },
  {
    id: 'ai-ml-club',
    name: 'AI & ML Club',
    category: 'AI & Technology',
    image: '/images/clubs/ai.svg',
    shortDescription:
      'A student community focused on Artificial Intelligence, Machine Learning and emerging technologies.',
    description:
      'The AI & ML Club is a community of learners exploring intelligence-driven systems. Members dive into machine learning models, data pipelines and AI-based projects, transforming curiosity into real prototypes and research.',
    mission:
      'To make AI and ML approachable for every student and nurture the next generation of innovators.',
    activities: ['AI workshops', 'ML projects', 'AI hackathons', 'Tech talks'],
    coordinator: 'Prof. N. Kavitha',
    department: 'Department of Computer Science & Engineering',
    contact: '+91 90000 00102',
    email: 'aimlclub@kec.ac.in',
  },
  {
    id: 'robotics-club',
    name: 'Robotics Club',
    category: 'Technical',
    image: '/images/clubs/technical.svg',
    shortDescription:
      'Hands-on enthusiasts building and racing robots, drones and automated systems.',
    description:
      'The Robotics Club is where theory meets motion. Members design, build and test robots — from line followers and Arduino projects to fully autonomous systems — competing in national and inter-college competitions.',
    mission:
      'To give every member a hands-on foundation in electronics, embedded systems and automation.',
    activities: [
      'Robotics workshops',
      'Arduino projects',
      'Automation',
      'Robotics competitions',
    ],
    coordinator: 'Mr. Vikram Teja',
    department: 'Department of Mechanical Engineering',
    contact: '+91 90000 00103',
    email: 'roboticsclub@kec.ac.in',
  },
  {
    id: 'cultural-club',
    name: 'Cultural Club',
    category: 'Cultural',
    image: '/images/clubs/cultural.svg',
    shortDescription:
      'The heartbeat of campus entertainment — dance, music, drama and college fests.',
    description:
      'The Cultural Club organizes performances, fests and talent events that bring the campus together. From dance and music to drama and stage production, it is the perfect stage for creative expression.',
    mission:
      'To celebrate student talent and create memories through vibrant cultural programs.',
    activities: ['Cultural programs', 'Dance', 'Music', 'Drama', 'College fests'],
    coordinator: 'Ms. Divya Reddy',
    department: 'Department of Humanities & Sciences',
    contact: '+91 90000 00104',
    email: 'culturalclub@kec.ac.in',
  },
  {
    id: 'sports-club',
    name: 'Sports Club',
    category: 'Sports',
    image: '/images/clubs/sports.svg',
    shortDescription:
      'Cricket, volleyball, kabaddi, athletics and everything that keeps campus active.',
    description:
      'The Sports Club promotes fitness, teamwork and healthy competition through regular practice, intra-college leagues and participation in inter-college tournaments.',
    mission:
      'To keep every student active and represent KEC proudly in sporting arenas.',
    activities: [
      'Cricket',
      'Volleyball',
      'Kabaddi',
      'Athletics',
      'Sports competitions',
    ],
    coordinator: 'Mr. K. Raju',
    department: 'Department of Physical Education',
    contact: '+91 90000 00105',
    email: 'sportsclub@kec.ac.in',
  },
  {
    id: 'entrepreneurship-club',
    name: 'Entrepreneurship Club',
    category: 'Entrepreneurship',
    image: '/images/clubs/entrepreneurship.svg',
    shortDescription:
      'A launchpad for student startups, business ideas and innovation.',
    description:
      'The Entrepreneurship Club connects students with mentors, investors and founders. It runs ideation sprints, pitching competitions and business workshops that turn ideas into ventures.',
    mission:
      'To foster an entrepreneurial mindset and support student founders from idea to launch.',
    activities: [
      'Startup ideas',
      'Business workshops',
      'Pitching events',
      'Entrepreneurship sessions',
    ],
    coordinator: 'Prof. R. Suresh',
    department: 'Department of Management Studies',
    contact: '+91 90000 00106',
    email: 'eclub@kec.ac.in',
  },
  {
    id: 'literary-club',
    name: 'Literary Club',
    category: 'Literary',
    image: '/images/clubs/literary.svg',
    shortDescription:
      'Debates, essays, poetry, public speaking and the love of language.',
    description:
      'The Literary Club is home to words — spoken, written and performed. It organizes debates, writing contests, poetry evenings and quiz competitions that sharpen communication and critical thinking.',
    mission:
      'To give every voice a platform and celebrate the power of language.',
    activities: [
      'Debates',
      'Essay writing',
      'Public speaking',
      'Poetry',
      'Quiz competitions',
    ],
    coordinator: 'Ms. A. Preethi',
    department: 'Department of English',
    contact: '+91 90000 00107',
    email: 'literaryclub@kec.ac.in',
  },
  {
    id: 'photography-club',
    name: 'Photography Club',
    category: 'Photography',
    image: PHOTOGRAPHY_IMAGE,
    shortDescription:
      'Capturing campus life through competitions, photo walks and event coverage.',
    description:
      'The Photography Club documents every moment of college life. Members learn the craft of composition and editing, cover college events, and showcase their best work in exhibitions.',
    mission:
      'To help members see the world with a creative eye and capture stories in every frame.',
    activities: [
      'Photography competitions',
      'Event photography',
      'Photo walks',
      'Creative editing',
    ],
    coordinator: 'Ms. Sneha Varma',
    department: 'Department of Computer Science & Engineering',
    contact: '+91 90000 00108',
    email: 'photoclub@kec.ac.in',
  },
  {
    id: 'social-club',
    name: 'Social Impact Club',
    category: 'Social & Community',
    image: '/images/clubs/social.svg',
    shortDescription:
      'Service-focused student community driving outreach, drives and awareness campaigns.',
    description:
      'The Social Impact Club organizes community outreach, cleanliness drives, blood donation camps and awareness programs that channel student energy toward meaningful social change.',
    mission:
      'To build socially responsible engineers who give back to the community.',
    activities: [
      'Community outreach',
      'Blood donation camps',
      'Green campus drives',
      'Awareness campaigns',
    ],
    coordinator: 'Ms. B. Lakshmi',
    department: 'NSS Cell',
    contact: '+91 90000 00109',
    email: 'socialclub@kec.ac.in',
  },
  {
    id: 'quiz-trivia-society',
    name: 'Quiz & Trivia Society',
    category: 'Other',
    image: '/images/clubs/other.svg',
    shortDescription:
      'Trivia nights, quiz fests and rapid-fire brain battles across every subject.',
    description:
      'The Quiz & Trivia Society turns facts into fun. It runs inter-college quiz fests, theme trivia nights and rapid-fire rounds covering technology, science, sports and general knowledge.',
    mission:
      'To make learning playful and bring the sharpest minds on campus to the same stage.',
    activities: [
      'Trivia nights',
      'Quiz fests',
      'Rapid-fire rounds',
      'Inter-college quizzing',
    ],
    coordinator: 'Mr. P. Kiran',
    department: 'Department of Electronics & Communication Engineering',
    contact: '+91 90000 00110',
    email: 'quizclub@kec.ac.in',
  },
];