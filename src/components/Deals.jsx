const Deals = () => {
  return (
    <section className="py-16 bg-indigo-600 text-white" style={{background: 'linear-gradient(to right, #7c3aed, #4f46e5, #2563eb)'}}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block bg-white px-4 py-2 rounded-full text-sm font-semibold mb-4 text-indigo-600" style={{backgroundColor: 'rgba(255,255,255,0.2)'}}>
              🔥 Limited Time Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Flash Sale!<br />Up to 70% OFF
            </h2>
            <p className="text-lg mb-6 text-white" style={{opacity: 0.9}}>
              Don't miss out on our biggest sale of the season. Premium products at unbeatable prices.
            </p>
            <div className="flex gap-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">12</div>
                <div className="text-sm">Hours</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">34</div>
                <div className="text-sm">Minutes</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">56</div>
                <div className="text-sm">Seconds</div>
              </div>
            </div>
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg">
              Shop Now
            </button>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop" 
              alt="Flash sale products" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-gray-900 rounded-full w-24 h-24 flex items-center justify-center font-bold text-xl shadow-lg">
              70%<br/>OFF
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deals;
