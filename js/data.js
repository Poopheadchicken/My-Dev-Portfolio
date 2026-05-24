// Your projects data - EDIT THIS to add your own projects!
const projectsData = [
    {
        id: 1,
        title: "Dev Portfolio Website",
        description: "Personal portfolio website to showcase my development journey and projects",
        status: "active",
        tech: ["HTML", "CSS", "JavaScript"],
        startDate: "2025-02-20",
        lastUpdate: "2025-02-20",
        githubRepo: "https://github.com/Poopheadchicken/My-Dev-Portfolio"
    },
    {
        id: 2,
        title: "GitHub Integration Module",
        description: "Connect and display GitHub repositories and activity stats",
        status: "completed",
        tech: ["JavaScript", "GitHub API", "REST"],
        startDate: "2025-02-21",
        lastUpdate: "2025-02-21",
        githubRepo: "https://github.com/Poopheadchicken"
    },
    {
        id: 3,
        title: "CV Builder",
        description: "Java desktop application to build and preview a personalised CV. Built as university coursework.",
        status: "completed",
        tech: ["Java", "Swing", "Maven"],
        startDate: "2025-01-01",
        lastUpdate: "2025-03-01",
        githubRepo: "https://github.com/Poopheadchicken/CV-Builder"
    },
    {
        id: 4,
        title: "User Profile Builder",
        description: "Java desktop application for managing user profile names. Built with Swing using MVC architecture and Singleton design pattern.",
        status: "completed",
        tech: ["Java", "Swing", "Maven", "MVC"],
        startDate: "2025-01-01",
        lastUpdate: "2025-03-01",
        githubRepo: "https://github.com/Poopheadchicken/user-profile-builder"
    },
    {
        id: 5,
        title: "CV Checker",
        description: "AI powered CV analysis tool built with the Gemini API",
        status: "completed",
        tech: ["HTML", "CSS", "JavaScript", "Gemini API"],
        startDate: "2025-05-24",
        lastUpdate: "2025-05-24",
        githubRepo: "https://github.com/Poopheadchicken/cv-checker"
    }

];

// Timeline entries - Track your progress
const timelineData = [
    {
        date: "2025-02-20",
        title: "Started Portfolio Project",
        description: "Created basic structure and design system"
    },
    {
        date: "2025-02-21",
        title: "Added Project Dashboard",
        description: "Implemented project cards and filtering system"
    },
    {
        date: "2025-02-22",
        title: "Updated Css",
        description: "Updated CSS for better responsiveness and visual appeal"
    },
    {
        date: "2025-03-01",
        title: "Published CV Builder Project",
        description: "Uploaded university Java project to GitHub"
    },
    {
        date: "2025-03-01",
        title: "Published User Profile Builder",
        description: "Uploaded second university Java project to GitHub"
    },
    {
        date: "2025-05-24",
        title: "Published CV Checker",
        description: "Uploaded AI powered CV analysis tool to GitHub"
    }
];

// Your skills - EDIT THESE
const skillsData = [
    { name: "HTML5", level: "Intermediate", icon: "🌐" },
    { name: "CSS3", level: "Intermediate", icon: "🎨" },
    { name: "JavaScript", level: "Beginner", icon: "⚡" },
    { name: "Git/GitHub", level: "Beginner", icon: "🐙" },
    { name: "VS Code", level: "Proficient", icon: "💻" },
    { name: "Responsive Design", level: "Learning", icon: "📱" },
    { name: "Java", level: "Intermediate", icon: "☕" },
    { name: "Swing", level: "Intermediate", icon: "🖥️" },
    { name: "Maven", level: "Learning", icon: "📦" }
];

// Helper functions
function getStatusClass(status) {
    const statusMap = {
        'active': 's-active',
        'planning': 's-planning',
        'completed': 's-completed'
    };
    return statusMap[status] || 's-planning';
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}