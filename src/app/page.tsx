// src/app/page.tsx

const Home = () => {
  return (
    <section className="min-h-screen flex flex-col-reverse lg:flex-row items-center justify-center gap-12 px-4 md:px-8 lg:px-20 py-10">
      
      {/* --- Left: Text Section --- */}
      <div className="text-center lg:text-left max-w-xl">
        <p className="text-sm text-blue-600 font-medium tracking-wide mb-2 uppercase">
          👋 Hello, I'm
        </p>
        
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
          Abdullah Shahid
        </h1>
        
        <p className="mt-4 text-lg text-gray-700">
          A results-driven <span className="font-semibold text-gray-900">Frontend Developer</span> building modern, fast, and elegant web experiences with <strong>Next.js</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong>.
        </p>

        <p className="mt-3 text-base text-gray-500">
          I focus on clean code, performance, and user-first design. Let’s create something impactful.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a
            href="/my-projects"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition"
          >
            View My Work
          </a>
          <a
            href="/contact"
            className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-2 px-6 rounded-md transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* --- Right: Profile Image --- */}
      <div className="flex justify-center items-center">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-blue-600 shadow-xl hover:scale-105 transition-transform duration-300">
          <img
            src="/abdullah.jpg"
            alt="Abdullah Shahid"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
