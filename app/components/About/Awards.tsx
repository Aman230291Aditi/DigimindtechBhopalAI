// app/page.tsx (or pages/index.tsx)
export default function Awards() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Optional heading */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Security & Compliance
        </h2>

        {/* Three‑box grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Box 1 – SOC 2 Type 2 */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
              <span className="text-2xl">🔒</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              SOC 2 Type 2
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              SOC 2 Type 2 compliance ensures that Vectara follows rigorous
              standards for data security and privacy when handling customer
              information.
            </p>
            <div className="mt-4 inline-block bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
              AICPA
            </div>
          </div>

          {/* Box 2 – HIPAA Compliant */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
              <span className="text-2xl">🏥</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              HIPAA Compliant
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              HIPAA sets strict regulations to safeguard sensitive health data,
              ensuring its privacy and security.
            </p>
            <div className="mt-4 inline-block bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
              Health Data
            </div>
          </div>

          {/* Box 3 – ISO 27001 (placeholder) */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-purple-600 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              ISO 27001
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              ISO 27001 is an international standard for information security
              management, demonstrating our commitment to protecting your data.
            </p>
            <div className="mt-4 inline-block bg-purple-50 text-purple-700 text-xs font-medium px-3 py-1 rounded-full">
              International
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}