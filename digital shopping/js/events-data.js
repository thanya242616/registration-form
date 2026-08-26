/**
 * Techno Fest 2026 - Events Configuration & Initial Mock Database
 */

const FEST_CONFIG = {
    title: "Techno Fest 2026",
    subtitle: "National Level Inter-Collegiate Technical Symposium",
    theme: "Engineering the Intelligent Horizon",
    dates: "September 18 - 19, 2026",
    targetCountdownDate: "2026-09-18T09:00:00",
    venue: "Main Auditorium & Tech Labs, Campus Grounds",
    totalPrizePool: "$15,000 / ₹1,25,000",
    supportEmail: "technofest2026@college.edu",
    supportPhone: "+91 98765 43210"
};

const FEST_EVENTS = [
    {
        id: "coding",
        code: "COD",
        title: "CodeSprint Championship",
        category: "Coding & Algorithms",
        icon: "💻",
        shortDesc: "Race against time to solve complex algorithmic & data structure challenges.",
        teamType: "Solo or Duo (1-2 Members)",
        maxTeamSize: 2,
        timing: "Day 1, 10:00 AM - 01:00 PM",
        venue: "Central Computing Center (Lab 3)",
        prize: "₹25,000 + Certificate",
        coordinator: "Prof. Arvind S. (Ph: 9876543211)",
        rules: [
            "Languages supported: C++, Java, Python, JavaScript, Go, Rust.",
            "Round 1: 5 Speed Problems (60 Mins). Round 2: 3 Hard Algorithmic Problems (90 Mins).",
            "Internet access is disabled during the live competition round.",
            "Strict plagiarism check will be conducted against public repositories."
        ],
        tags: ["DSA", "Competitive Programming", "High Prize"]
    },
    {
        id: "quiz",
        code: "QZ",
        title: "TechWhiz Battle Arena",
        category: "Tech Trivia & AI",
        icon: "🧠",
        shortDesc: "Test your knowledge of tech history, AI, silicon breakthroughs, gadgets, and pop-tech.",
        teamType: "Team of 2 Members",
        maxTeamSize: 2,
        timing: "Day 1, 02:00 PM - 04:30 PM",
        venue: "Seminar Hall 1",
        prize: "₹15,000 + Certificate",
        coordinator: "Prof. Neha Gupta (Ph: 9876543212)",
        rules: [
            "Round 1: Rapid-fire prelims on buzzer.",
            "Round 2: Audio-visual tech trivia & gadget teardown round.",
            "Round 3: Grand finale with negative marking and wager rounds."
        ],
        tags: ["Trivia", "AI & Tech", "Buzzer Round"]
    },
    {
        id: "paper",
        code: "PPT",
        title: "InnovateX Paper Presentation",
        category: "Research & Innovation",
        icon: "📑",
        shortDesc: "Present groundbreaking ideas in AI, Quantum Computing, IoT, Cybersecurity, or Green Tech.",
        teamType: "1 - 3 Authors per team",
        maxTeamSize: 3,
        timing: "Day 2, 09:30 AM - 01:00 PM",
        venue: "Conference Hall B",
        prize: "₹20,000 + Best Paper Trophy",
        coordinator: "Dr. K. Ramanathan (Ph: 9876543213)",
        rules: [
            "Submit abstract (max 500 words) or presentation slides in PDF format.",
            "Time allotted: 8 minutes presentation + 3 minutes Q&A with jury.",
            "Standard IEEE format recommended for research papers."
        ],
        tags: ["Research", "IEEE Format", "Publications"]
    },
    {
        id: "debugging",
        code: "DBG",
        title: "BugHunter Elite",
        category: "Code Analysis & Debugging",
        icon: "🐛",
        shortDesc: "Uncover sneaky memory leaks, concurrency race conditions, and syntactical traps.",
        teamType: "Solo Participant",
        maxTeamSize: 1,
        timing: "Day 1, 02:30 PM - 04:30 PM",
        venue: "Software Systems Lab 2",
        prize: "₹15,000 + Certificate",
        coordinator: "Prof. Priya Nair (Ph: 9876543214)",
        rules: [
            "Participants will be given faulty codebases in C/C++, Java, and Python.",
            "Fix the code and make all automated test suites pass.",
            "Points awarded based on speed, memory optimization, and correctness."
        ],
        tags: ["Debugging", "Code Review", "Reverse Engineering"]
    },
    {
        id: "web-design",
        code: "WEB",
        title: "WebCraft UI/UX Showcase",
        category: "Design & Frontend",
        icon: "🎨",
        shortDesc: "Design and code breathtaking modern web interfaces, interactions, and responsive UI components.",
        teamType: "Solo or Duo (1-2 Members)",
        maxTeamSize: 2,
        timing: "Day 2, 10:00 AM - 02:00 PM",
        venue: "Multimedia Studio Lab",
        prize: "₹20,000 + Figma Pro Subscriptions",
        coordinator: "Prof. Deepak Verma (Ph: 9876543215)",
        rules: [
            "Topic/Prompt revealed 10 minutes prior to competition start.",
            "Build using HTML5, CSS3, JavaScript / React / Vue (No pre-made templates).",
            "Judged on Visual Polish, Accessibility, Responsive UX, and Micro-animations."
        ],
        tags: ["Frontend", "UI/UX", "Glassmorphism"]
    },
    {
        id: "hackathon",
        code: "HCK",
        title: "24-Hour AI HackSprint",
        category: "Full Stack & Generative AI",
        icon: "⚡",
        shortDesc: "Build and deploy working prototypes tackling real-world problems with generative AI & cloud tech.",
        teamType: "Team of 2 - 4 Members",
        maxTeamSize: 4,
        timing: "Day 1 (11:00 AM) to Day 2 (11:00 AM)",
        venue: "Innovation & Incubation Hub",
        prize: "₹30,000 + Investor Pitch Opportunity",
        coordinator: "Prof. Rajeshwari K. (Ph: 9876543216)",
        rules: [
            "Continuous 24-hour hackathon with mentor checkpoints at hours 6, 12, and 18.",
            "Working GitHub repository with live deployed link required for final jury demo.",
            "Food, midnight refreshments, and high-speed Wi-Fi provided."
        ],
        tags: ["24-Hour", "AI & Cloud", "Grand Prize"]
    },
    {
        id: "gaming",
        code: "GAM",
        title: "CyberClash eSports",
        category: "Gaming & Strategy",
        icon: "🎮",
        shortDesc: "Battle royale and 5v5 tactical shooter showdown on 240Hz tournament rigs.",
        teamType: "Team of 4-5 or Solo",
        maxTeamSize: 5,
        timing: "Day 2, 01:30 PM - 06:00 PM",
        venue: "Gaming Arena, Indoor Sports Complex",
        prize: "₹15,000 + Gaming Peripherals",
        coordinator: "Prof. S. Daniel (Ph: 9876543217)",
        rules: [
            "Official tournament maps and competitive standard rules.",
            "Bring your own peripherals (mouse, headset) or use provided mechanical gear.",
            "Zero tolerance for toxicity, scripting, or unsportsmanlike conduct."
        ],
        tags: ["eSports", "LAN Tournament", "High Octane"]
    }
];

