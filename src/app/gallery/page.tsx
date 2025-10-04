"use client";
import Image from "next/image";

export default function GalleryPage() {
  const images = [
    "/11.jpg",
    "/a.jpg",
    "/5.jpg",
    "/44.jpg",
    "/22.jpg",
    "/6.jpg",
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">
        AI Technology Gallery
      </h1>
      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
        Explore moments of innovation, creativity, and technology in action.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {images.map((src, index) => (
          <div
            key={index}
            className="relative w-full h-64 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform"
          >
            <Image
              src={src}
              alt={`Gallery Image ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
