export default function MissionPage() {
    return (
        <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">

                {/* Heading */}
                <h1 className="text-4xl font-bold text-gray-900 text-center mb-6">
                    Mission & Vision
                </h1>

                <p className="text-lg text-gray-600 text-center mb-12">
                    Driving excellence in education through innovation, skill development, and industry alignment.
                </p>

                {/* Mission Section */}
                <div className="bg-gray-100 rounded-xl p-8 shadow-sm mb-10">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                        Our Mission
                    </h2>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        To provide high-quality, industry-relevant education that empowers students
                        with practical skills, critical thinking abilities, and a strong ethical foundation.
                    </p>

                    <ul className="list-disc pl-5 text-gray-700 space-y-2">
                        <li>Deliver skill-based, career-oriented programs</li>
                        <li>Promote hands-on learning and real-world exposure</li>
                        <li>Encourage innovation and entrepreneurship</li>
                        <li>Support holistic student development</li>
                    </ul>
                </div>

                {/* Vision Section */}
                <div className="bg-gray-100 rounded-xl p-8 shadow-sm mb-10">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                        Our Vision
                    </h2>

                    <p className="text-gray-700 leading-relaxed mb-4">
                        To be a leading institution recognized for excellence in skill-based education,
                        innovation, and producing globally competent professionals.
                    </p>

                    <ul className="list-disc pl-5 text-gray-700 space-y-2">
                        <li>Become a center of excellence in technical education</li>
                        <li>Bridge the gap between academia and industry</li>
                        <li>Foster leadership and lifelong learning</li>
                        <li>Contribute to national and global development</li>
                    </ul>
                </div>

                {/* Values Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <div className="bg-white border rounded-xl p-6 shadow-sm text-center">
                        <h3 className="text-lg font-semibold mb-2">Integrity</h3>
                        <p className="text-sm text-gray-600">
                            We uphold strong ethical values in all our actions.
                        </p>
                    </div>

                    <div className="bg-white border rounded-xl p-6 shadow-sm text-center">
                        <h3 className="text-lg font-semibold mb-2">Innovation</h3>
                        <p className="text-sm text-gray-600">
                            Encouraging creativity and forward-thinking approaches.
                        </p>
                    </div>

                    <div className="bg-white border rounded-xl p-6 shadow-sm text-center">
                        <h3 className="text-lg font-semibold mb-2">Excellence</h3>
                        <p className="text-sm text-gray-600">
                            Striving for the highest standards in education.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
}