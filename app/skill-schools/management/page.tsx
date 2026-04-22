export default function ManagementPage() {
  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            School of Management & Commerce Skills
          </h1>
          <p className="text-muted-foreground text-lg">
            Empowering future business leaders with practical knowledge and industry-ready skills.
          </p>
        </div>

        {/* About Section */}
        <div className="mb-12">
          <p className="text-muted-foreground leading-relaxed">
            The School of Management & Commerce Skills is designed to equip students with a strong
            foundation in business, finance, and management principles. The curriculum blends
            theoretical knowledge with practical exposure, preparing students for real-world challenges
            in corporate and entrepreneurial environments.
          </p>
        </div>

        {/* Undergraduate Programs */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Undergraduate Programs
          </h2>

          <div className="bg-card p-6 rounded-xl shadow border flex gap-6 items-center">
            <img
              src="/management-ug.jpg"
              alt="UG Programs"
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-lg mb-2">
                BBA / B.Com Programs
              </h3>
              <p className="text-muted-foreground text-sm mb-3">
                Build a strong foundation in business management, accounting,
                marketing, and entrepreneurship with hands-on learning.
              </p>

              <button className="border px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition">
                Learn more →
              </button>
            </div>
          </div>
        </div>

        {/* Postgraduate Programs */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Postgraduate Programs
          </h2>

          <div className="bg-card p-6 rounded-xl shadow border flex gap-6 items-center">
            <img
              src="/management-pg.jpg"
              alt="PG Programs"
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-lg mb-2">
                MBA / M.Com Programs
              </h3>
              <p className="text-muted-foreground text-sm mb-3">
                Advanced programs focused on leadership, strategic management,
                finance, and global business practices.
              </p>

              <button className="border px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition">
                Learn more →
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}