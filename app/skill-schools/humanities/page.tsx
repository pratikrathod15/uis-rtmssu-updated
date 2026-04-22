export default function HumanitiesPage() {
  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            School of Humanities Skills
          </h1>
          <p className="text-muted-foreground text-lg">
            Developing critical thinking, communication, and cultural understanding for a global future.
          </p>
        </div>

        {/* About Section */}
        <div className="mb-12">
          <p className="text-muted-foreground leading-relaxed">
            The School of Humanities Skills focuses on building strong analytical,
            communication, and interpersonal abilities. Students explore subjects
            like psychology, literature, sociology, and media studies while gaining
            practical exposure through projects and real-world applications.
          </p>
        </div>

        {/* Undergraduate */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Undergraduate Programs
          </h2>

          <div className="bg-card p-6 rounded-xl shadow border flex gap-6 items-center">
            <img
              src="/humanities-ug.jpg"
              alt="UG Humanities"
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-lg mb-2">
                BA / Diploma Programs
              </h3>
              <p className="text-muted-foreground text-sm mb-3">
                Explore subjects like psychology, sociology, communication,
                and media studies with practical exposure.
              </p>

              <button className="border px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition">
                Learn more →
              </button>
            </div>
          </div>
        </div>

        {/* Postgraduate */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Postgraduate Programs
          </h2>

          <div className="bg-card p-6 rounded-xl shadow border flex gap-6 items-center">
            <img
              src="/humanities-pg.jpg"
              alt="PG Humanities"
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-lg mb-2">
                MA / Advanced Studies
              </h3>
              <p className="text-muted-foreground text-sm mb-3">
                Advanced programs focusing on research, communication,
                behavioral science, and global perspectives.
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