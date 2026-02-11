import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Emily R",
    country: "USA",
    text: "This platform changed the way I stay in touch with my friends and family. The interface is smooth, and I love how easy it is to share my moments!",
    img: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    name: "Amit K",
    country: "India",
    text: "Finally, a social network that understands what I need! The privacy features are a game-changer, and I feel safer sharing my life online.",
    img: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    name: "Sophie M",
    country: "UK",
    text: "I joined just to explore, but now I can't imagine my day without it. The real-time chat and engaging communities make every interaction special!",
    img: "https://randomuser.me/api/portraits/women/3.jpg"
  },
  {
    name: "Javier L",
    country: "Spain",
    text: "Running my small business has never been easier! This platform helped me connect with customers, promote my products, and grow my brand.",
    img: "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    name: "Lucas T",
    country: "Brazil",
    text: "The perfect blend of fun and functionality! Whether I want to go live, discover trending content, or just catch up with friends, everything is right here!",
    img: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    name: "Nora S",
    country: "Canada",
    text: "I've tried many social platforms, but this one truly stands out! The experience feels personal, the connections feel real, and every feature just makes sense.",
    img: "https://randomuser.me/api/portraits/women/6.jpg"
  }
];

const Testimonials = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    cardRefs.current.forEach((card) => {
      gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none"
        }
      });
    });
  }, []);

  return (
    <section className="bg-[#F8F9FA] py-24 px-6 md:px-16 w-full">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#1A1A1A] mb-16 tracking-tight">
          What Our Users Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="bg-gradient-to-br from-white via-gray-50 to-gray-100 
                         p-8 rounded-2xl 
                         flex flex-col justify-between transition-all duration-300
                         shadow-[0_25px_70px_rgba(255,255,255,1)] 
                         hover:shadow-[0_35px_100px_rgba(255,255,255,1.1)]
                         hover:-translate-y-2"
            >
              <div className="mb-6">
                {/* Stars */}
                <div className="flex space-x-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-[15px] leading-[1.6] font-medium">
                  "{item.text}"
                </p>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-3 mt-4">
                <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full object-cover shadow-sm"/>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">{item.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        <div className="flex justify-center mt-16">
          <button className="bg-white text-[#FF5F53] font-bold px-12 py-3 rounded-xl 
                             shadow-[0_25px_70px_rgba(255,255,255,1)] 
                             hover:shadow-[0_35px_100px_rgba(255,255,255,1.1)] 
                             hover:-translate-y-1 hover:scale-105 transition-all duration-300">
            See More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
