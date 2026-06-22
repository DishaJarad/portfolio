"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiGithub, FiExternalLink, FiFolder, FiStar, FiCalendar, FiCode, FiLayers } from "react-icons/fi";
import { HiOutlineChip, HiOutlineGlobeAlt } from "react-icons/hi";

const projects = [
  // AI Project
  {
    title: "AI Nutrition ",
    description: "AI Nutrition is an intelligent nutrition management platform that leverages AI to analyze dietary habits, recommend personalized meal plans, and provide real-time health insights. It helps users achieve their wellness goals through data-driven nutrition guidance, calorie tracking, and smart food recommendations",
    category: "Artifical Intelligence",
    tech: ["Python", "Pycharm", "Streamlit", "genai", "PIL"],
    github: "https://github.com/DishaJarad/AI-Nutrition-Project/tree/main",
    demo: "#",
    status: "Completed",
    date: "2026",
    featured: true,
    complexity: "Advanced"
  },
  
  {
    title: "ResumeGen-AI powered Resume maker",
    description: "Developed an AI-driven resume builder that generates professional, ATS-friendly resumes based on user inputs and career profiles.Integrated intelligent content suggestions and customizable templates to enhance resume quality and job application success.",
    category: "Artificial Intelligence",
    tech: ["Python", "Pycharm", "Streamlit", "genai"],
    github: "https://github.com/DishaJarad/ResumeGen",
    demo: "#",
    status: "Completed",
    date: "2026",
    featured:true,
    complexity: "Advanced"
  },
  {
    title: "Healthz-An Health Chatbot",
    description: "Built an AI-powered healthcare chatbot capable of providing basic health information, symptom guidance, and wellness recommendations.Utilized natural language processing to deliver interactive and user-friendly health assistance in real time.",
    category: "Artificial  Intelligence",
    tech: ["Python", "Pycharm", "Streamlit", ,"NLP ","genai"],
    github: "https://github.com/DishaJarad/Healthz--An-Health-Chatbot",
    demo: "#",
    status: "Completed",
    date: "2026",
    featured: true,
    complexity: "Advanced"
  },
  {
    title: "SQL-query-generator-and-fetching-data",
    description: "Designed a system that converts natural language inputs into SQL queries and retrieves relevant data from databases automatically.Enabled users to interact with databases without requiring SQL expertise, improving accessibility and productivity.",
    category: "Artificial  Intelligence",
    tech: ["Python", "Pycharm", "Streamlit", "genai","SQL","MySQL"],
    github: "https://github.com/DishaJarad/SQL-query-generator-and-fetching-data",
    demo: "#",
    status: "Completed",
    date: "2025",
    featured: true,
    complexity: "Intermediate"
  },
  {
    title: "Feel Sync - As Emotion Based Music System",
    description: "Developed an emotion recognition system that analyzes user emotions and recommends music tailored to their mood.Leveraged machine learning techniques to enhance user engagement through personalized and adaptive music experiences.",
    category: "Artifical Intelligence",
    tech: ["Opencv","keras","Java"],
    github: " ",
    demo: "#",
    status: "Completed",
    date: "2024",
    featured: true,
    complexity: "Advanced"
  },

  // WEB APP'S
  {
    title: "Freshers Event management System",
    description: "Developed a web-based event management platform that enables users to create, manage, and register for events efficiently. Implemented features such as event scheduling, participant registration, notifications, and real-time event tracking.",
    category: "WEB APP'S",
    tech: ["React.js", "HTML", "Tailwind CSS", "AWS"," MySQL","Node.js"],
    github: "https://github.com/DishaJarad/CollegeFest-Management-System",
    demo: "#",
    status: "Completed",
    date: "2025",
    featured: true,
    complexity: "Basic"
  },
  {
    title: "Spotify Clone",
    description: "Built a music streaming application inspired by Spotify with functionalities including music playback, playlist management, and song search.Designed a responsive user interface and integrated audio streaming features to provide a seamless listening experience.",
     category: "WEB APP'S",
    tech: ["React.js", "HTML", "Tailwind CSS"],
    github: "https://github.com/DishaJarad/Spotify-Clone-",
    demo: "#",
    status: "Completed",
    date: "2025",
    featured: false,
    complexity: "Intermediate"
  },
  
  // MACHINE LEARNING
  {
    title: "Vechicle Resale Value Calculator",
    description: "A multi-functional hand gesture recognition system with modules for virtual mouse control, a magic canvas, and gesture-based command execution.",
    category: "MACHINE LEARNING",
    tech: ["Python", "Streamlit", "Genai", "NumPy"],
    link: "https://github.com/DishaJarad/Vehicle-Resale-Value-Calculator-ML",
    status: "Completed",
    date: "2025",
    featured: true,
    complexity: "Intermediate"
  },
   {
    title: "Heart Diseases prediction",
    description: "Created a predictive healthcare system that analyzes patient data to assess the likelihood of heart disease. Implemented and optimized machine learning algorithms such as AdaBoost and XGBoost to achieve high prediction accuracy.",
      category: "MACHINE LEARNING",
    tech: ["Python", "EDA", "Genai", "NumPy"],
    link: "https://github.com/DishaJarad/AI-Heart-Disease-Prediction",
    status: "Completed",
    date: "2025",
    featured: true,
    complexity: "Intermediate"
  },
   {
    title: "Email Spam Classifier ",
    description: "Developed a machine learning model to classify emails as spam or legitimate using natural language processing techniques.Applied text preprocessing, feature extraction, and classification algorithms to improve email filtering accuracy.",
category: "MACHINE LEARNING",
    tech: ["Python", "Streamlit", "Genai", "NumPy"],
    link: "https://github.com/DishaJarad/Spam-Email-Detection",
    status: "Completed",
    date: "2025",
    featured: true,
    complexity: "Intermediate"
  },


];

