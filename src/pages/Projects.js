import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with modern features including user authentication, payment processing, admin dashboard, and inventory management.",
      longDescription: "Built a comprehensive e-commerce platform that handles the complete shopping experience from product browsing to order fulfillment. Implemented secure payment processing with Stripe, real-time inventory tracking, and a powerful admin dashboard for business owners.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Express.js", "JWT"],
      github: "https://github.com/yourusername/ecommerce-platform",
      demo: "https://ecommerce-demo.vercel.app",
      image: "e-Shoop.jpg",
      challenges: ["Complex state management", "Payment security", "Real-time updates"],
      solutions: ["Redux Toolkit for state", "Stripe webhooks", "Socket.io integration"],
      status: "Live",
      featured: true
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      longDescription: "Developed a productivity app that enables teams to collaborate effectively on projects. Features include real-time task updates, drag-and-drop task organization, team member assignments, and progress tracking with analytics.",
      technologies: ["React", "Firebase", "Material-UI", "Socket.io", "DnD Kit", "Chart.js"],
      github: "https://github.com/yourusername/task-manager",
      demo: "https://task-manager-demo.vercel.app",
      image: "taskmanager.jpg",
      challenges: ["Real-time synchronization", "Drag & drop UX", "Offline functionality"],
      solutions: ["Firebase real-time DB", "React DnD Kit", "Service workers"],
      status: "Live",
      featured: true
    },
    {
      title: "Weather Dashboard",
      description:
        "A beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      longDescription: "Created an intuitive weather dashboard that provides comprehensive weather information with beautiful visualizations. Includes location-based forecasts, interactive maps, historical data analysis, and customizable weather alerts.",
      technologies: ["React", "OpenWeather API", "Chart.js", "Tailwind CSS", "Leaflet Maps", "PWA"],
      github: "https://github.com/yourusername/weather-dashboard",
      demo: "https://weather-dashboard.vercel.app",
      image: "weather web.jpg",
      challenges: ["API rate limiting", "Responsive design", "Performance optimization"],
      solutions: ["Efficient caching", "Mobile-first approach", "Lazy loading"],
      status: "Live",
      featured: false
    },

  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Live": return "text-green-400 bg-green-400/10 border-green-400/20";
      case "In Progress": return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "Planning": return "text-blue-400 bg-blue-400/10 border-blue-400/20";
      default: return "text-dark-accent bg-dark-accent/10 border-dark-accent/20";
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-text mb-6">
            My Projects
          </h1>
          <div className="w-24 h-1 bg-dark-accent mx-auto mb-4"></div>
          <p className="text-dark-muted text-lg max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills, problem-solving abilities, 
            and passion for creating impactful digital solutions. Each project represents a unique 
            challenge and demonstrates my approach to development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-dark-card border border-dark-border rounded-lg overflow-hidden hover:border-dark-accent transition-all duration-300 hover:transform hover:scale-105 group"
            >
              <div className="relative h-48 bg-dark-border overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-dark-text mb-3">
                  {project.title}
                </h3>
                <p className="text-dark-muted mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-dark-bg text-dark-accent text-xs rounded-full border border-dark-border"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-dark-bg text-dark-muted text-xs rounded-full border border-dark-border">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-accent hover:text-blue-400 transition-colors p-2 hover:bg-dark-bg rounded-lg"
                    title="View Code"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-accent hover:text-blue-400 transition-colors p-2 hover:bg-dark-bg rounded-lg"
                    title="Live Demo"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-dark-card border border-dark-border rounded-lg p-8">
            <h3 className="text-2xl font-bold text-dark-text mb-4">
              Have a Project in Mind?
            </h3>
            <p className="text-dark-muted mb-6 max-w-2xl mx-auto">
              I'm always interested in new opportunities and exciting projects. 
              Let's discuss how we can work together to bring your ideas to life.
            </p>
            <a
              href="#contact"
              className="bg-dark-accent text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors inline-block"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
