import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration. Built with React, Node.js, Express, and MongoDB.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: '🛒',
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Features include task assignment, deadlines, and progress tracking.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'MongoDB'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: '📋',
    },
    {
      title: 'Social Media Dashboard',
      description: 'A responsive social media analytics dashboard with data visualization, user engagement metrics, and interactive charts. Includes dark mode and customizable themes.',
      technologies: ['React', 'TypeScript', 'Chart.js', 'REST API', 'CSS3'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: '📊',
    },
    {
      title: 'Real-Time Chat Application',
      description: 'A real-time messaging application with multiple rooms, user authentication, and file sharing capabilities. Built with WebSocket technology for instant messaging.',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: '💬',
    },
  ]

  return (
    <section id="projects" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <div className="text-center mb-16">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A collection of my recent work showcasing my skills and expertise
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="card group hover:scale-105 transition-all duration-300"
          >
            <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
              {project.image}
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">
              {project.title}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
              >
                <FaGithub className="text-xl" />
                <span>Code</span>
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
              >
                <FaExternalLinkAlt className="text-lg" />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Want to see more of my work?
        </p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <FaGithub />
          <span>View All Projects on GitHub</span>
        </a>
      </div>
    </section>
  )
}

export default Projects

