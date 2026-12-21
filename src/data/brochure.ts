export interface ObjectiveItem {
  id: string;
  title: string;
  description: string;
  icon: 'ai' | 'twin' | 'bolt' | 'code' | 'globe' | 'wrench' | 'book';
}

export interface ScheduleDay {
  day: string;
  title: string;
  topics: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  organization: string;
  category: 'Academia' | 'Industry';
  badge: string;
  image: string;
  width: number;
  height: number;
}

export interface CommitteeMember {
  role: string;
  name: string;
  designation: string;
  highlight?: boolean;
}

export const BROCHURE_PDF_PATH = '/GEN_TWIN_STTP_Brochure_Seven_Resource_Persons.pdf';

export const HERO_TRACKS = [
  '6 Days Intensive',
  'Generative AI',
  'Digital Twins',
  'IoT & Simulation',
] as const;

export const QUICK_STATS = [
  {
    label: 'Programme Dates',
    value: '7th – 12th June 2027',
    note: '6 Full Training Days',
  },
  {
    label: 'Daily Schedule',
    value: '9:30 AM – 3:30 PM',
    note: 'Morning & Afternoon Sessions',
  },
  {
    label: 'Proposed Capacity',
    value: '60 Participants',
    note: 'Fee / Mode: To Be Announced',
  },
  {
    label: 'Expert Faculty',
    value: '7 Resource Persons',
    note: 'NITTTR, Amazon, Virtusa & Academia',
  },
] as const;

export const STTP_OBJECTIVES: ObjectiveItem[] = [
  {
    id: 'genai',
    title: 'Generative AI',
    description:
      'Explore modern neural architectures, Large Language Models (LLMs), advanced prompting strategies, and synthetic data generation.',
    icon: 'ai',
  },
  {
    id: 'digital-twins',
    title: 'Digital Twins',
    description:
      'Understand end-to-end twin architecture, IoT connectivity, multi-sensor data acquisition, physical-virtual simulation, and real-time monitoring.',
    icon: 'twin',
  },
  {
    id: 'ai-enabled-twins',
    title: 'AI-Enabled Twins',
    description:
      'Explore intelligent human-twin interaction, generative scenario simulation, and autonomous data-driven decision support systems.',
    icon: 'bolt',
  },
  {
    id: 'practical-skills',
    title: 'Practical Skills',
    description:
      'Gain hands-on experience using modern AI tools, Digital Twin simulation platforms, and real-world engineering data analysis techniques.',
    icon: 'code',
  },
  {
    id: 'multidisciplinary',
    title: 'Multidisciplinary Applications',
    description:
      'Explore high-impact deployments across smart manufacturing, civil infrastructure, electronics systems, and precision healthcare.',
    icon: 'globe',
  },
  {
    id: 'problem-solving',
    title: 'Industry Problem Solving',
    description:
      'Address real industrial challenges including predictive maintenance, process optimization, and high-fidelity virtual modelling.',
    icon: 'wrench',
  },
  {
    id: 'research-innovation',
    title: 'Research and Innovation',
    description:
      'Identify emerging interdisciplinary project opportunities, grant-worthy problem statements, and future academic-industry research directions.',
    icon: 'book',
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    day: '01',
    title: 'GenAI Foundations & Responsible AI',
    topics:
      'GenAI fundamentals, Large Language Models (LLMs), prompt engineering, Retrieval-Augmented Generation (RAG), and responsible AI.',
  },
  {
    day: '02',
    title: 'Synthetic Data & Scenario Engineering',
    topics:
      'Synthetic data generation, edge-case scenario creation, and practical engineering applications.',
  },
  {
    day: '03',
    title: 'Digital Twin Architecture & IoT Simulation',
    topics:
      'Digital Twin architecture, IoT integration, smart sensors, real-time telemetry, and system simulation.',
  },
  {
    day: '04',
    title: 'Industrial & Multidisciplinary Virtual Modelling',
    topics:
      'Industrial and multidisciplinary Digital Twin applications and virtual modelling across key engineering sectors.',
  },
  {
    day: '05',
    title: 'GenAI-Twin Convergence & Predictive Maintenance',
    topics:
      'GenAI integration with Digital Twins, predictive maintenance pipelines, and intelligent anomaly monitoring.',
  },
  {
    day: '06',
    title: 'Industry 4.0/5.0, Research Trends & Project Assessment',
    topics:
      'Industry 4.0/5.0 paradigms, emerging research trends, integrated hands-on project, technical assessment, and valedictory session.',
  },
];

export const LEARNING_OUTCOMES = [
  'Understand Generative AI concepts, architectures, applications and limitations.',
  'Gain practical knowledge of Digital Twin architecture, IoT, sensor data acquisition and simulation.',
  'Integrate Generative AI with Digital Twins for synthetic data generation, scenario simulation and intelligent interaction.',
  'Explore and implement basic AI-assisted Digital Twin models using suitable tools and platforms.',
  'Identify engineering and industrial problems suited to AI-enabled Digital Twins.',
  'Explore predictive maintenance, intelligent monitoring and data-driven decision-making.',
  'Identify interdisciplinary research topics and industry-oriented project opportunities.',
  'Build collaborative connections among faculty, researchers and industry professionals.',
] as const;

