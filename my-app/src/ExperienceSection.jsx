export default function ExperienceSection() {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#1E2938] to-[#0F172A] py-20 px-6 overflow-hidden">

      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-gradient-to-br from-[#D8C369] to-[#E4D28D] opacity-20 blur-3xl shadow-lg"></div>
      <div className="absolute top-24 right-0 w-72 h-72 rounded-tr-[120px] rounded-bl-[80px] bg-gradient-to-r from-[#D8C369] to-[#E4D28D] opacity-20 blur-2xl shadow-md"></div>
      <div className="absolute bottom-0 left-1/3 w-48 h-48 rotate-45 rounded-3xl bg-gradient-to-t from-[#D8C369] to-[#E4D28D] opacity-15 blur-2xl shadow-sm"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-snug text-transparent bg-clip-text bg-gradient-to-r from-[#D8C369] to-[#E4D28D]">
          Experience many firsts <br />
          with Residences in Kolkata
        </h2>
      </div>
    </section>
  );
}
