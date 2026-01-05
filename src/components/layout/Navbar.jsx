import Button from "../common/Button";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">
          App<span className="text-slate-500">Gallery</span>
        </h1>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          <a href="/" className="hover:text-slate-900">Discover</a>
          <a href="/submit" className="hover:text-slate-900">Submit</a>
        </nav>

        <Button size="sm">Login</Button>
      </div>
    </header>
  );
};

export default Navbar;