const INITIAL_SEED_REGISTRATIONS = [
    {
        regId: "TF26-COD-1042",
        studentName: "Aditya Sharma",
        collegeName: "National Institute of Technology",
        department: "Computer Science & Engineering",
        year: "3rd Year",
        email: "aditya.sharma@nit.edu",
        phone: "+91 98765 11001",
        events: ["coding", "debugging"],
        eventNames: ["CodeSprint Championship", "BugHunter Elite"],
        teamName: "ByteRiders",
        foodPreference: "Veg",
        registeredAt: "2026-08-20T10:15:00.000Z",
        status: "Checked In"
    },
    {
        regId: "TF26-WEB-3984",
        studentName: "Pooja Krishnan",
        collegeName: "PSG College of Technology",
        department: "Information Technology",
        year: "4th Year",
        email: "pooja.k@psgtech.ac.in",
        phone: "+91 98765 22002",
        events: ["web-design"],
        eventNames: ["WebCraft UI/UX Showcase"],
        teamName: "DesignFlow",
        foodPreference: "Non-Veg",
        registeredAt: "2026-08-21T14:30:00.000Z",
        status: "Pending"
    },
    {
        regId: "TF26-HCK-7719",
        studentName: "Rohit Deshmukh",
        collegeName: "COEP Technological University",
        department: "Artificial Intelligence & Data Science",
        year: "2nd Year",
        email: "rohit.desh@coep.ac.in",
        phone: "+91 98765 33003",
        events: ["hackathon", "coding"],
        eventNames: ["24-Hour AI HackSprint", "CodeSprint Championship"],
        teamName: "NeuralKnights",
        foodPreference: "Veg",
        registeredAt: "2026-08-22T09:45:00.000Z",
        status: "Checked In"
    },
    {
        regId: "TF26-QZ-5520",
        studentName: "Sneha Mukherjee",
        collegeName: "Jadavpur University",
        department: "Electronics & Communication",
        year: "3rd Year",
        email: "sneha.m@jadavpur.edu",
        phone: "+91 98765 44004",
        events: ["quiz", "paper"],
        eventNames: ["TechWhiz Battle Arena", "InnovateX Paper Presentation"],
        teamName: "QuantumQuizzers",
        foodPreference: "Veg",
        registeredAt: "2026-08-23T16:20:00.000Z",
        status: "Pending"
    },
    {
        regId: "TF26-DBG-8831",
        studentName: "Varun Nair",
        collegeName: "Amrita Vishwa Vidyapeetham",
        department: "Computer Science & Engineering",
        year: "1st Year",
        email: "varun.nair@amrita.edu",
        phone: "+91 98765 55005",
        events: ["debugging"],
        eventNames: ["BugHunter Elite"],
        teamName: "",
        foodPreference: "Non-Veg",
        registeredAt: "2026-08-24T11:10:00.000Z",
        status: "Checked In"
    },
    {
        regId: "TF26-PPT-9944",
        studentName: "Tanvi Saxena",
        collegeName: "Delhi Technological University",
        department: "Electrical & Electronics",
        year: "4th Year",
        email: "tanvi.s@dtu.ac.in",
        phone: "+91 98765 66006",
        events: ["paper"],
        eventNames: ["InnovateX Paper Presentation"],
        teamName: "Solaris Lab",
        foodPreference: "Veg",
        registeredAt: "2026-08-25T13:00:00.000Z",
        status: "Pending"
    }
];
