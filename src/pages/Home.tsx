import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Card from '../components/Card';

const Home: React.FC = () => {
  const features = [
    {
      title: 'Modern Design',
      description: 'Beautiful, modern interfaces that engage users and enhance brand value.',
      icon: '🎨'
    },
    {
      title: 'Fast Performance',
      description: 'Optimized for speed with smooth animations and quick load times.',
      icon: '⚡'
    },
    {
      title: 'Responsive',
      description: 'Looks great on all devices from mobile to desktop.',
      icon: '📱'
    },
    {
      title: 'Secure',
      description: 'Built with security best practices to protect your data.',
      icon: '🔒'
    }
  ];

  const services = [
    {
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies.'
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design that creates engaging digital experiences.'
    },
    {
      title: 'Consulting',
      description: 'Expert advice on technology decisions and digital strategy.'
    }
  ];

  const testimonials = [
    {
      name: 'John Doe',
      role: 'CEO, Tech Company',
      quote: 'Outstanding work! The portfolio exceeded our expectations.'
    },
    {
      name: 'Jane Smith',
      role: 'Founder, Startup',
      quote: 'Professional, timely, and incredibly talented. Highly recommend!'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
              Welcome to My Portfolio
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              I create stunning digital experiences that help businesses grow and engage their audience.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/contact">
                <Button>Get Started</Button>
              </Link>
              <Link to="/about">
                <Button variant="outline">Learn More</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Choose Me
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              I deliver exceptional results with a focus on quality and customer satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              My Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-semibold text-primary mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              What Clients Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take my word for it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-secondary">
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-primary">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's work together to bring your vision to life.
          </p>
          <Link to="/contact">
            <Button variant="secondary">Contact Me</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
