const Hero = () => {
  return (
    <section id="home" className="hero flex items-center mt-16 relative overflow-hidden">
      <div className="absolute inset-0" style={{background: 'linear-gradient(to bottom right, rgba(79, 70, 229, 0.2), rgba(124, 58, 237, 0.2), rgba(236, 72, 153, 0.2))'}}></div>
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block mb-4 animate-bounce">
            <span className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold">
              ✨ New Collection 2026
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Elevate Your Style with<br/>
            <span className="text-yellow-400">
              Premium Fashion
            </span>
          </h1>
          <p className="text-xl text-white mb-8">Discover premium quality products that combine elegance and comfort. Experience luxury shopping at its finest.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#products">
              <button className="btn-primary text-white px-8 py-3 rounded-full font-medium text-lg shadow-lg hover:shadow-xl">
                Shop Now <i className="fas fa-arrow-right ml-2"></i>
              </button>
            </a>
            <a href="#categories">
              <button className="text-white px-8 py-3 rounded-full font-medium text-lg transition-all border-2 border-white" style={{backgroundColor: 'rgba(255,255,255,0.2)'}}>
                Explore Collections
              </button>
            </a>
          </div>
          <div className="flex gap-8 mt-8">
            <div className="text-white">
              <div className="text-3xl font-bold">50K+</div>
              <div className="text-sm text-white" style={{opacity: 0.8}}>Happy Customers</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold">4.9★</div>
              <div className="text-sm text-white" style={{opacity: 0.8}}>Average Rating</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-sm text-white" style={{opacity: 0.8}}>Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
