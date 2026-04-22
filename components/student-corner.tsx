import { BookOpen, FileText, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export default function StudentCorner() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Explore Programs',
      description: 'Discover our comprehensive range of technical programs',
      href: '/programs',
      count: '500+ Resources',
    },
    {
      icon: FileText,
      title: 'Join Community',
      description: 'Connect with thousands of aspiring tech professionals',
      href: '/community',
      count: '200+ Members',
    },
    {
      icon: BarChart3,
      title: 'View Achievements',
      description: 'See our students success stories and placements',
      href: '/achievements',
      count: 'Top Placements',
    },
  ]
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Student Corner
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to succeed in your learning journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {resources.map((resource) => {
            const Icon = resource.icon
            return (
              <Link key={resource.title} href={resource.href}>
                <div className="bg-card rounded-2xl p-8 border border-border shadow-md hover:shadow-lg hover:border-accent/50 transition-all cursor-pointer h-full">
                  <div className="mb-6">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {resource.description}
                  </p>
                  <p className="text-accent text-sm font-semibold">
                    {resource.count}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="bg-muted rounded-2xl p-8 border border-border text-center">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Need Support?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our dedicated student support team is available 24/7 to help you with any questions or concerns
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/support" className="inline-block">
              <button className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-secondary transition-colors">
                Get Help
              </button>
            </Link>
            <Link href="/contact" className="inline-block">
              <button className="bg-white border border-primary text-primary px-6 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
                Contact Support
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
