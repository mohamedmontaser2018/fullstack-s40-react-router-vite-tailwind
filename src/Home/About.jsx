function About() {
  const doctors = [1, 2, 3, 4]
  return (
    <section className="about-home py-16">
      <div className="container w-[85%] m-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {doctors.map((d) => (
          <div key={d} className="flex items-center gap-4">
            <img src={`https://i.pravatar.cc/80?img=${d + 10}`} className="w-16 h-16 rounded-full border-2 border-[#439da5]" alt="doctor" />
            <div>
              <h4 className="text-[#2a9d9f] font-bold text-lg">DR: Ali Omar</h4>
              <p className="text-gray-500 text-lg">DENTIST</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
export default About
