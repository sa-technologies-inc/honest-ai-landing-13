
const WhitePapersHero = () => {
  return (
    <section className="bg-[#051836] text-white py-20 relative overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"
        }}
      />
      
      {/* Background pattern/texture overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Expert Insights, </span>
            <span className="text-blue-400">Proven Strategies</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-16 max-w-4xl mx-auto">
            Download comprehensive white papers with actionable AI implementation strategies and industry best practices.
          </p>
          
          {/* Statistics cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">20+</div>
              <div className="text-gray-300 text-lg">Years of Experience</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-2">Industry-Specific</div>
              <div className="text-gray-300 text-lg">Implementation Strategies</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">100%</div>
              <div className="text-gray-300 text-lg">Actionable Insights</div>
            </div>
          </div>
          
          {/* Call to action button */}
          <div className="mt-8">
            <button onClick={() => {
            const gridSection = document.getElementById('white-papers-grid');
            if (gridSection) {
              gridSection.scrollIntoView({
                behavior: 'smooth'
              });
            }
          }} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center gap-2">
              Explore White Papers
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhitePapersHero;
