function Skills() {
  const skills = [
    { name: 'React', level: 90, icon: '⚛️', color: 'from-[#2DD4BF] to-[#14B8A6]' },
    { name: 'JavaScript', level: 95, icon: '💛', color: 'from-[#FACC15] to-[#EAB308]' },
    { name: 'HTML/CSS', level: 95, icon: '🎨', color: 'from-[#FB923C] to-[#F97316]' },
    { name: 'Node.js', level: 85, icon: '🟢', color: 'from-[#4ADE80] to-[#22C55E]' },
    { name: 'TypeScript', level: 80, icon: '💙', color: 'from-[#60A5FA] to-[#3B82F6]' },
    { name: 'Git', level: 90, icon: '📦', color: 'from-[#FB923C] to-[#EA580C]' },
    { name: 'UI/UX Design', level: 85, icon: '✨', color: 'from-[#C084FC] to-[#A855F7]' },
    { name: 'Java', level: 75, icon: '☕', color: 'from-[#F87171] to-[#EF4444]' },
    { name: 'Spring Boot', level: 70, icon: '🌱', color: 'from-[#4ADE80] to-[#16A34A]' },
    { name: 'Docker', level: 65, icon: '🐳', color: 'from-[#38BDF8] to-[#0284C7]' }
  ];

  return (
    <section
      className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-[#061520] dark:to-[#0A1F2E] transition-colors duration-300"
      id="skills"
    >
      <div className="max-w-[1280px] mx-auto px-8">
        <h2 className="text-5xl font-extrabold text-center mb-16 relative text-slate-900 dark:text-white">
          My Skills
          <span className="block w-[100px] h-1 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] mt-4 mx-auto rounded-full"></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white dark:bg-[#0F2533] p-6 rounded-2xl border border-slate-200 dark:border-[#1E3A4A] hover:border-transparent transition-all duration-300">
                <div className="text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{skill.name}</h3>
                <div className="relative">
                  <div className="h-3 bg-slate-200 dark:bg-[#112A3A] rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                    </div>
                  </div>
                  <span className="absolute -top-6 right-0 text-sm font-semibold text-slate-600 dark:text-[#94A3B8]">
                    {skill.level}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;