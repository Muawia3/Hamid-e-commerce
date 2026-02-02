import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section id="newsletter" className="py-16 bg-indigo-600 text-white relative overflow-hidden" style={{background: 'linear-gradient(to right, #4f46e5, #7c3aed)'}}>
      <div className="absolute inset-0" style={{opacity: 0.1}}>
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
        <div className="mb-6">
          <i className="fas fa-envelope-open-text text-5xl mb-4 inline-block"></i>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Exclusive Community</h2>
        <p className="text-lg mb-8 text-white" style={{opacity: 0.9}}>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-6 py-4 rounded-lg text-gray-800 flex-grow max-w-md focus:outline-none focus:ring-2 focus:ring-yellow-400" 
            required
          />
          <button type="submit" className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-300 transition-all hover:scale-105 shadow-lg">
            Subscribe Now <i className="fas fa-paper-plane ml-2"></i>
          </button>
        </form>
        {subscribed && (
          <div className="mt-4 bg-green-500 text-white px-6 py-3 rounded-lg inline-block animate-fade-in">
            <i className="fas fa-check-circle mr-2"></i>
            Successfully subscribed! Check your email.
          </div>
        )}
        <div className="mt-8 flex justify-center gap-6 text-sm text-white" style={{opacity: 0.8}}>
          <div className="flex items-center gap-2">
            <i className="fas fa-check"></i>
            <span>No spam, ever</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-check"></i>
            <span>Exclusive deals</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-check"></i>
            <span>Unsubscribe anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
