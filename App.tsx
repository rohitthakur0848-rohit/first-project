
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AIChatBot from './components/AIChatBot';
import ConsultationModal from './components/ConsultationModal';

const App: React.FC = () => {
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onBookClick={() => setIsConsultModalOpen(true)} />
      
      <main className="flex-grow">
        <section className="pt-24 pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
                Professional <span className="text-indigo-900">CA Services</span> for Your Business
              </h1>
              <p className="text-xl text-slate-600">Expert Income Tax, GST, and Audit solutions provided with integrity and precision.</p>
              <button 
                onClick={() => setIsConsultModalOpen(true)}
                className="px-8 py-4 bg-indigo-900 text-white rounded-xl font-bold hover:bg-indigo-800 transition-all"
              >
                Book Free Consultation
              </button>
            </div>
            <div className="md:w-1/2">
              <img src="https://picsum.photos/800/600?business" className="rounded-3xl shadow-2xl" alt="CA Office" />
            </div>
          </div>
        </section>

        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-12">Our Specialized Services</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              {['Income Tax', 'GST Compliance', 'Statutory Audit'].map((service, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-2xl font-bold text-indigo-900 mb-4">{service}</h3>
                  <p className="text-slate-600 mb-4">Complete solutions including filing, representation, and advisory for your peace of mind.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-indigo-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2024 Professional CA Associates. Serving with Excellence.</p>
        </div>
      </footer>

      <AIChatBot />
      <ConsultationModal isOpen={isConsultModalOpen} onClose={() => setIsConsultModalOpen(false)} />
    </div>
  );
};

export default App;
