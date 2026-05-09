function Footer() {
  return (
    <footer className="bg-black text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">

        {/* Logo / About */}
        <div>
          <h2 className="text-xl font-bold mb-2">EventHub</h2>
          <p className="text-gray-400 text-sm">
            Manage and explore events easily with our platform.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Quick Links</h2>
          <ul className="space-y-1 text-gray-400">
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/register">Register</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Contact</h2>
          <p className="text-gray-400 text-sm">📧 support@eventhub.com</p>
          <p className="text-gray-400 text-sm">📍 India</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm border-t border-gray-700 py-3">
        © 2026 EventHub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;