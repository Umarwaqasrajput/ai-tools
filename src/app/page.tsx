import Image from "next/image";

export default function HomePage() {
  return (
    <div className="p-10">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-10 ">
        {/* Left Content */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4 bg-red-600 text-white p-4 rounded-lg shadow-md">
            Welcome to the Future of Artificial Intelligence
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Artificial Intelligence (AI) is transforming the world by automating
            processes, enhancing decision-making, and unlocking innovative
            opportunities across industries. Our platform helps you explore the
            best AI tools and technologies that are shaping tomorrow.
          </p>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/1.jpg"  // 👈 اپنی AI picture کا نام رکھ دیں public/images میں
            alt="Artificial Intelligence"
            width={400}
            height={300}
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Blue Highlight Bar */}
      <div className="bg-blue-600 text-white text-center py-6 mt-10 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold">
          Artificial Intelligence  Powering the Future
        </h2>
      </div>

      {/* Extra Image Section */}
      <section className="mt-10 flex flex-col md:flex-row items-center gap-8 bg-gray-100 p-6 rounded-lg shadow-md">
        {/* Left Text */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-3">Why Artificial Intelligence?</h3>
          <p className="text-gray-700 leading-relaxed">
            AI is not just about machines  its about creating smarter solutions
            that improve lives, optimize businesses, and revolutionize the way we
            think and work. From self-driving cars to personalized education,
            AI is making the impossible possible.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/2.jpg" // 👈 ایک اور تصویر رکھ دیں public/images میں
            alt="AI Future"
            width={400}
            height={300}
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>
    </div>
  );
}