const categories = [
  { id: "ALL", name: "All Projects", icon: <FiLayers className="w-4 h-4" /> },
  { id: "Artificial Intelligence", name: "Artificial Intelligence", icon: <HiOutlineChip className="w-4 h-4" /> },
  { id: "WEB APP'S", name: "Web Apps", icon: <HiOutlineGlobeAlt className="w-4 h-4" /> },
  { id: "MACHINE LEARNING", name: "MACHINE LEARNING", icon: <FiCode className="w-4 h-4" /> },
 
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = selectedCategory === "ALL"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const featuredProjects = projects.filter(project => project.featured);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 30,
      },
    },
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed": return "#10B981";
      case "In Development": return "#F59E0B";
      case "Planning": return "#8B5CF6";
      default: return "#6B7280";
    }
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case "Advanced": return "#EF4444";
      case "Intermediate": return "#F59E0B";
      case "Beginner": return "#10B981";
      default: return "#6B7280";
    }
  };

  return (
    <section 
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <FiFolder 
              className="w-5 h-5" 
              style={{ color: 'var(--accent-primary)' }} 
            />
            <span 
              className="text-sm font-medium tracking-wide uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Portfolio Showcase
            </span>
          </div>
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Featured Projects
          </h2>
          <p 
            className="text-lg max-w-3xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Explore my diverse portfolio spanning Artificial Intelligence web applications, Machine learning, 
            and innovative solutions that demonstrate technical expertise and creative problem-solving
          </p>
        </motion.div>

        {/* Featured Projects Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: "Total Projects", value: projects.length, icon: <FiFolder className="w-4 h-4" /> },
            { label: "Technologies", value: "25+", icon: <FiCode className="w-4 h-4" /> },
            { label: "Categories", value: "3", icon: <FiLayers className="w-4 h-4" /> },
            { label: "Featured", value: featuredProjects.length, icon: <FiStar className="w-4 h-4" /> }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -2 }}
              className="text-center p-4 rounded-xl border"
              style={{ 
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-primary)'
              }}
            >
              <div 
                className="inline-flex items-center justify-center mb-2"
                style={{ color: 'var(--accent-primary)' }}
              >
                {stat.icon}
              </div>
              <div 
                className="text-xl font-bold mb-1"
                style={{ color: 'var(--text-primary)' }}
              >
                {stat.value}
              </div>
              <div 
                className="text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 mb-12 justify-center"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 border ${
                category.id === selectedCategory
                  ? "shadow-lg"
                  : "hover:shadow-md"
              }`}
              style={{
                background: category.id === selectedCategory 
                  ? 'var(--accent-primary)' 
                  : 'var(--bg-elevated)',
                color: category.id === selectedCategory 
                  ? 'white' 
                  : 'var(--text-secondary)',
                borderColor: category.id === selectedCategory 
                  ? 'var(--accent-primary)' 
                  : 'var(--border-primary)'
              }}
            >
              {category.icon}
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 
            className="text-2xl font-bold flex items-center gap-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {selectedCategory === "ALL" ? "All Projects" : categories.find(c => c.id === selectedCategory)?.name}
            <span 
              className="text-sm font-normal px-3 py-1 rounded-full"
              style={{ 
                background: 'var(--accent-primary)' + '15',
                color: 'var(--accent-primary)'
              }}
            >
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
            </span>
          </h3>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 rounded-2xl border transition-all duration-300 backdrop-blur-sm overflow-hidden"
              style={{ 
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-primary)',
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.1)'
              }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold" style={{
                  background: '#F59E0B15',
                  color: '#F59E0B'
                }}>
                  <FiStar className="w-3 h-3" />
                  Featured
                </div>
              )}

              {/* Status and Complexity Indicators */}
              <div className="flex items-center gap-2 mb-4">
                <span 
                  className="px-2 py-1 rounded-lg text-xs font-medium"
                  style={{
                    background: getStatusColor(project.status) + '15',
                    color: getStatusColor(project.status)
                  }}
                >
                  {project.status}
                </span>
                <span 
                  className="px-2 py-1 rounded-lg text-xs font-medium"
                  style={{
                    background: getComplexityColor(project.complexity) + '15',
                    color: getComplexityColor(project.complexity)
                  }}
                >
                  {project.complexity}
                </span>
              </div>

              {/* Project Header */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 
                    className="text-xl font-bold group-hover:text-blue-400 transition-colors"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                    <FiCalendar className="w-3 h-3" />
                    {project.date}
                  </div>
                </div>
                
                <p 
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.description}
                </p>
              </div>

              {/* Technology Stack */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 rounded-lg text-xs font-medium transition-colors"
                      style={{ 
                        background: 'var(--accent-primary)' + '10',
                        color: 'var(--accent-primary)',
                        border: `1px solid var(--accent-primary)25`
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span 
                      className="px-3 py-1 rounded-lg text-xs font-medium"
                      style={{ 
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-muted)'
                      }}
                    >
                      +{project.tech.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-3">
                {project.github && project.github !== "#" && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md"
                    style={{ 
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <FiGithub className="w-4 h-4" />
                    Code
                  </motion.a>
                )}
                
                {project.demo && project.demo !== "#" && (
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md"
                    style={{ 
                      background: 'var(--accent-primary)',
                      color: 'white'
                    }}
                  >
                    <FiExternalLink className="w-4 h-4" />
                    Demo
                  </motion.a>
                )}
              </div>

              {/* Hover Effect Overlay */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"
                style={{ background: 'var(--accent-primary)' }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <FiFolder className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
            <p style={{ color: 'var(--text-secondary)' }}>
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
