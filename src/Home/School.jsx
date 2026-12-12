function School() {
  return (
    <main className="school-home mt-7.5 py-16">
      <div className="container w-[85%] m-auto">
        <h2 className="text-center text-[30px] font-semibold">School Clinic</h2>
        <div className="grid sm:grid-cols-2 place-items-center gap-10 mt-7.5">
          <img src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900" className="w-[75%] m-auto rounded-xl shadow-lg" alt="clinic" />
          <div className="text-center sm:text-left mt-3">
            <h2 className="text-[#439da5] text-[25px] font-medium mb-3">The School Clinic Services</h2>
            <p className="text-[17px] leading-loose text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, sapiente ex tempore cupiditate officiis dolor? Totam, nostrum fugit quia repellat ad error.</p>
          </div>
        </div>
      </div>
    </main>
  )
}
export default School
