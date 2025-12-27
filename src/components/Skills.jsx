import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNode,
  FaGitAlt,
  FaGithub,
  FaServer,
} from 'react-icons/fa'
import { SiTypescript, SiExpress, SiMongodb } from 'react-icons/si'

const Skills = () => {
  const frontendSkills = [
    { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500', level: 90 },
    { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500', level: 90 },
    { name: 'JavaScript', icon: FaJs, color: 'text-yellow-500', level: 85 },
    { name: 'React.js', icon: FaReact, color: 'text-cyan-500', level: 85 },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', level: 75 },
  ]

  const backendSkills = [
    { name: 'Node.js', icon: FaNode, color: 'text-green-500', level: 80 },
    { name: 'Express.js', icon: SiExpress, color: 'text-gray-700 dark:text-gray-300', level: 80 },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600', level: 75 },
  ]

  const otherSkills = [
    { name: 'REST APIs', icon: FaServer, color: 'text-purple-500', level: 85 },
    { name: 'Git & GitHub', icon: FaGithub, color: 'text-gray-800 dark:text-gray-200', level: 85 },
    { name: 'Responsive Design', icon: FaCss3Alt, color: 'text-pink-500', level: 90 },
    { name: 'System Design', icon: FaGitAlt, color: 'text-indigo-500', level: 65 },
  ]

  const SkillCard = ({ skill }) => {
    const Icon = skill.icon
    return (
      <div className="card group">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon className={`text-3xl ${skill.color} transition-transform duration-300 group-hover:scale-110`} />
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
              {skill.name}
            </h3>
          </div>
          <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
            {skill.level}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-2.5 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-1000 ease-out`}
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
      </div>
    )
  }

  return (
    <section id="skills" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <div className="text-center mb-16">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">
          A comprehensive overview of my technical expertise and proficiency levels
        </p>
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Frontend Skills */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-800 dark:text-gray-200">
            Frontend Development
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {frontendSkills.map((skill, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
        </div>

        {/* Backend Skills */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-800 dark:text-gray-200">
            Backend Development
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {backendSkills.map((skill, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
        </div>

        {/* Other Skills */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-800 dark:text-gray-200">
            Other Skills & Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherSkills.map((skill, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <SkillCard skill={skill} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

