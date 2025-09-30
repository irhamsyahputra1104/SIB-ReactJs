function Team() {
  const members = [
    { name: "Irham", role: "Frontend Developer", img: "/images/w.jpg" },
    { name: "Irham", role: "UI/UX Designer", img: "/images/w.jpg" },
    { name: "Irham", role: "Backend Developer", img: "/images/w.jpg" },
  ];

  return (
    <div id="team" className="container mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">Our Team</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {members.map((m, i) => (
          <div key={i} className="bg-white shadow-md rounded-lg text-center p-6">
            <img src={m.img} alt={m.name} className="w-32 h-32 mx-auto rounded-full mb-4" />
            <h3 className="text-xl font-semibold">{m.name}</h3>
            <p className="text-gray-500">{m.role}</p>
          </div>
        ))}
      </div>
    </div>
      );
}

export default Team;
