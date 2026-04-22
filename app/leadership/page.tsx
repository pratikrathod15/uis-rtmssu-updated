export default function LeadershipPage() {
    return (
        <div className="bg-white min-h-screen py-16 px-4">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-4xl font-bold text-center mb-6">
                    Leadership
                </h1>

                <p className="text-center text-gray-600 mb-10">
                    Meet the visionary leaders guiding our institution toward excellence.
                </p>

                <div className="grid md:grid-cols-2 gap-6">

                    <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">Director</h3>
                        <p className="text-gray-600 text-sm">
                            Leading strategic initiatives and institutional growth.
                        </p>
                    </div>

                    <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">Academic Head</h3>
                        <p className="text-gray-600 text-sm">
                            Ensuring academic excellence and curriculum quality.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
}