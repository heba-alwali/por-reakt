import React from "react";
import { useMemo, useState } from "react";
import ProfileCard from "./components/ProfileCard";
import ProductCard from "./components/ProductCard";
import MemberCard from "./components/MemberCard";
import { teamMembers } from "./data";

const products = [
  {
    id: 1,
    title: "Studio Ceramic Kettle",
    description: "Matte off-white, 1.2L capacity, cordless wood base",
    price: 85,
    image: "https://images.unsplash.com/photo-1594213114663-d94db9b171a7?w=900",
    isNew: true,
  },
  {
    id: 2,
    title: "Aero Wireless Headphones",
    description: "Noise-cancelling, 40h battery, spatial audio",
    price: 220,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    isNew: false,
  },
  {
    id: 3,
    title: "Element Brass Desk Lamp",
    description: "Natural concrete base, dimmer switch, warm bulb",
    price: 68,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    isNew: false,
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");

  const departments = [
    "All Departments",
    ...new Set(teamMembers.map((member) => member.department)),
  ];

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return teamMembers.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query);

      const matchesDepartment =
        department === "All Departments" ||
        member.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [search, department]);

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">REACT • PRACTICE PROJECT</p>
        <h1>React Component Tasks</h1>
        <p>Three practical examples: JSX, Props, and Rendering Lists.</p>
      </header>

      <section className="task-section">
        <div className="section-heading">
          <span className="task-number">01</span>
          <div>
            <h2>Profile Card</h2>
            <p>JSX + Basic Component</p>
          </div>
        </div>
        <ProfileCard />
      </section>

      <section className="task-section">
        <div className="section-heading">
          <span className="task-number">02</span>
          <div>
            <h2>New Arrivals</h2>
            <p>Props + Destructuring + Conditional Rendering</p>
          </div>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              description={product.description}
              price={product.price}
              image={product.image}
              isNew={product.isNew}
            />
          ))}
        </div>
      </section>

      <section className="task-section">
        <div className="team-heading">
          <div className="section-heading">
            <span className="task-number">03</span>
            <div>
              <h2>Team Directory</h2>
              <p>Manage and explore your team members and roles ({filteredMembers.length} active members)</p>
            </div>
          </div>
          <div className="team-tools">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search team members..."
              aria-label="Search team members"
            />
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              aria-label="Filter by department"
            >
              {departments.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="team-grid">
          {filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))
          ) : (
            <p className="empty-state">No team members match your search.</p>
          )}
        </div>
      </section>
      <footer>Built with React components • Practice Tasks 01–03</footer>
    </main>
  );
}
