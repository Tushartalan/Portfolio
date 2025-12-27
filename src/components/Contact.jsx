import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from 'react-icons/fa'

const Contact = () => {
  const contactMethods = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'tushartalan158@gmail.com',
      link: 'mailto:tushartalan158@gmail.com',
      color: 'text-red-500',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/tushartalan',
      link: 'https://linkedin.com/in/tushartalan',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'github.com/tushartalan',
      link: 'https://github.com/tushartalan',
      color: 'text-gray-800 dark:text-gray-200',
      bgColor: 'bg-gray-100 dark:bg-gray-800',
    },
  ]

  return (
    <section id="contact" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <div className="text-center mb-16">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <a
                key={index}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : '_self'}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="card text-center group hover:scale-105 transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${method.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`text-2xl ${method.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  {method.label}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm break-all">
                  {method.value}
                </p>
              </a>
            )
          })}
        </div>

        <div className="card text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Let's Build Something Amazing Together
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Whether you have a project in mind, want to collaborate, or just want to connect, 
              I'd love to hear from you. Feel free to reach out through any of the channels above!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:tushartalan158@gmail.com"
                className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
              >
                <FaEnvelope />
                <span>Send Email</span>
              </a>
              <a
                href="https://linkedin.com/in/tushartalan"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 rounded-lg font-semibold transition-all duration-300 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-400 dark:hover:text-gray-900 inline-flex items-center justify-center space-x-2"
              >
                <FaLinkedin />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

