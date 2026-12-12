const services = [
  { title: 'First Aids', icon: '🩹' },
  { title: 'Health education', icon: '📚' },
  { title: 'Dental care', icon: '🦷' },
  { title: 'Insurance', icon: '🛡️' },
]

function Touch() {
  return (
    <section className="touch-home py-20">
      <h2 className="text-center text-[30px] font-semibold text-white">Do not Hesitate To Be In Touch</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7.5 px-12.5 mt-17.5">
        {services.map((s) => (
          <div key={s.title} className="bg-white p-4 rounded-[5px] text-center shadow">
            <div className="text-5xl">{s.icon}</div>
            <h5 className="text-[20px] my-3 text-[#439daa] font-semibold">{s.title}</h5>
            <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis fugiat pariatur minus impedit?</p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Touch
