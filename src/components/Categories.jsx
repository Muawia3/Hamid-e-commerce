const Categories = () => {
  const categories = [
    {
      name: 'Apparel',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=300&fit=crop',
      alt: 'Modern fashion collection with various clothing items on display'
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=300&fit=crop',
      alt: 'Display of high-end accessories including watches and jewelry'
    },
    {
      name: 'Footwear',
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=300&fit=crop',
      alt: 'Luxury footwear collection with designer shoes arranged neatly'
    },
    {
      name: 'Home Decor',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      alt: 'Elegant home decor items including vases and decorative pieces'
    }
  ];

  return (
    <section id="categories" className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Shop By Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="category-card relative overflow-hidden rounded-lg group">
              <img 
                src={category.image} 
                alt={category.alt} 
                className="w-full h-48 object-cover group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <h3 className="text-white font-bold text-lg">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
