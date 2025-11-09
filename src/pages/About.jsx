import React from "react";

const About = () => {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#0a0a2a] via-[#1a1a4a] to-[#020617] py-24 sm:py-32">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=80"
        alt="Students learning online"
        className="absolute inset-0 -z-10 w-full h-full object-cover opacity-40"
      />

      {/* Decorative Gradient Shapes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-tr from-blue-600/20 via-purple-700/20 to-cyan-500/20 blur-3xl"
      />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading and Description */}
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
            Learn and Grow with Us
          </h2>
          <p className="mt-8 text-lg font-medium text-gray-300 sm:text-xl leading-relaxed">
            Join our IT Courses Platform and upskill yourself with expert-led
            training in Python, Web Development, Data Science, Cloud Computing,
            and more. Build your future-ready career today!
          </p>
        </div>

        {/* Navigation Links */}
        <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 text-lg font-semibold text-blue-300 sm:grid-cols-2 md:flex lg:gap-x-10">
            <a href="#" className="hover:text-white transition">
              Explore Courses <span aria-hidden="true">→</span>
            </a>
            <a href="#" className="hover:text-white transition">
              Join Internship Program <span aria-hidden="true">→</span>
            </a>
            <a href="#" className="hover:text-white transition">
              Meet Our Instructors <span aria-hidden="true">→</span>
            </a>
            <a href="#" className="hover:text-white transition">
              Career Support <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Stats Section */}
          <dl className="mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-blue-300">Online Courses</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                120+
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-blue-300">Students Enrolled</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                15,000+
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-blue-300">Expert Trainers</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                50+
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-base text-blue-300">Placement Support</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white">
                100%
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default About;



