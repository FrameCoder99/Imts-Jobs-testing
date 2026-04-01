const DATA = {
    jobs: [
        {
            id: 1,
            title: "Frontend Developer",
            company: "Google",
            location: "Mountain View, CA",
            type: "Full-Time",
            salary: "$120k - $180k",
            posted: "2 days ago",
            tags: ["React", "TypeScript", "SCSS"]
        },
        {
            id: 2,
            title: "Backend Engineer",
            company: "Netflix",
            location: "Los Gatos, CA",
            type: "Full-Time",
            salary: "$150k - $220k",
            posted: "1 day ago",
            tags: ["Node.js", "Java", "PostgreSQL"]
        },
        {
            id: 3,
            title: "Full Stack Developer",
            company: "Amazon",
            location: "Seattle, WA",
            type: "Remote",
            salary: "$130k - $190k",
            posted: "3 days ago",
            tags: ["MERN", "AWS", "DynamoDB"]
        }
    ],
    prepCategories: [
        {
            id: 'aptitude',
            title: "Aptitude Prep",
            description: "Master quantitative and logical reasoning for initial rounds.",
            topics: ["Numbers", "Time & Work", "Probability", "Logical Puzzles"],
            icon: "📊"
        },
        {
            id: 'dsa',
            title: "DSA Roadmap",
            description: "Data Structures and Algorithms from scratch to advanced.",
            topics: ["Arrays", "Linked Lists", "Graphs", "DP"],
            icon: "🧩"
        },
        {
            id: 'technical',
            title: "Technical Round",
            description: "Operating Systems, DBMS, and Computer Networks.",
            topics: ["Scheduling", "Indexing", "TCP/IP"],
            icon: "💻"
        },
        {
            id: 'hr',
            title: "HR Skills",
            description: "Behavioral interview prep and communication skills.",
            topics: ["Leadership", "Situation Prep", "Salary Negotiation"],
            icon: "🤝"
        }
    ],
    companies: [
        {
            id: "google",
            name: "Google",
            process: "5 Rounds: 1 Online, 4 Technical Interviews.",
            syllabus: "DSA, System Design, GCA (Googleyness).",
            color: "vibrant-primary"
        },
        {
            id: "amazon",
            name: "Amazon",
            process: "4 Rounds: Assessment, 3 In-person Interviews.",
            syllabus: "Leadership Principles, DSA, OOPs.",
            color: "vibrant-secondary"
        },
        {
            id: "microsoft",
            name: "Microsoft",
            process: "Final Day Prep: Coding, OS, and Design.",
            syllabus: "Problem Solving, Low-level design.",
            color: "vibrant-accent"
        }
    ],
    dsaSheet: [
        { topic: "Arrays", problems: ["Two Sum", "Best Time to Buy and Sell Stock", "Merge Sorted Array"], difficulty: "Easy" },
        { topic: "Strings", problems: ["Valid Palindrome", "Longest Substring", "Minimum Window Substring"], difficulty: "Medium" },
        { topic: "Linked List", problems: ["Reverse List", "Cycle Detection", "Merge Two Sorted Lists"], difficulty: "Easy" },
        { topic: "Dynamic Programming", problems: ["Climbing Stairs", "Longest Common Subsequence", "Knapsack"], difficulty: "Hard" }
    ]
};
