export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-blue-50 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-bold text-blue-800 mb-6">
          Welcome to ABC School
        </h1>
        <p className="text-lg text-gray-700 leading-8">
          At ABC School, we focus on building strong foundations  
          for every student. Our goal is to create a learning  
          environment where curiosity and knowledge grow together.  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/download.jpeg"
          alt="School Building"
          width={300}
          height={300}
          className="rounded-2xl border-4 border-blue-400 shadow-lg"
        />
      </div>
    </main>
  );
}
