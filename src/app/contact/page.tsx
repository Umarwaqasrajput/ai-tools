export default function ContactPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p>Email: umarwaqasrajput552@gmail.com</p>
      <p>Phone: 0️⃣3️⃣0️⃣0️⃣ 1️⃣1️⃣9️⃣ 6️⃣0️⃣3️⃣0️⃣</p>
      <form className="mt-6 space-y-4">
        <input type="text" placeholder="Name" className="w-full p-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
        <textarea placeholder="Message" className="w-full p-2 border rounded"></textarea>
        <button className="bg-red-900 text-white px-4 py-2 rounded">Send Message</button>
      </form>
    </div>
  );
}
