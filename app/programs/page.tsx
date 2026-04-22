export default function ProgramsPage() {
    return (
        <div className="min-h-screen bg-white py-16 px-4">
            <div className="max-w-6xl mx-auto text-center">

                <h1 className="text-4xl font-bold mb-6">
                    Our Programs
                </h1>

                <p className="text-gray-600 mb-12">
                    Explore our wide range of industry-focused programs
                </p>

                <div className="grid md:grid-cols-3 gap-6">

                    <div className="bg-gray-100 p-6 rounded-xl">
                        <h3 className="font-semibold text-lg">Full Stack Development</h3>
                    </div>

                    <div className="bg-gray-100 p-6 rounded-xl">
                        <h3 className="font-semibold text-lg">Data Science</h3>
                    </div>

                    <div className="bg-gray-100 p-6 rounded-xl">
                        <h3 className="font-semibold text-lg">Cloud Computing</h3>
                    </div>

                </div>

            </div>
        </div>
    )
}