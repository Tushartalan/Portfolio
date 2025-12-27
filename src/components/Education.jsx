import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

const Education = () => {
  return (
    <section id="education" className="section-container">
      <div className="text-center mb-16">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">
          My academic journey and educational background
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="card relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-200 dark:bg-primary-900/20 rounded-full -mr-32 -mt-32 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-200 dark:bg-purple-900/20 rounded-full -ml-24 -mb-24 opacity-50"></div>

          <div className="relative z-10">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FaGraduationCap className="text-white text-2xl" />
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                  Bachelor of Technology (B.Tech)
                </h3>
                <p className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-4">
                  Computer Science Engineering
                </p>
                
                <div className="flex items-center text-gray-700 dark:text-gray-300 mb-2">
                  <FaGraduationCap className="mr-2 text-primary-500" />
                  <span className="font-medium">
                    Indian Institute of Information Technology, Una (IIITU)
                  </span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
                  <FaMapMarkerAlt className="mr-2" />
                  <span>Himachal Pradesh, India</span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-400 mb-6">
                  <FaCalendarAlt className="mr-2" />
                  <span>Final Year Student</span>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border-l-4 border-primary-500">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Pursuing a comprehensive Computer Science Engineering program with a focus on web development, 
                    software engineering, and system design. Actively engaged in projects, internships, and 
                    continuous learning to stay at the forefront of technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education

