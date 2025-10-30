import React from 'react';
import { Award, Heart, Sparkles, Users } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Customers' },
    { icon: Award, value: '100+', label: 'Awards Won' },
    { icon: Sparkles, value: '1000+', label: 'Products' },
    { icon: Heart, value: '95%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">About ETRO</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Welcome to ETRO, where fashion meets elegance. We curate the finest
          women's fashion pieces, bringing you timeless designs and premium
          quality that embodies sophistication and style.
        </p>
      </div>

      {/* Mission Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At ETRO, we believe that every woman deserves to feel confident,
            elegant, and beautiful. Our mission is to provide high-quality
            fashion pieces that inspire confidence and celebrate individuality.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We carefully select each piece in our collection, ensuring that
            quality, style, and craftsmanship meet our exacting standards. From
            everyday essentials to statement pieces, we offer fashion that stands
            the test of time.
          </p>
        </div>
        <div className="bg-gray-100 rounded-lg aspect-square flex items-center justify-center">
          <div className="text-6xl">👗</div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-rose-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality First</h3>
            <p className="text-gray-600">
              We never compromise on quality. Every piece is meticulously crafted
              to ensure lasting beauty and comfort.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="text-rose-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Trendsetting</h3>
            <p className="text-gray-600">
              We stay ahead of fashion trends, bringing you the latest styles
              while maintaining timeless elegance.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="text-rose-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Excellence</h3>
            <p className="text-gray-600">
              We strive for excellence in every aspect of our business, from
              customer service to product selection.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-rose-50 rounded-2xl p-12 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <stat.icon size={48} className="text-rose-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story Section */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
        <div className="max-w-3xl mx-auto space-y-6 text-gray-600 leading-relaxed">
          <p>
            ETRO was founded with a simple yet powerful vision: to make luxury
            fashion accessible to every woman. What started as a small boutique
            has grown into a trusted name in women's fashion.
          </p>
          <p>
            We collaborate with skilled artisans and designers from around the
            world to bring you unique, high-quality pieces. Each item in our
            collection tells a story of craftsmanship, dedication, and passion for
            fashion.
          </p>
          <p>
            Today, we continue to serve thousands of customers worldwide, helping
            them express their personal style and feel confident in what they wear.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white rounded-2xl p-12 text-center">
        <h2 className="text-4xl font-bold mb-4">Join the ETRO Community</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Be part of a community that celebrates fashion, elegance, and
          self-expression. Sign up for our newsletter to receive exclusive offers
          and styling tips.
        </p>
        <button className="bg-rose-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-rose-700 transition-colors">
          Subscribe Now
        </button>
      </div>
    </div>
  );
};

export default About;

