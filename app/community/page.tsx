import Link from 'next/link'
import { Users, MessageCircle, Calendar, Globe } from 'lucide-react'

export default function JoinCommunityPage() {
  const features = [
    {
      icon: Users,
      title: 'Network with Peers',
      desc: 'Connect with students, alumni, and industry professionals',
    },
    {
      icon: MessageCircle,
      title: 'Discussion Forums',
      desc: 'Engage in technical discussions and doubt solving',
    },
    {
      icon: Calendar,
      title: 'Events & Webinars',
      desc: 'Participate in workshops, hackathons, and live sessions',
    },
    {
      icon: Globe,
      title: 'Global Community',
      desc: 'Be part of a growing international learning network',
    },
  ]

  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Join Our Community
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Become a part of an active learning ecosystem where collaboration,
            growth, and opportunities thrive.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition"
              >
                <Icon className="text-primary mb-4" size={30} />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center bg-muted p-10 rounded-2xl border">
          <h2 className="text-2xl font-semibold mb-4">
            Ready to Join the Community?
          </h2>
          <p className="text-muted-foreground mb-6">
            Sign up now and start connecting with like-minded learners.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/register">
              <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-secondary transition">
                Join Now
              </button>
            </Link>

            <Link href="/contact">
              <button className="border border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
                Contact Us
              </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}