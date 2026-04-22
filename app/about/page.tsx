export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">
          Institution Overview
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-600 text-center mb-10">
          Building future-ready professionals through innovation, skills, and industry-driven education.
        </p>

        {/* Content */}
        <div className="space-y-6 text-gray-700 leading-relaxed">

          <p>
            RT-MSSU is a premier institution focused on delivering high-quality
            education aligned with industry standards. Our programs are designed
            to bridge the gap between academic knowledge and real-world skills.
          </p>

          <p>
            With a strong emphasis on practical learning, students engage in
            hands-on projects, internships, and collaborative learning
            environments that prepare them for modern career challenges.
          </p>

          <p>
            Our institution fosters innovation, critical thinking, and leadership,
            ensuring students are not only job-ready but also future-ready.
          </p>

        </div>

        {/* Highlights Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

          <div className="bg-gray-100 p-6 rounded-xl text-center shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Industry Focus</h3>
            <p className="text-gray-600 text-sm">
              Programs aligned with real-world industry needs.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl text-center shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Expert Faculty</h3>
            <p className="text-gray-600 text-sm">
              Learn from experienced professionals and mentors.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl text-center shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Career Support</h3>
            <p className="text-gray-600 text-sm">
              Placement assistance and career guidance.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}