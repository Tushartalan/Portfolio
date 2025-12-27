import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

const Experience = () => {
  const experiences = [
    {
      title: 'Web Development Intern',
      company: 'Jio',
      location: 'India',
      period: '2023 - Present',
      description: [
        'Worked on frontend and backend web technologies to develop scalable web applications',
        'Built responsive and user-friendly interfaces using modern JavaScript frameworks',
        'Collaborated with cross-functional teams to deliver high-quality software solutions',
        'Gained real-world industry experience in agile development methodologies',
      ],
      color: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: 'Intern',
      company: 'DRDO',
      location: 'India',
      period: '2022 - 2023',
      description: [
        'Worked in a technical and research-oriented environment',
        'Contributed to development-related and problem-solving tasks',
        'Gained experience in system design and software engineering practices',
        'Participated in research projects and technical documentation',
      ],
      color: 'from-green-500 to-green-600',
      iconBg: 'bg-green-100 dark:bg-green-900/30',
    },
  ]

  return (
    <section id="experience" className="section-container">
      <div className="text-center mb-16">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle">
          My journey through internships and professional roles that have shaped my expertise
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 to-primary-600 dark:from-primary-500 dark:to-primary-700 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} border-4 border-white dark:border-gray-900 shadow-lg`}></div>
                </div>

                {/* Content card */}
                <div
                  className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <div className="card hover:scale-105 transition-transform duration-300">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${exp.iconBg} mb-4`}>
                      <FaBriefcase className="text-primary-600 dark:text-primary-400 text-xl" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                      {exp.title}
                    </h3>
                    
                    <div className="flex items-center text-primary-600 dark:text-primary-400 font-semibold mb-4">
                      <span>{exp.company}</span>
                      <span className="mx-2">•</span>
                      <span className="flex items-center text-sm">
                        <FaMapMarkerAlt className="mr-1" />
                        {exp.location}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-4">
                      <FaCalendarAlt className="mr-2" />
                      {exp.period}
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.description.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-gray-600 dark:text-gray-400 flex items-start"
                        >
                          <span className="text-primary-500 mr-2 mt-1.5">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