export const RESOURCE_PERSONS: Speaker[] = [
  {
    id: 'subha',
    name: 'Dr. T. Subha',
    role: 'Associate Professor',
    organization: 'NITTTR Chennai, Department of Educational Media and Technology',
    category: 'Academia',
    badge: 'Academia • NITTTR',
    image: '/assets/speaker-1.jpg',
    width: 253,
    height: 294,
  },
  {
    id: 'karthik',
    name: 'Karthik N R',
    role: 'System Development Engineer II (AWS Quick)',
    organization: 'Amazon Development Centre India, Ltd., Chennai',
    category: 'Industry',
    badge: 'Industry • AWS',
    image: '/assets/speaker-2.jpg',
    width: 255,
    height: 294,
  },
  {
    id: 'sivasubramanian',
    name: 'Mr. Sivasubramanian M',
    role: 'Founder and CEO',
    organization: 'SS40 Network Private Limited',
    category: 'Industry',
    badge: 'Industry • Founder',
    image: '/assets/speaker-3.jpg',
    width: 257,
    height: 294,
  },
  {
    id: 'bharathi',
    name: 'Dr. B. Bharathi',
    role: 'Director, Academic Affairs, Accreditation and Quality Assurance',
    organization: 'Sathyabama Institute of Science and Technology, Chennai',
    category: 'Academia',
    badge: 'Academia • Leadership',
    image: '/assets/speaker-4.jpg',
    width: 254,
    height: 294,
  },
  {
    id: 'rajkumar',
    name: 'Mr. Rajkumar Sivasubramanian',
    role: 'Associate Director',
    organization: 'Virtusa',
    category: 'Industry',
    badge: 'Industry • Virtusa',
    image: '/assets/speaker-5.jpg',
    width: 268,
    height: 294,
  },
  {
    id: 'arun-prakash',
    name: 'Mr. Arun Prakash Nandabalan',
    role: 'Associate Architect',
    organization: 'Virtusa',
    category: 'Industry',
    badge: 'Industry • Virtusa',
    image: '/assets/speaker-6.jpg',
    width: 251,
    height: 289,
  },
  {
    id: 'ganapathy',
    name: 'Dr. S. Ganapathy',
    role: 'Associate Professor, Department of Computer Science and Engineering',
    organization:
      'National Institute of Technical Teachers Training and Research (NITTTR), Bhopal, Madhya Pradesh',
    category: 'Academia',
    badge: 'Academia • NITTTR',
    image: '/assets/speaker-7.jpg',
    width: 267,
    height: 294,
  },
];

export const DEPARTMENT_TECHNOLOGIES = [
  'Big Data Analytics',
  'Internet of Things',
  'Design Thinking',
  'Blockchain Technology',
  'Artificial Intelligence',
  'Cloud Computing',
  'Machine Learning',
  'Full Stack Development',
  'Data Science',
] as const;

export const DEPARTMENT_MISSIONS = [
  {
    code: 'M1',
    text: 'Accelerate the learning process by collaborating undergraduate fundamentals and postgraduate focused learning and research.',
  },
  {
    code: 'M2',
    text: 'Tie-up with industries to facilitate advanced real-time projects and internships to bridge gaps between industry and academics.',
  },
  {
    code: 'M3',
    text: 'Impart research mindset to provoke innovative thoughts and be responsible for inventions benefitting society.',
  },
  {
    code: 'M4',
    text: 'Inculcate moral and ethical values as a part of curriculum to enable interpersonal skills.',
  },
] as const;

export const ORGANISING_COMMITTEE: CommitteeMember[] = [
  {
    role: 'Chief Patron',
    name: 'Dr. Sai Prakash LeoMuthu',
    designation: 'Chairman & CEO, Sairam Institutions',
    highlight: true,
  },
  {
    role: 'Patron',
    name: 'Dr. J. Raja',
    designation: 'Principal, Sri Sairam Engineering College',
  },
  {
    role: 'Patron',
    name: 'Dr. A. Rajendra Prasad',
    designation: 'Dean (Student Affairs), Sri Sairam Engineering College',
  },
  {
    role: 'Applicant',
    name: 'Dr. M. Nithya',
    designation:
      'Professor & Head, Dept. of Computer Science and Engineering (5 Years Integrated)',
    highlight: true,
  },
  {
    role: 'Coordinator',
    name: 'Dr. A. Sai Sabitha',
    designation:
      'Professor, Dept. of Computer Science and Engineering (5 Years Integrated)',
    highlight: true,
  },
];

export const COORDINATOR_CONTACT = {
  name: 'Dr. A. Sai Sabitha',
  role: 'Professor',
  department: 'Department of Computer Science and Engineering (5 Years Integrated)',
  institution: 'Sri Sairam Engineering College, Chennai - 600 044',
  phoneDisplay: '+91 98719 61589',
  phoneHref: 'tel:+919871961589',
  email: 'saisabitha.cj@sairam.edu.in',
} as const;
