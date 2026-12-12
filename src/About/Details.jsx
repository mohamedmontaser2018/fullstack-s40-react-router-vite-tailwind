function Details() {
  return (
    <section className="w-[85%] m-auto grid md:grid-cols-2 gap-6 py-12">
      <div className="p-10 bg-gray-900 text-white rounded-xl">
        <h2 className="text-2xl font-semibold mb-3">About the clinic</h2>
        <p className="text-gray-300">We provide first aid, health education and dental care for every student in the school.</p>
      </div>
      <div className="p-10 bg-gray-100 border rounded-xl">
        <h2 className="text-2xl font-semibold mb-3">Our team</h2>
        <p className="text-gray-600">Doctors and nurses available every school day from 8 AM to 3 PM.</p>
      </div>
    </section>
  )
}
export default Details
