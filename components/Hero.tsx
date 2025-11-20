export default function Hero() {
  return (
    <section
      className="relative flex items-center justify-center min-h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581044777550-4cfa607037dc?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 py-12 md:py-24">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6">
          Discover Your Signature Style
        </h1>
        <p className="text-xl md:text-2xl font-light mb-10 opacity-90">
          Elegance meets modern sophistication. Explore our curated collections for the discerning individual.
        </p>
        <a href="/shop" className="inline-block px-10 py-5 bg-blue-600 text-white text-xl font-bold rounded-full shadow-2xl hover:bg-blue-700 transform hover:scale-105 transition duration-500 ease-in-out">
          Shop The Latest Collection
        </a>
      </div>
    </section>
  );
}