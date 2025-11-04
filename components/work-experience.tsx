"use client"

import { CheckCircle2 } from "lucide-react"

export default function WorkExperience() {
  const experiences = [
    {
      id: 1,
      company: "TechCorp Solutions",
      position: "Senior Android Developer",
      period: "2023 - Present",
      description: "Leading mobile development initiatives for enterprise healthcare applications serving 100K+ users",
      responsibilities: [
        "Architected and led development of mobile app with 4.8★ rating",
        "Mentored team of 3 junior developers",
        "Reduced app crash rate by 40% through performance optimization",
        "Implemented real-time synchronization using Firebase",
      ],
      skills: ["Kotlin", "Android", "Firebase", "Architecture Design"],
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      id: 2,
      company: "InnovateTech",
      position: "Full-Stack Developer",
      period: "2021 - 2023",
      description: "Developed and maintained full-stack web applications for fintech and SaaS clients",
      responsibilities: [
        "Built financial dashboard processing 10M+ transactions daily",
        "Designed RESTful APIs handling 100K requests/hour",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Collaborated with product and design teams on UX improvements",
      ],
      skills: ["Next.js", "Node.js", "PostgreSQL", "DevOps"],
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      id: 3,
      company: "StartupHub",
      position: "Mobile Developer",
      period: "2019 - 2021",
      description: "Built MVP and production-ready mobile apps for early-stage startups",
      responsibilities: [
        "Developed 5 production mobile apps from concept to launch",
        "Increased app retention rate from 20% to 60%",
        "Implemented push notifications and analytics",
        "Managed App Store and Google Play submissions",
      ],
      skills: ["React Native", "Flutter", "JavaScript", "Mobile UX"],
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      id: 4,
      company: "Freelance",
      position: "Independent Developer",
      period: "2018 - 2019",
      description: "Worked on various projects including mobile apps, web applications, and consultancy",
      responsibilities: [
        "Delivered 15+ projects on time and within budget",
        "Maintained 98% client satisfaction rating",
        "Contributed to open-source projects",
        "Built personal brand with 5K+ GitHub followers",
      ],
      skills: ["Full-Stack", "Entrepreneurship", "Open Source", "Consulting"],
      color: "from-orange-500/20 to-red-500/20",
    },
  ]

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="section-heading mb-4">Work Experience</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          My professional journey building innovative solutions across mobile, web, and full-stack development.
        </p>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div key={exp.id} className="relative">
            {/* Timeline line */}
            {idx !== experiences.length - 1 && (
              <div className="absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-accent to-transparent"></div>
            )}

            <div className={`bg-gradient-to-br ${exp.color} border border-border rounded-xl p-8`}>
              {/* Timeline dot */}
              <div className="absolute left-0 top-8 w-16 h-16 -translate-x-1/2 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-accent border-4 border-background"></div>
              </div>

              <div className="pl-12 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold">{exp.position}</h3>
                  <p className="text-accent font-semibold">{exp.company}</p>
                  <p className="text-muted-foreground text-sm">{exp.period}</p>
                </div>

                <p className="text-foreground">{exp.description}</p>

                <div className="space-y-3">
                  <p className="font-semibold text-foreground">Key Achievements:</p>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex gap-3 text-foreground">
                        <CheckCircle2 size={20} className="text-accent flex-shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
