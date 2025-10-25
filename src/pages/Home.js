import React from "react";

const Home = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const stats = [
    { number: "10+", label: "Projects Completed" },
    { number: "1+", label: "Years Experience" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "24h", label: "Response Time" },
  ];

  const services = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Web Development",
      description:
        "Custom web applications built with modern technologies and best practices.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Mobile-First Design",
      description:
        "Responsive designs that work perfectly on all devices and screen sizes.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: "Performance Optimization",
      description:
        "Fast, efficient applications that provide excellent user experience.",
    },
  ];

  return (
    <div className="lg:pt-42 min-h-screen md:pt-24 pt-28">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Content Section */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-dark-text mb-6 leading-tight reveal">
              Hi, I'm{" "}
              <span className="text-dark-accent gradient-text">
                Muhammad Saad
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-dark-muted mb-8 reveal">
              Full Stack Web Developer
            </h2>

            <p className="text-lg md:text-xl lg:text-2xl text-dark-muted mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed reveal">
              I transform ideas into powerful digital experiences. Specializing
              in modern web applications, I blend cutting-edge technology with
              intuitive design to create solutions that drive results.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-lg mx-auto lg:mx-0 stagger-children">
              {stats.map((stat, index) => (
                <div key={index} className="text-center reveal hover-lift">
                  <div className="text-2xl md:text-3xl font-bold text-dark-accent">
                    {stat.number}
                  </div>
                  <div className="text-sm text-dark-muted">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start reveal">
              <button
                onClick={() => scrollToSection("projects")}
                className="bg-dark-accent text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl glow"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="border-2 border-dark-border text-dark-text px-8 py-4 rounded-lg font-medium hover:border-dark-accent hover:text-dark-accent transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </button>
            </div>
          </div>

          {/* Profile Image Section */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative reveal">
              {/* Decorative background elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-dark-accent/20 to-blue-600/20 rounded-full blur-2xl float-animation"></div>
              <div className="absolute -inset-2 bg-dark-card border border-dark-border rounded-full"></div>

              {/* Profile Image */}
              <img
                src="/profile.png"
                alt="Muhammad Saad - Full Stack Developer"
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-dark-accent/30 shadow-2xl hover:scale-105 transition-transform duration-300 glow"
              />

              {/* Floating accent elements */}
              <div className="absolute top-4 right-4 w-4 h-4 bg-dark-accent rounded-full animate-pulse float-animation"></div>
              <div className="absolute bottom-8 left-8 w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-1000 float-animation-delay-1"></div>
              <div className="absolute top-1/2 -left-4 w-2 h-2 bg-green-400 rounded-full animate-pulse delay-500 float-animation-delay-2"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-text mb-6 reveal">
              What I Do
            </h2>
            <p className="text-dark-muted text-lg max-w-3xl mx-auto reveal">
              I specialize in creating modern, scalable web applications that
              help businesses achieve their digital goals and provide
              exceptional user experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-dark-card border border-dark-border rounded-lg p-8 text-center hover:border-dark-accent transition-all duration-300 hover:transform hover:scale-105 group reveal hover-lift"
              >
                <div className="w-16 h-16 bg-dark-accent/10 text-dark-accent rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-dark-accent group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-dark-text mb-4">
                  {service.title}
                </h3>
                <p className="text-dark-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text mb-6 reveal">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-dark-muted text-lg mb-8 max-w-2xl mx-auto reveal">
            Let's discuss your project and turn your vision into reality. I'm
            here to help you create digital solutions that make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal">
            <button
              onClick={() => scrollToSection("projects")}
              className="bg-dark-accent text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 glow"
            >
              View My Portfolio
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-dark-border text-dark-text px-8 py-4 rounded-lg font-medium hover:border-dark-accent hover:text-dark-accent transition-all duration-300 transform hover:scale-105"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
