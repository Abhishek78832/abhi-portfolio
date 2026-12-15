// ------------------------------------------------------------------
// All personal details live in this one file.
// ------------------------------------------------------------------

export const profile = {
  name: 'Abhishek Maurya',
  role: 'Aspiring Cybersecurity Professional',
  headline: 'Securing networks, one packet at a time.',
  intro:
    'Curious how attacks move, and how to stop them. Ready to start my cybersecurity career.',
  focus: ['Network security', 'Ethical hacking', 'Traffic analysis', 'Linux'],
  cvFile: '/Abhishek_Maurya_CV.pdf',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I am a Computer Engineering student passionate about Cybersecurity, Network Security, and Ethical Hacking. I have hands-on experience with Kali Linux, Wireshark, TCP/IP, Cisco Packet Tracer, and Python scripting.',
    'I enjoy understanding how networks operate, analysing traffic, and identifying potential security threats. Currently, I am developing a Python-based Network Sniffer that captures live network traffic, analyses packet information, maps IP addresses to domains, identifies IP ownership, and presents insights through interactive dashboards and exportable reports.',
    'I am continuously strengthening my practical cybersecurity skills and looking to begin my career in a Security Operations Centre (SOC) or Network Security role, where I can contribute, learn, and grow as a cybersecurity professional.',
  ],
  facts: [
    { label: 'Focus', value: 'Network security and traffic analysis' },
    { label: 'Currently learning', value: 'Ethical hacking' },
    { label: 'Languages', value: 'English, Hindi' },
    { label: 'Location', value: 'Mumbai, Maharashtra' },
    { label: 'Availability', value: 'Entry-level roles, open to remote' },
  ],
}

export const skills = [
  {
    title: 'Cybersecurity',
    blurb: 'Tools and techniques for finding and reading suspicious activity.',
    items: ['Kali Linux', 'Wireshark', 'Linux Command Line', 'Packet Analysis', 'Network Traffic Analysis', 'Ethical Hacking (in training)'],
  },
  {
    title: 'Networking',
    blurb: 'How traffic moves, and how to read it.',
    items: ['TCP/IP', 'OSI Model', 'IP Addressing', 'Subnetting', 'Routing and Switching', 'VLAN', 'DHCP', 'RIP', 'OSPF', 'BGP', 'SSH', 'Telnet', 'Cisco Packet Tracer'],
  },
  {
    title: 'Programming Languages',
    blurb: 'What I build with.',
    items: ['Python', 'C', 'C++', 'Dart'],
  },
  {
    title: 'Databases',
    blurb: 'Where the data lives.',
    items: ['MySQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'Tools and Frameworks',
    blurb: 'Day-to-day development tools.',
    items: ['GitHub', 'VS Code', 'Flutter', 'REST APIs'],
  },
  {
    title: 'Core Concepts',
    blurb: 'Fundamentals behind the code.',
    items: ['Data Structures and Algorithms (DSA)', 'API Testing'],
  },
]

export const projects = [
  {
    title: 'Python Network Sniffer',
    featured: true,
    description:
      'A packet capture and analysis tool with a command-line mode, a desktop GUI and a Streamlit dashboard. It captures live traffic, builds an IP-to-domain map from DNS replies, enriches each address with ISP, organization and country, and exports everything to CSV and PCAP.',
    highlights: [
      'Background capture thread keeps the interface responsive',
      'BPF filters for protocol, host and port',
      'Live charts: protocol mix, top talkers, packets per second',
    ],
    github: 'https://github.com/Abhishek78832/network_sniffer', // check this repo name
  },
]

export const education = [
  {
    title: 'B.E. Computer Engineering | CGPA: 7.3',
    place: 'ARMIET, Mumbai University',
    period: 'Expected 2027',
    detail: '',
  },
  {
    title: 'HSC | 74%',
    place: "Bhavan's College",
    period: '2023',
    detail: '',
  },
  {
    title: 'SSC | 89%',
    place: 'Shivner Vidya Mandir',
    period: '2021',
    detail: '',
  },
]

// Status can be Completed, In progress or Planned.
export const certifications = [
  { name: 'Cybersecurity Training', issuer: 'IT Vedant', status: 'In progress' },
  { name: 'Python', issuer: 'ARMIET College Training Camp', status: 'Completed' },
  { name: 'Data Structures and Algorithms', issuer: 'Apna College', status: 'Completed' },
  { name: 'Flutter Development', issuer: 'Just Academy', status: 'Completed' },
]

export const contact = {
  email: 'abhimaur7890@gmail.com',
  links: [
    { key: 'github', label: 'GitHub', handle: 'github.com/Abhishek78832', url: 'https://github.com/Abhishek78832' },
    { key: 'linkedin', label: 'LinkedIn', handle: 'linkedin.com/in/abhis', url: 'https://www.linkedin.com/in/abhis' },
  ],
}