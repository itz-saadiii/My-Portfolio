import React from "react";

const About = () => {
  const technicalSkills = [
    { name: "JavaScript", level: "Advanced", category: "Frontend" },
    { name: "React", level: "Advanced", category: "Frontend" },
    { name: "Node.js", level: "Advanced", category: "Backend" },
    { name: "Express.js", level: "Intermediate", category: "Backend" },
    { name: "TypeScript", level: "Intermediate", category: "Frontend" },
    { name: "MongoDB", level: "Advanced", category: "Database" },
    { name: "HTML/CSS", level: "Advanced", category: "Frontend" },
    { name: "Tailwind CSS", level: "Advanced", category: "Frontend" },
    { name: "GitHub", level: "Intermediate", category: "Tools" },
    { name: "REST APIs", level: "Advanced", category: "Backend" },
    { name: "Firebase", level: "Advanced", category: "Backend" },
    { name: "Material-UI", level: "Intermediate", category: "Frontend" },
  ];

  const experience = [
    {
      company: "Freelance Developer",
      position: "Full Stack Developer",
      duration: "Jan 2023 - Present",
      description:
        "Building custom web applications for clients, specializing in React and Node.js solutions.",
      achievements: [
        "Delivered 10+ client projects",
        "Improved client satisfaction by 95%",
        "Reduced development time by 30%",
      ],
    },
    {
      company: "Open Source Contributor",
      position: "Community Developer",
      duration: "Jun 2024 - Present",
      description:
        "Contributing to various open-source projects and maintaining personal repositories.",
      achievements: [
        "20+ contributions to open source",
        "Maintained 3 personal projects",
        "Helped 20+ developers",
      ],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "Kust University of Science Technology",
      duration: "2021 - 2025",
      description:
        "Focused on software engineering, algorithms, and web development fundamentals.",
    },
  ];

  const getSkillLevelColor = (level) => {
    switch (level) {
      case "Advanced":
        return "text-green-400 border-green-400";
      case "Intermediate":
        return "text-yellow-400 border-yellow-400";
      case "Beginner":
        return "text-blue-400 border-blue-400";
      default:
        return "text-dark-accent border-dark-accent";
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Frontend":
        return "bg-blue-500/20 border-blue-500/30";
      case "Backend":
        return "bg-green-500/20 border-green-500/30";
      case "Database":
        return "bg-purple-500/20 border-purple-500/30";
      case "Tools":
        return "bg-orange-500/20 border-orange-500/30";
      default:
        return "bg-dark-card border-dark-border";
    }
  };

  return (
    <div className="min-h-screen lg:pt-24 md:pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-text mb-6 reveal">
            About Me
          </h1>
          <div className="w-24 h-1 bg-dark-accent mx-auto reveal"></div>
        </div>

        {/* Professional Summary */}
        <div className="bg-dark-card border border-dark-border rounded-lg p-8 mb-16 reveal hover-lift">
          <h2 className="text-2xl font-semibold text-dark-text mb-6 text-center">
            Professional Summary
          </h2>
          <p className="text-dark-muted text-lg leading-relaxed mb-6 text-center max-w-4xl mx-auto">
            I'm a passionate Full Stack Web Developer with 1+ years of
            experience creating digital solutions that make a difference. I
            specialize in building modern, scalable web applications using
            React, Node.js, and cutting-edge technologies.
          </p>
          <p className="text-dark-muted text-lg leading-relaxed text-center max-w-4xl mx-auto">
            My approach combines clean code architecture with thoughtful design,
            ensuring both functionality and user experience excellence. I'm
            committed to continuous learning and staying updated with industry
            best practices.
          </p>
        </div>

        {/* Experience Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-dark-text mb-8 text-center reveal">
            Professional Experience
          </h2>
          <div className="space-y-8 stagger-children">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="bg-dark-card border border-dark-border rounded-lg p-6 hover:border-dark-accent transition-colors reveal hover-lift"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-dark-text">
                      {exp.position}
                    </h3>
                    <p className="text-dark-accent font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-dark-muted text-sm bg-dark-bg px-3 py-1 rounded-full mt-2 md:mt-0">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-dark-muted mb-4">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-center text-dark-muted">
                      <svg
                        className="w-4 h-4 text-dark-accent mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-dark-text mb-6 text-center reveal">
              Education
            </h3>
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-dark-card border border-dark-border rounded-lg p-6 reveal hover-lift"
              >
                <h4 className="text-lg font-semibold text-dark-text mb-2">
                  {edu.degree}
                </h4>
                <p className="text-dark-accent mb-2">{edu.institution}</p>
                <p className="text-dark-muted text-sm mb-3">{edu.duration}</p>
                <p className="text-dark-muted">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Skills Section */}
        <div>
          <h3 className="text-3xl font-semibold text-dark-text mb-8 text-center reveal">
            Skills & Technologies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
            {technicalSkills.map((skill, index) => (
              <div
                key={index}
                className={`bg-dark-card border rounded-lg p-4 hover:border-dark-accent transition-all duration-300 ${getCategoryColor(
                  skill.category
                )} reveal hover-scale`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-dark-text font-medium">
                    {skill.name}
                  </span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full border ${getSkillLevelColor(
                      skill.level
                    )}`}
                  >
                    {skill.level}
                  </span>
                </div>
                <span className="text-xs text-dark-muted">
                  {skill.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
