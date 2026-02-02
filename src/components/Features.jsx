const Features = () => {
  const features = [
    {
      icon: "fa-truck-fast",
      title: "Free Shipping",
      description: "On orders over $50"
    },
    {
      icon: "fa-shield-halved",
      title: "Secure Payment",
      description: "100% secure transactions"
    },
    {
      icon: "fa-rotate-left",
      title: "Easy Returns",
      description: "30-day return policy"
    },
    {
      icon: "fa-headset",
      title: "24/7 Support",
      description: "Dedicated customer service"
    }
  ];

  return (
    <section className="py-12 bg-white border-t border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-block mb-4 text-indigo-600 group-hover:scale-110 transition-transform">
                <i className={`fas ${feature.icon} text-4xl`}></i>
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
