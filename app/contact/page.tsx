// app/contact/page.tsx
export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold mb-8">Get In Touch</h1>
      
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-3" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Message</label>
          <textarea rows={6} className="w-full border border-gray-300 rounded-lg px-4 py-3"></textarea>
        </div>
        <button 
          type="submit"
          className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}