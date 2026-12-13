export interface Project {
  id: string;
  title: string;
  category: 'Web & Database' | 'AI & Algorithms' | 'Robotics & Hardware';
  shortDescription: string;
  fullDescription: string;
  visualType: 'ai-navigation' | 'cultural-club' | 'art-gallery' | 'line-robot';
  tags: string[];
  highlight: string;
  context: string;
  role: string;
  highlights: string[];
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  category: string;
  description: string;
  activities: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  note?: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    context: string;
    tags: string[];
  }[];
}

export interface FocusArea {
  id: string;
  number: string;
  title: string;
  description: string;
  points: string[];
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Somir Singha',
    initials: 'SS',
    title: 'Computer Science & Engineering Student',
    subtitle: 'Aspiring Software Developer',
    specialty: 'Software Development · Backend · Artificial Intelligence · Problem Solving',
    bio: 'Motivated Computer Science and Engineering student at Metropolitan University with a strong interest in software development, problem-solving, and emerging technologies. Experienced in academic software projects, programming, and database management. Active in university leadership, BNCC, cultural activities, and Model United Nations. Possesses teamwork, communication, organizational, and leadership skills, with a strong willingness to learn and grow as a software professional.',
    avatar: '/src/assets/images/avatar_developer_somir_1792849219114.jpg',
    cvPdfUrl: '/assets/aistudio/Untitled_document__3__ea3bfd2f.pdf',
    email: 'sinhasomir99@gmail.com',
    phone: '01915701018',
    address: 'Modina Market, Sylhet, Bangladesh',
    locationShort: 'Sylhet, Bangladesh',
    university: 'Metropolitan University (60th Batch)',
    status: 'Open to Internships, Junior Developer Roles & Software Projects',
    socials: {
      github: 'https://github.com/somirsingha-130',
      githubHandle: 'somirsingha-130',
      email: 'mailto:sinhasomir99@gmail.com',
      phone: 'tel:01915701018',
    },
  },

  highlights: [
    {
      label: 'Current Degree',
      value: 'B.Sc. CSE',
      context: 'Metropolitan University · 60th Batch',
    },
    {
      label: 'Academic Projects',
      value: '4+',
      context: 'AI navigation, web platforms & robotics',
    },
    {
      label: 'Leadership Roles',
      value: '4',
      context: 'BNCC CPL, Vice President & Cultural Secretary',
    },
    {
      label: 'Competitions',
      value: 'IMUPC & MUN',
      context: '3× MUMUN conferences & hackathons',
    },
  ],

  careerInterests: [
    {
      id: 'software-dev',
      number: '01',
      title: 'Software Development',
      description:
        'Building reliable, well-structured software applications across web and desktop environments using clean object-oriented design and foundational programming principles.',
      points: [
        'Object-Oriented Programming in Java, C++, and Python',
        'Clean code structure and modular application design',
        'Full-cycle academic project development in VS Code & NetBeans',
      ],
    },
    {
      id: 'backend-db',
      number: '02',
      title: 'Backend & Database Management',
      description:
        'Designing relational database schemas and server-side application logic that store, query, and manage structured organizational data securely and efficiently.',
      points: [
        'Server-side application logic with Node.js and JavaScript',
        'Relational schema modeling and queries in MySQL & SQL',
        'Database Management Systems (DBMS) principles and CRUD workflows',
      ],
    },
    {
      id: 'ai-algorithms',
      number: '03',
      title: 'Artificial Intelligence & Problem Solving',
      description:
        'Applying Data Structures, Algorithms, and intelligent search techniques to solve real-world routing, optimization, and competitive programming challenges.',
      points: [
        'Data Structures & Algorithms (DSA) in C and C++',
        'Intelligent route-finding concepts for campus navigation',
        'Competitive programming experience at IMUPC and hackathons',
      ],
    },
    {
      id: 'leadership-collab',
      number: '04',
      title: 'Team Leadership & Communication',
      description:
        'Combining technical execution with strong organizational, public speaking, and team coordination capabilities honed across campus societies and cadet training.',
      points: [
        'Cadet Platoon Leader (CPL) discipline & team leadership in BNCC',
        'Event coordination as Vice President (MU Cultural Club) & CSE Cultural Secretary',
        'Research, negotiation & public speaking across 3 MUN conferences',
      ],
    },
  ] as FocusArea[],

  projects: [
    {
      id: 'ai-campus-navigation',
      title: 'AI Campus Navigation System',
      category: 'AI & Algorithms',
      shortDescription:
        'An academic software project focused on AI-based campus navigation, applying algorithmic problem-solving and intelligent route-finding techniques.',
      fullDescription:
        'Developed as an academic project exploring how artificial intelligence and graph-based route-finding algorithms can help students, faculty, and visitors navigate campus buildings and pathways efficiently.',
      visualType: 'ai-navigation',
      tags: ['Artificial Intelligence', 'Algorithms', 'Pathfinding', 'Problem Solving'],
      highlight: 'Applied intelligent route-finding & algorithmic problem-solving to campus navigation',
      context: 'Academic Project · Metropolitan University',
      role: 'Developer',
      highlights: [
        'Developed an academic project focused on AI-based campus navigation.',
        'Applied algorithmic problem-solving concepts to map and compute navigation paths.',
        'Explored intelligent route-finding and navigation techniques for campus environments.',
      ],
    },
    {
      id: 'mu-cultural-club',
      title: 'MU Cultural Club Management System',
      category: 'Web & Database',
      shortDescription:
        'A web-based management platform built to organize, schedule, and streamline Metropolitan University Cultural Club activities using frontend, backend, and database technologies.',
      fullDescription:
        'A comprehensive web application tailored for university cultural club administration. Built to centralize member coordination, event planning, and cultural program scheduling with integrated frontend, backend, and relational database layers.',
      visualType: 'cultural-club',
      tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js', 'MySQL'],
      highlight: 'Full-stack academic web platform organizing university cultural club operations',
      context: 'Academic Project · Web & Database',
      role: 'Full-Stack Academic Developer',
      highlights: [
        'Developed a web-based platform for managing university cultural club activities.',
        'Worked across frontend, backend, and database technologies in a unified workflow.',
        'Implemented features for organizing, tracking, and managing cultural events and participants.',
      ],
    },
    {
      id: 'art-gallery-management',
      title: 'Art Gallery Management System',
      category: 'Web & Database',
      shortDescription:
        'A database-driven web application for cataloging and managing art gallery records, built with HTML, CSS, Bootstrap, Node.js, and MySQL.',
      fullDescription:
        'A structured database-driven web platform designed to store, query, and manage artwork records, exhibition information, and artist entries cleanly through a responsive web interface backed by Node.js and MySQL.',
      visualType: 'art-gallery',
      tags: ['HTML', 'CSS', 'Bootstrap', 'Node.js', 'MySQL', 'SQL'],
      highlight: 'End-to-end relational DBMS web application with Node.js and MySQL',
      context: 'Academic Project · DBMS',
      role: 'Web & Database Developer',
      highlights: [
        'Developed a database-driven web application for managing art gallery information.',
        'Built responsive frontend views using HTML, CSS, and Bootstrap.',
        'Connected Node.js backend routes with a structured MySQL database for persistent record management.',
      ],
    },
    {
      id: 'line-following-robot',
      title: 'Line Following Robot',
      category: 'Robotics & Hardware',
      shortDescription:
        'An autonomous hardware robotics project utilizing infrared (IR) sensors and PID-based control concepts for accurate track following.',
      fullDescription:
        'Hands-on robotics project integrating infrared sensor arrays with proportional-integral-derivative (PID) feedback control logic to detect path deviations and adjust motor steering dynamically in real time.',
      visualType: 'line-robot',
      tags: ['IR Sensors', 'PID Control', 'Embedded Logic', 'Robotics'],
      highlight: 'Real-time path correction using IR sensor feedback and PID control concepts',
      context: 'Academic Robotics Project',
      role: 'Hardware & Control Developer',
      highlights: [
        'Worked on a robotics project using IR sensors for line and surface contrast detection.',
        'Applied PID-based control concepts to smooth turns and minimize path oscillation.',
        'Tested hardware calibration and sensor-to-motor response under varying track conditions.',
      ],
    },
  ] as Project[],

  skills: [
    {
      category: 'Programming Languages',
      skills: [
        {
          name: 'C & C++',
          context: 'Core & Competitive Programming',
          tags: ['Data Structures', 'Algorithms', 'Problem Solving', 'IMUPC'],
        },
        {
          name: 'Java',
          context: 'Object-Oriented Programming',
          tags: ['OOP', 'Classes & Inheritance', 'NetBeans'],
        },
        {
          name: 'Python',
          context: 'Scripting & AI Concepts',
          tags: ['Algorithms', 'Problem Solving', 'Logic'],
        },
      ],
    },
    {
      category: 'Web & Backend Technologies',
      skills: [
        {
          name: 'HTML, CSS & Bootstrap',
          context: 'Frontend Structure & Styling',
          tags: ['Responsive Layouts', 'UI Components', 'Web Forms'],
        },
        {
          name: 'JavaScript',
          context: 'Client & Server Scripting',
          tags: ['DOM Manipulation', 'Async Logic', 'ES6+'],
        },
        {
          name: 'Node.js',
          context: 'Backend Development',
          tags: ['Server Logic', 'Database Integration', 'Web Platforms'],
        },
      ],
    },
    {
      category: 'Databases & Core CS Knowledge',
      skills: [
        {
          name: 'MySQL & SQL',
          context: 'Database Management',
          tags: ['Schema Design', 'Queries & Joins', 'DBMS'],
        },
        {
          name: 'OOP, DSA & DBMS',
          context: 'Computer Science Foundations',
          tags: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'Database Systems'],
        },
      ],
    },
    {
      category: 'Development Tools',
      skills: [
        {
          name: 'VS Code',
          context: 'Primary Code Editor',
          tags: ['Web Development', 'Node.js', 'Python'],
        },
        {
          name: 'Code::Blocks & NetBeans',
          context: 'C/C++ & Java IDEs',
          tags: ['C/C++ Debugging', 'Java Development'],
        },
      ],
    },
  ] as SkillCategory[],

  softSkills: [
    'Leadership and Team Management',
    'Problem Solving',
    'Communication and Public Speaking',
    'Event Management and Coordination',
    'Teamwork and Collaboration',
    'Adaptability and Quick Learning',
  ],

  languages: [
    { language: 'Bangla', proficiency: 'Native' },
    { language: 'English', proficiency: 'Intermediate' },
  ] as LanguageItem[],

  otherActivities: [
    'Participated in IMUPC (Inter Metropolitan University Programming Contest)',
    'Participated in hackathons',
    'Interested in programming, teaching, music, and community activities',
  ],

  leadership: [
    {
      id: 'bncc',
      organization: 'Bangladesh National Cadet Corps (BNCC)',
      role: 'Cadet Platoon Leader (CPL)',
      category: 'Discipline & Leadership',
      description:
        'Led cadet platoons while actively participating in leadership, institutional discipline, and structured training programs.',
      activities: [
        'Served as Cadet Platoon Leader (CPL) coordinating platoon drills and responsibilities.',
        'Participated in leadership, discipline, training, and institutional activities.',
      ],
    },
    {
      id: 'mu-cultural',
      organization: 'MU Cultural Club',
      role: 'Vice President',
      category: 'University Leadership',
      description:
        'Directed club operations, cultural event planning, and cross-team coordination across university-wide cultural programs.',
      activities: [
        'Involved in cultural event planning, coordination, and team management.',
        'Led teams to organize and execute successful university cultural events.',
      ],
    },
    {
      id: 'cse-society',
      organization: 'Metropolitan University CSE Society',
      role: 'Cultural Secretary',
      category: 'Departmental Leadership',
      description:
        'Represented the Computer Science & Engineering department by organizing performers and cultural segments for departmental events.',
      activities: [
        'Coordinated performers and cultural activities for departmental programs.',
        'Collaborated with faculty and student committee members on event logistics.',
      ],
    },
    {
      id: 'mun',
      organization: 'Model United Nations (MUMUN)',
      role: 'Conference Participant (3 Conferences)',
      category: 'Public Speaking & Diplomacy',
      description:
        'Participated in three Model United Nations conferences, sharpening policy research, structured debate, and collaborative diplomacy.',
      activities: [
        'Participated in three MUN conferences (MUMUN).',
        'Developed public speaking, negotiation, research, and teamwork skills.',
      ],
    },
  ] as LeadershipItem[],

  education: [
    {
      id: 'bsc-cse',
      period: 'Currently Studying · 60th Batch',
      degree: 'Bachelor of Science in Computer Science & Engineering (CSE)',
      institution: 'Metropolitan University',
      location: 'Sylhet, Bangladesh',
      note: 'Core coursework: OOP, Data Structures & Algorithms, Database Management Systems',
    },
    {
      id: 'hsc',
      period: 'Higher Secondary Certificate (HSC)',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Chunarughat Government College',
      location: 'Bangladesh',
    },
    {
      id: 'ssc',
      period: 'Secondary School Certificate (SSC)',
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Rajar Bazar Government High School',
      location: 'Bangladesh',
    },
  ] as EducationItem[],
};
