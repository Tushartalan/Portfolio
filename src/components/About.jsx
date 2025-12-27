const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="text-center mb-16">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Get to know more about my journey, passions, and what drives me
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="card">
          <div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
              I am a passionate <strong className="text-primary-600 dark:text-primary-400">Computer Science Engineering</strong> student with a strong interest in <strong className="text-primary-600 dark:text-primary-400">Full Stack Web Development</strong>. Currently in my final year at the <strong>Indian Institute of Information Technology, Una (IIITU)</strong>, I have dedicated myself to mastering both frontend and backend technologies.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-lg">
              My journey in web development has been enriched by hands-on experience at reputed organizations like <strong className="text-primary-600 dark:text-primary-400">Jio</strong> and <strong className="text-primary-600 dark:text-primary-400">DRDO</strong>. These internships have provided me with real-world industry exposure, helping me understand the complexities of building scalable, user-friendly web applications.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              I am constantly learning and exploring new technologies, frameworks, and best practices. My goal is to create impactful digital experiences that solve real-world problems while maintaining clean, efficient, and maintainable code. When I'm not coding, you'll find me exploring new tech trends, contributing to open-source projects, or building side projects that challenge my skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

