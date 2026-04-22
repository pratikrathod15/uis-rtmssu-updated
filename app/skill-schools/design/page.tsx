export default function DesignPage() {
  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Design & Creative Skills
          </h1>
          <p className="text-muted-foreground text-lg">
            Nurturing creativity and innovation through design, media, and visual storytelling.
          </p>
        </div>

        {/* About */}
        <div className="mb-12">
          <p className="text-muted-foreground leading-relaxed">
            The Design & Creative Skills school focuses on developing artistic and creative
            abilities in students. From UI/UX design to graphic design and multimedia,
            the programs combine creativity with technology to prepare students for
            modern digital industries.
          </p>
        </div>

        {/* Undergraduate */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Undergraduate Programs
          </h2>

          <div className="bg-card p-6 rounded-xl shadow border flex gap-6 items-center">
            <img
              src="/design-ug.jpg"
              alt="Design UG"
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-lg mb-2">
                Diploma / Design Basics
              </h3>
              <p className="text-muted-foreground text-sm mb-3">
                Learn fundamentals of graphic design, UI/UX, color theory,
                and creative tools like Photoshop and Figma.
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
            Advanced Programs
          </h2>

          <div className="bg-card p-6 rounded-xl shadow border flex gap-6 items-center">
            <img
              src="/design-pg.jpg"
              alt="Design PG"
              className="w-32 h-32 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-lg mb-2">
                UI/UX & Creative Specialization
              </h3>
              <p className="text-muted-foreground text-sm mb-3">
                Advanced training in UI/UX design, branding, digital media,
                and creative problem-solving for industry roles.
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