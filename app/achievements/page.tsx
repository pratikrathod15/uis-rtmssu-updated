import { Trophy, Award, Star, Medal } from 'lucide-react'

export default function AchievementsPage() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Top Placements',
      desc: '1000+ students placed in leading tech companies',
    },
    {
      icon: Award,
      title: 'Industry Recognition',
      desc: 'Recognized by top organizations for excellence in education',
    },
    {
      icon: Star,
      title: 'Student Success Stories',
      desc: 'Numerous students achieving high-paying roles globally',
    },
    {
      icon: Medal,
      title: 'Certifications',
      desc: 'Certified programs aligned with industry standards',
    },
  ]

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-16 bg-background">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">
            Achievements
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our milestones and the success stories of our students.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition"
              >
                <Icon className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h2 className="text-3xl font-bold text-primary">5000+</h2>
            <p className="text-muted-foreground text-sm">Students Trained</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">1000+</h2>
            <p className="text-muted-foreground text-sm">Placements</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">50+</h2>
            <p className="text-muted-foreground text-sm">Industry Partners</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">10+</h2>
            <p className="text-muted-foreground text-sm">Years Experience</p>
          </div>
        </div>

      </div>
    </div>
  )
}