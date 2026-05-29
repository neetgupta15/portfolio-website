function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-20 px-6"
    >
      <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
        Contact Me
      </h2>

      <form className="max-w-3xl mx-auto space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-xl bg-slate-800"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 rounded-xl bg-slate-800"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
          className="w-full p-4 rounded-xl bg-slate-800"
        ></textarea>

        <button
          className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold hover:bg-cyan-300"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;