import React from 'react';

const AccountCard = ({ icon, title, description, buttonText, onClick }) => (
  <button 
    onClick={onClick}
    className="group relative flex flex-col items-start text-left bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-ambient hover:shadow-ambient-hover hover:border-primary-container transition-all duration-300 transform hover:-translate-y-1"
  >
    <div className="w-14 h-14 rounded-lg bg-surface flex items-center justify-center mb-6 border border-outline-variant group-hover:bg-primary-container/10 group-hover:border-primary-container/50 transition-colors duration-300">
      <span className="material-symbols-outlined text-[32px] text-primary" style={{ fontVariationSettings: "'FILL' 0" }}>
        {icon}
      </span>
    </div>
    <h2 className="text-2xl font-semibold text-on-surface mb-1 border-b border-transparent group-hover:border-outline-variant/30 pb-2 w-full transition-all">
      {title}
    </h2>
    <p className="text-base text-on-surface-variant mb-12 flex-grow">
      {description}
    </p>
    <div className="w-full flex items-center justify-between mt-auto">
      <span className="text-sm font-semibold tracking-wide text-primary transition-colors">
        {buttonText}
      </span>
      <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors">
        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
      </div>
    </div>
  </button>
);

const OnboardingScreen = () => {
  const handleSelectAccount = (type) => { 
    alert(`Bạn vừa chọn: ${type}`); 
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      <header className="bg-surface sticky top-0 z-50 border-b border-outline-variant shadow-sm transition-all duration-200">
        <div className="flex justify-between items-center w-full px-4 md:px-10 h-20 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>token</span>
            </div>
            <a className="text-2xl font-bold text-on-surface" href="#">Nexus AI</a>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {['Solutions', 'Experts', 'Pricing', 'Community'].map((item) => (
              <a key={item} className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" href="#">{item}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a className="hidden md:block text-sm font-medium text-on-surface-variant hover:text-primary transition-colors px-4 py-2" href="#">Login</a>
            <button className="text-sm font-semibold bg-primary-container text-on-primary-container px-6 py-2.5 rounded-lg hover:bg-primary hover:text-on-primary transition-colors shadow-sm">
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow relative flex flex-col items-center justify-center py-20 px-4 md:px-10">
        <div 
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage: 'radial-gradient(var(--tw-colors-outline-variant) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
          }}
        ></div>

        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="mb-12 max-w-3xl">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-container/20 text-on-primary-container text-sm font-semibold mb-6 border border-primary-container/30">
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              Account Selection
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-on-surface mb-3 tracking-tight">
              Join the Future of AI Automation
            </h1>
            <p className="text-base md:text-lg text-on-surface-variant">
              Whether you're looking to scale your business or showcase your AI expertise, we have the right place for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <AccountCard 
              icon="domain" 
              title="Business Account" 
              description="Deploy intelligent automation, optimize workflows, and scale your enterprise with our premium AI tooling infrastructure." 
              buttonText="Select Business" 
              onClick={() => handleSelectAccount('Business')} 
            />
            <AccountCard 
              icon="terminal" 
              title="Expert Account" 
              description="Showcase your machine learning models, connect with enterprise clients, and monetize your technical expertise seamlessly." 
              buttonText="Select Expert" 
              onClick={() => handleSelectAccount('Expert')} 
            />
          </div>

          <div className="mt-12 text-sm text-on-surface-variant">
            Already have an account? <a className="font-medium text-primary hover:underline underline-offset-4" href="#">Log in here</a>.
          </div>
        </div>
      </main>

      <footer className="bg-surface-container-low border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 py-12 px-4 md:px-10 max-w-7xl mx-auto w-full">
          <div className="flex flex-col gap-3">
            <div className="text-2xl font-bold text-on-surface flex items-center gap-1">
              <span className="material-symbols-outlined text-[24px] text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>token</span>
              Nexus AI
            </div>
            <p className="text-sm text-on-surface-variant">© 2024 Nexus AI. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-x-6 gap-y-3 items-center">
            {['Terms of Service', 'Privacy Policy', 'Resources', 'Support'].map((link) => (
              <a key={link} className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OnboardingScreen;