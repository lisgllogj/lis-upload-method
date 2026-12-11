
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0b0d] text-white">
      <header className="border-b border-white/10 p-6 flex justify-between">
        <h1 className="text-2xl font-black">
          LIS <span className="text-red-500">UPLOAD</span>
        </h1>
        <span className="text-red-400 text-sm">PUBLIC BETA</span>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <p className="text-red-500 font-bold">
          LIS ENGINE V1
        </p>

        <h2 className="text-5xl font-black mt-5">
          YOUR VIDEO.
          <br />
          YOUR METHOD.
          <br />
          <span className="text-red-500">YOUR QUALITY.</span>
        </h2>

        <p className="text-gray-400 mt-6">
          Independent video processing platform.
        </p>

        <div className="grid sm:grid-cols-2 gap-5 mt-12">
          <div className="bg-[#201619] border border-red-800 rounded-xl p-6">
            <h3 className="text-2xl font-bold">LIS EDIT</h3>
            <p className="text-gray-400 mt-3">
              Quality-focused video processing.
            </p>
          </div>

          <div className="bg-[#201619] border border-red-800 rounded-xl p-6">
            <h3 className="text-2xl font-bold">LIS NOVA</h3>
            <p className="text-gray-400 mt-3">
              Independent quality encoding pipeline.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
