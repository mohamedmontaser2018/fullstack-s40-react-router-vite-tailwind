function Footer() {
  return (
    <footer className="bg-[#127d68] text-white pt-32 pb-12 rounded-t-[50%_120px]">
      <div className="w-[85%] m-auto grid lg:grid-cols-6 gap-8">
        <div className="lg:col-span-3 text-center mb-5">
          <h3 className="text-2xl font-semibold mb-2">Madrasty</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta dicta assumenda animi fugit nihil earum.</p>
        </div>
        <div className="lg:col-span-1 text-center lg:text-left">
          <h3 className="text-[#f48e7f] text-[20px] mb-3">Student</h3>
          <ul className="space-y-2"><li>Result</li><li>Exams</li><li>Quizzes</li><li>Courses</li></ul>
        </div>
        <div className="lg:col-span-1 text-center lg:text-left">
          <h3 className="text-[#f48e7f] text-[20px] mb-3">News</h3>
          <ul className="space-y-2"><li>Uniform</li><li>Champion</li><li>Tables</li></ul>
        </div>
        <div className="lg:col-span-1 text-center lg:text-left">
          <h3 className="text-[#f48e7f] text-[20px] mb-3">Contact</h3>
          <ul className="space-y-2"><li>203345345</li><li>info@example.com</li></ul>
        </div>
      </div>
    </footer>
  )
}
export default Footer
