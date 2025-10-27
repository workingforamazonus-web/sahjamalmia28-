
import React from 'react';

const UIDesignProcessPage: React.FC = () => {
  const processSteps = [
    { title: 'Research & Discovery', description: 'Understanding user needs, business goals, and competitor analysis.' },
    { title: 'Wireframing & Flow', description: 'Structuring content and defining intuitive user journeys.' },
    { title: 'Prototyping & Iteration', description: 'Creating interactive models in Figma for testing and feedback.' },
    { title: 'Visual Design', description: 'Applying brand guidelines, typography, and color palettes.' },
    { title: 'Testing & Hand-off', description: 'Ensuring design integrity and preparing assets for development.' },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">
        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Creative Flow</h1>
          <p className="mt-4 text-xl text-gray-300">Our UI Design Process with Figma & Canva</p>
        </header>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Our Design Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center p-4">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-500 rounded-full text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          <div className="grid md:grid-cols-2 gap-16 items-center bg-gray-800 p-10 rounded-lg">
            <div className="md:order-2">
              <img src="https://picsum.photos/seed/figma/800/600" alt="Figma Interface" className="rounded-lg shadow-2xl"/>
            </div>
            <div className="md:order-1">
              <h2 className="text-3xl font-bold mb-4">Our Toolkit: Figma</h2>
              <p className="text-gray-400 leading-relaxed">
                As experts in Figma, MiyaziVision leverages its collaborative power for high-fidelity wireframes, interactive prototypes, and scalable design systems. Figma enables us to ensure consistency and precision across all your digital touchpoints, facilitating a seamless workflow from concept to developer hand-off.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center bg-gray-800 p-10 rounded-lg">
            <div>
              <img src="https://picsum.photos/seed/canva/800/600" alt="Canva Interface" className="rounded-lg shadow-2xl"/>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Toolkit: Canva</h2>
              <p className="text-gray-400 leading-relaxed">
                We utilize Canva for rapid concept visualization, compelling mood boards, and creating stunning supplementary brand assets. Canva's versatility helps enhance your overall visual strategy, ensuring a cohesive and impactful design across all marketing materials and social media.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UIDesignProcessPage;
