export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-yellow-50 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-yellow-800 mb-6">
          Contact Us
        </h1>
        <p className="text-lg text-gray-700 leading-8">
          Have questions? Reach out to us.  
          <br />
          📍 Address: 123 Main Road, lalian  
          <br />
          📞 Phone: +92 300 1234567  
          <br />
          📧 Email: info@abcschool.com  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/image.jpeg"
          alt="Contact Office"
          width={300}
          height={300}
          className="rounded-3xl border-4 border-yellow-400 shadow-md"
        />
      </div>
    </div>
  );
}
