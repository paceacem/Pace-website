/**
 * PACE Website — Shared Data
 * Centralized content for future CMS / API migration
 */

globalThis.PACE_DATA = {
  site: {
    name: "PACE",
    fullName: "Project Association for Computer and Electronics",
    college: "Advanced College of Engineering and Management",
    collegeShort: "ACEM",
    department: "Department of Computer and Electronics Engineering",
    location: "Kalanki, Kathmandu, Nepal",
    email: "pace@acem.edu.np",
    phone: "9741685837",
    established: "2000",
  },

  focusAreas: [
    { title: "Software Development", description: "Build web, mobile, and desktop applications with modern tools and best practices.", icon: "code" },
    { title: "Electronics", description: "Design circuits, analyze signals, and bring hardware ideas to life on the bench.", icon: "cpu" },
    { title: "Embedded Systems", description: "Program microcontrollers and integrate sensors for real-world control systems.", icon: "chip" },
    { title: "Robotics", description: "Combine mechanics, electronics, and software to create intelligent machines.", icon: "bot" },
    { title: "Artificial Intelligence", description: "Explore machine learning, computer vision, and data-driven engineering.", icon: "brain" },
    { title: "IoT & Innovation", description: "Connect devices, collect data, and prototype solutions for everyday challenges.", icon: "wifi" },
  ],

  events: [
    {
      id: "protobytes-hackathon",
      title: "Protobytes Hackathon",
      date: "Date: TBD",
      location: "ACEM Campus",
      category: "Hackathon",
      status: "upcoming",
      description: "Our flagship annual hackathon. Teams conceptualize and build hardware/software prototypes solving local challenges within a limited timeframe.",
      image: "",
    },
    {
      id: "embedded-workshop",
      title: "Embedded Systems Workshop",
      date: "Date: TBD",
      location: "ECE Lab",
      category: "Workshop",
      status: "upcoming",
      description: "Hands-on boot camp on microcontrollers, sensor interfacing, breadboard assembly, and introductory IoT integration.",
      image: "",
    },
    {
      id: "git-seminar",
      title: "Git & Collaborative Dev Seminar",
      date: "Date: TBD",
      location: "Seminar Hall",
      category: "Training",
      status: "upcoming",
      description: "Interactive seminar on Git workflows, merge conflict resolution, and effective open-source contribution practices.",
      image: "",
    },
    {
      id: "techfest-prep",
      title: "Techfest Preparation Camp",
      date: "Past Event",
      location: "ACEM Campus",
      category: "Competition",
      status: "past",
      description: "Intensive preparation sessions for national and international technical festivals including IIT Bombay Techfest.",
      image: "",
    },
  ],

  leadership: [
    { name: "Biraj Pandey", role: "President", photo: "", bio: "Leading PACE with a vision for practical engineering excellence and community growth.", linkedin: "https://www.linkedin.com/company/paceacem/", github: "", email: "" },
    { name: "Thaneshwor Chaudhary", role: "Vice President", photo: "", bio: "Coordinating club operations and fostering collaboration across technical domains.", linkedin: "https://www.linkedin.com/company/paceacem/", github: "", email: "" },
    { name: "Anushka Aryal", role: "Technical Lead", photo: "", bio: "Driving technical workshops, project mentorship, and hands-on learning initiatives.", linkedin: "https://www.linkedin.com/company/paceacem/", github: "", email: "" },
  ],

  members: [
    { id: 1, name: "Biraj Pandey", role: "President", category: "executive", group: "Executive Committee", photo: "assets/images/members/biraj-pandey.jpg", department: "Electronics & Computer Engineering" },
    { id: 2, name: "Thaneshwor Chaudhary", role: "Vice-President", category: "executive", group: "Executive Committee", photo: "assets/images/members/thaneshwor-chaudhary.jpg", department: "Electronics & Computer Engineering" },
    { id: 3, name: "Anushka Aryal", role: "Secretary", category: "executive", group: "Executive Committee", photo: "assets/images/members/anushka-aryal.jpg", department: "Electronics & Computer Engineering" },
    { id: 4, name: "Apekchhaya Bhattarai", role: "Joint Secretary", category: "executive", group: "Executive Committee", photo: "assets/images/members/apekchhaya-bhattarai.jpg", department: "Electronics & Computer Engineering" },
    { id: 5, name: "Praphul Dahal", role: "Vice Secretary", category: "executive", group: "Executive Committee", photo: "", department: "Electronics & Computer Engineering" },
    { id: 6, name: "Aayusha Kunwor", role: "Treasurer", category: "executive", group: "Executive Committee", photo: "assets/images/members/aayusha-kunwor.jpg", department: "Electronics & Computer Engineering" },
    { id: 7, name: "Nistha Maharjan", role: "Member", category: "member", group: "Core Team", photo: "assets/images/members/nistha-maharjan.jpg", department: "Electronics & Computer Engineering" },
    { id: 8, name: "Prem Rai", role: "Member", category: "member", group: "Core Team", photo: "assets/images/members/prem-rai.jpg", department: "Electronics & Computer Engineering" },
    { id: 9, name: "Kripa Shrestha", role: "Member", category: "member", group: "Core Team", photo: "assets/images/members/kripa-shrestha.jpg", department: "Electronics & Computer Engineering" },
    { id: 10, name: "Sandesh Bhatta", role: "Member", category: "member", group: "Core Team", photo: "assets/images/members/sandesh-bhatta.jpg", department: "Electronics & Computer Engineering" },
    { id: 11, name: "Santosh Kumar Tharu", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/santosh-kumar-tharu.jpg", department: "Electronics & Computer Engineering" },
    { id: 12, name: "Aayush Paudel", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/aayush-paudel.jpg", department: "Electronics & Computer Engineering" },
    { id: 13, name: "Dipansh Sunar", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/dipansh-sunar.jpg", department: "Electronics & Computer Engineering" },
    { id: 14, name: "Niraj Shah", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/niraj-shah.jpg", department: "Electronics & Computer Engineering" },
    { id: 15, name: "Suraj Joshi", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/suraj-joshi.jpg", department: "Electronics & Computer Engineering" },
    { id: 16, name: "Abishma Lamichhane", role: "Member", category: "member", group: "Volunteers", photo: "", department: "Electronics & Computer Engineering" },
    { id: 17, name: "Ankita Adhikari", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/ankita-adhikari.jpg", department: "Electronics & Computer Engineering" },
    { id: 18, name: "John Dhakal", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/john-dhakal.jpg", department: "Electronics & Computer Engineering" },
    { id: 19, name: "Kishor Kafle", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/kishor-kafle.jpg", department: "Electronics & Computer Engineering" },
    { id: 20, name: "Krijal Tandukar", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/krijal-tandukar.jpg", department: "Electronics & Computer Engineering" },
    { id: 21, name: "Mohan Paudel", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/mohan-paudel.jpg", department: "Electronics & Computer Engineering" },
    { id: 22, name: "Pranil Tandukar", role: "Member", category: "member", group: "Volunteers", photo: "", department: "Electronics & Computer Engineering" },
    { id: 23, name: "Prasubh Pokharel", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/prasubh-pokharel.jpg", department: "Electronics & Computer Engineering" },
    { id: 24, name: "Sakshyam Nepal", role: "Member", category: "member", group: "Volunteers", photo: "assets/images/members/sakshyam-nepal.jpg", department: "Electronics & Computer Engineering" },
  ],

  facultyAdvisors: [
    { name: "Faculty Advisor", role: "Department Advisor", photo: "", bio: "Mentoring PACE members and supporting technical initiatives within the department.", linkedin: "https://www.linkedin.com/company/paceacem/", github: "", email: "pace@acem.edu.np" },
  ],

  resources: [
    { title: "Embedded Systems Roadmap", type: "Roadmap", description: "Structured learning path from basics to advanced embedded builds.", link: "" },
    { title: "Git & GitHub Workshop Slides", type: "Slides", description: "Presentation materials from our collaborative development seminar.", link: "" },
    { title: "Arduino Starter Guide", type: "Documentation", description: "Beginner-friendly guide for microcontroller programming and prototyping.", link: "" },
    { title: "PACE GitHub Organization", type: "Repository", description: "Open-source code samples maintained by PACE members.", link: "https://github.com/paceacem" },
    { title: "Competition Prep Materials", type: "Study Resources", description: "Notes and references for national technical festival preparation.", link: "" },
    { title: "Workshop Toolkits", type: "Downloads", description: "Software setups, libraries, and starter templates for workshops.", link: "" },
  ],

  achievements: [
    { year: "2025", title: "Techfest Participation", description: "Represented ACEM at IIT Bombay Techfest with an interdisciplinary engineering project." },
    { year: "2024", title: "Annual Hackathon", description: "Successfully organized Protobytes with cross-department student participation." },
    { year: "2023", title: "Workshop Series", description: "Delivered 10+ technical workshops covering embedded systems, Git, and IoT." },
    { year: "Ongoing", title: "Community Growth", description: "Expanded membership and established collaboration with ACEM technical clubs including ARC." },
  ],

  timeline: [
    { year: "2000", title: "PACE Founded", description: "Established as the official technical association for Computer and Electronics students at ACEM." },
    { year: "2010s", title: "Workshop Culture", description: "Built a tradition of hands-on technical workshops beyond the regular curriculum." },
    { year: "2020s", title: "Competition Focus", description: "Expanded participation in national and international technical festivals." },
    { year: "Today", title: "Innovation Hub", description: "Growing into a multidisciplinary community spanning software, hardware, AI, and robotics." },
  ],

  coreValues: [
    { title: "Innovation", description: "Turn ideas into working prototypes through experimentation and creativity." },
    { title: "Collaboration", description: "Learn together, build together, and grow as a unified engineering community." },
    { title: "Excellence", description: "Pursue quality in every project, workshop, and competition we undertake." },
    { title: "Leadership", description: "Develop responsibility and initiative through real club roles and project ownership." },
    { title: "Practical Learning", description: "Bridge theory and practice with hands-on engineering experiences." },
    { title: "Discipline", description: "Maintain professionalism, consistency, and commitment to our mission." },
  ],

  joinFaqs: [
    { question: "Who can join PACE?", answer: "Any student enrolled in the Department of Computer and Electronics Engineering at ACEM who is passionate about technology and hands-on learning." },
    { question: "Do I need prior experience?", answer: "No. PACE welcomes curious beginners and experienced builders alike. Workshops and mentorship help members grow at their own pace." },
    { question: "What is the application process?", answer: "Express your interest through our Join page, attend an orientation session, and participate in an introductory activity with the team." },
    { question: "How much time does membership require?", answer: "Flexibility is built in. Active members typically contribute to events and learning activities they are passionate about." },
  ],

  contactFaqs: [
    { question: "How do I collaborate with PACE?", answer: "Reach out via our contact form or email for workshop partnerships, guest sessions, or project collaborations." },
    { question: "Where is PACE located?", answer: "We operate within the Department of Computer and Electronics Engineering at ACEM, Kalanki, Kathmandu." },
    { question: "Can alumni stay connected?", answer: "Yes. We plan to expand our alumni network to connect graduates with current members for mentorship and opportunities." },
  ],
};

for (const leader of PACE_DATA.leadership) {
  leader.photo = PACE_DATA.members.find(member => member.name === leader.name)?.photo ?? "";
}
