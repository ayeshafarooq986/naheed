export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-green-50 px-12 py-10">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/img.jpeg"
          alt="Classroom"
          width={300}
          height={300}
          className="rounded-xl border-4 border-green-500 shadow-xl"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-4xl font-semibold text-green-900 mb-6">
          About Our School
        </h2>
        <p className="text-lg text-gray-800 leading-8">
          ABC School was established with the vision to provide  
          quality education. Our dedicated teachers, modern  
          classrooms, and focus on student growth make us  
          one of the leading institutions in the city.  
        </p>
      </div>
    </section>
  );
}
