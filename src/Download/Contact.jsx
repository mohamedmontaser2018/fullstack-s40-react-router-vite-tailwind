function Contact() {
  return (
    <section className="w-[90%] max-w-xl m-auto py-12">
      <h1 className="text-3xl font-semibold text-center mb-6">Hello From Contact Page</h1>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <input className="w-full border rounded-lg p-3" placeholder="Name" />
        <input className="w-full border rounded-lg p-3" type="email" placeholder="Email" />
        <textarea className="w-full border rounded-lg p-3" rows="4" placeholder="Message"></textarea>
        <button className="w-full bg-[#439da5] hover:bg-[#2f7f86] text-white rounded-lg p-3">Send</button>
      </form>
    </section>
  )
}
export default Contact
