export const portfolioData = {
  personal: {
    name: "Aadi Jain",
    title: "Software Development Engineer",
    subtitle: "AI/ML Engineer | Backend Developer | B.Tech CSE",
    location: "Noida, India",
    email: "aadijain.work7@gmail.com",
    phone: "+91-9873103961",
    bio: "Computer Science Engineering student with strong foundations in software development, backend engineering, machine learning, and problem solving. Experienced in developing AI-powered applications, scalable APIs, and intelligent automation systems. Passionate about building real-world products that combine software engineering with machine learning.",
  },

  stats: [
    {
      label: "CGPA",
      value: "8.4",
    },
    {
      label: "Major Projects",
      value: "3",
    },
    {
      label: "Technical Skills",
      value: "10+",
    },
  ],

  skills: {
    "Programming Languages": [
      "Python",
      "C",
      "C++",
      "SQL",
    ],
    "Frameworks & Tools": [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Git",
      "GitHub",
      "Linux",
    ],
    "AI / ML Technologies": [
      "Machine Learning",
      "NLP",
      "SBERT",
      "TF-IDF",
      "SVM",
      "Random Forest",
      "XGBoost",
      "Naive Bayes",
    ],
    "Core Concepts": [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Debugging & Testing",
    ],
  },

  projects: [
    {
      id: 1,
      title: "AI Housing Recommendation System",
      description:
        "ML-powered housing recommendation platform built for Indian metro cities using geospatial intelligence and facility-based scoring.",
      longDescription:
        "A comprehensive AI-driven system designed to recommend suitable housing options in Indian metropolitan cities. The system leverages geospatial intelligence and facility proximity analysis to provide personalized recommendations based on user preferences and location analytics.",
      technologies: [
        "Python",
        "FastAPI",
        "Machine Learning",
        "REST APIs",
        "Geospatial Analysis",
      ],
      features: [
        "Haversine distance-based scoring",
        "Multi-city property analysis",
        "Facility proximity ranking",
        "Cached geocoding",
        "RESTful architecture",
      ],
      impact: "Reduced API calls by approximately 70% through optimized caching",
      github: "https://github.com/Janediaa/AI_Housing_Recommendation_System",
      demo: null,
    },
    {
      id: 2,
      title: "Video Summarizer & Plagiarism Detection System",
      description:
        "End-to-end AI pipeline that performs speech-to-text transcription, intelligent summarization, and semantic plagiarism detection.",
      longDescription:
        "A sophisticated AI pipeline designed for academic integrity and content analysis. The system automates the entire workflow from video transcription to intelligent summarization and plagiarism detection using advanced NLP techniques.",
      technologies: [
        "Python",
        "NLP",
        "SBERT",
        "Speech Recognition",
        "Cosine Similarity",
      ],
      features: [
        "Video transcription",
        "Automated summarization",
        "Semantic similarity analysis",
        "SBERT embeddings",
        "Academic integrity support",
      ],
      impact: "Improved content analysis and plagiarism detection accuracy",
      github: "https://github.com/aadiJain",
      demo: null,
    },
    {
      id: 3,
      title: "SMS Spam Detection System",
      description:
        "Production-ready machine learning web application that detects spam messages using multiple ML models.",
      longDescription:
        "A robust spam detection system utilizing multiple machine learning algorithms with ensemble approach. Features real-time prediction capabilities and comparison of various ML models for optimal accuracy.",
      technologies: [
        "Python",
        "Flask",
        "TF-IDF",
        "Naive Bayes",
        "SVM",
        "Random Forest",
        "XGBoost",
      ],
      features: [
        "Real-time prediction",
        "TF-IDF vectorization",
        "Multiple model comparison",
        "Ensemble approach",
        "High accuracy classification",
      ],
      impact: "Reliable real-time spam classification system",
      github: "https://github.com/Janediaa/SMS-Spam-Detection-Project",
      demo: null,
    },
  ],

  education: [
    {
      id: 1,
      degree: "B.Tech in Computer Science Engineering",
      institution: "Jaypee Institute of Information Technology",
      duration: "2023 - 2027",
      details: "CGPA: 8.4",
    },
    {
      id: 2,
      degree: "Class XII",
      institution: "Central Board of Secondary Education (CBSE)",
      duration: "2023",
      details: "Score: 95%",
    },
    {
      id: 3,
      degree: "Class X",
      institution: "Central Board of Secondary Education (CBSE)",
      duration: "2021",
      details: "Score: 98%",
    },
  ],

  social: [
    {
      name: "GitHub",
      url: "https://github.com/Janediaa",
      icon: "github",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/aadi-j-097945284",
      icon: "linkedin",
    },
    {
      name: "Email",
      url: "mailto:aadijain.work7@gmail.com",
      icon: "mail",
    },
  ],

  navigation: [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Skills",
      href: "#skills",
    },
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "Education",
      href: "#education",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ],
};
