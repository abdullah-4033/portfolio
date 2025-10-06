// src/app/contact/page.tsx
const Contact = () => {
  return (
    <div className="mt-10 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Contact Me</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
