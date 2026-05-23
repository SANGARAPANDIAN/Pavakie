'use client'

interface Leader {
  name: string
  role: string
  image: string
  description: string
  linkedin: string
  expertise: string[]
}

interface LeadershipTeamProps {
  leaders: Leader[]
}

export default function LeadershipTeam({ leaders }: LeadershipTeamProps) {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {leaders.map((leader, index) => (
        <div key={index} className="group relative">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center">
            {/* Profile Image */}
            <div className="relative mb-6">
              <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-primary-400 to-blue-600 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={leader.image} 
                  alt={leader.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to initials if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div 
                  className="w-full h-full bg-gradient-to-br from-primary-400 to-blue-600 rounded-2xl hidden items-center justify-center"
                >
                  <span className="text-3xl font-bold text-white">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              
              {/* Status Badge */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <h4 className="text-2xl font-bold text-gray-900 mb-2">{leader.name}</h4>
            <p className="text-primary-600 font-semibold mb-4">{leader.role}</p>
            <p className="text-gray-600 leading-relaxed mb-6">{leader.description}</p>
            
            {/* Expertise Tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {leader.expertise.map((skill, skillIndex) => (
                <span 
                  key={skillIndex}
                  className="px-3 py-1 text-xs font-medium bg-primary-50 text-primary-700 rounded-full border border-primary-200"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            {/* Social Link */}
            {/* <a 
              href={leader.linkedin}
              className="inline-flex items-center px-4 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors duration-200 group-hover:scale-105 transform transition-transform"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
              </svg>
              LinkedIn
            </a> */}
          </div>
        </div>
      ))}
    </div>
  )
}
