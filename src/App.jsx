import { useState } from "react";
import "./App.css";

const data = [
  { postId: 1, id: 1, name: "Aliyev Jasur", email: "jasur.aliyev@mail.com", body: "Test body" },
  { postId: 1, id: 2, name: "Karimova Malika", email: "malika.karimova@mail.com", body: "Test body" },
  { postId: 1, id: 3, name: "Toshmatov Doston", email: "doston.toshmatov@mail.com", body: "Test body" },
  { postId: 1, id: 4, name: "Qodirov Shoxrux", email: "shoxrux.qodirov@mail.com", body: "Test body" },
  { postId: 1, id: 5, name: "Nazarova Shahnoza", email: "shahnoza.nazarova@mail.com", body: "Test body" },
  { postId: 1, id: 6, name: "Ahmedov Sardor", email: "sardor.ahmedov@mail.com", body: "Test body" },
  { postId: 1, id: 7, name: "Ismoilova Dildora", email: "dildora.ismoilova@mail.com", body: "Test body" },
  { postId: 1, id: 8, name: "Abdullayev Bekzod", email: "bekzod.abdullayev@mail.com", body: "Test body" },
  { postId: 1, id: 9, name: "Raximov Ulugbek", email: "ulugbek.raximov@mail.com", body: "Test body" },
  { postId: 1, id: 10, name: "Olimova Sevara", email: "sevara.olimova@mail.com", body: "Test body" },
  { postId: 1, id: 11, name: "Tursunov Anvar", email: "anvar.tursunov@mail.com", body: "Test body" },
  { postId: 1, id: 12, name: "Yusupova Madina", email: "madina.yusupova@mail.com", body: "Test body" },
  { postId: 1, id: 13, name: "Rustamov Akmal", email: "akmal.rustamov@mail.com", body: "Test body" },
  { postId: 1, id: 14, name: "Karimov Asror", email: "asror.karimov@mail.com", body: "Test body" },
  { postId: 1, id: 15, name: "Husanova Dilnoza", email: "dilnoza.husanova@mail.com", body: "Test body" },
  { postId: 1, id: 16, name: "Murodov Jahongir", email: "jahongir.murodov@mail.com", body: "Test body" },
  { postId: 1, id: 17, name: "Saidova Gulnoza", email: "gulnoza.saidova@mail.com", body: "Test body" },
  { postId: 1, id: 18, name: "Shermatov Otabek", email: "otabek.shermatov@mail.com", body: "Test body" },
  { postId: 1, id: 19, name: "Nurmuhammedov Temur", email: "temur.nurmuhammedov@mail.com", body: "Test body" },
  { postId: 1, id: 20, name: "Xolmatova Nigora", email: "nigora.xolmatova@mail.com", body: "Test body" }
];

function SearchUsers() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(20);

  const filteredUsers = data.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const visibleData = filteredUsers.slice(0, visibleCount);

  return (
    <div className="search-container">

<h2 className="search-title">User Cards Search 🔍</h2>

<input
  className="search-input"
  placeholder="Search name..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

<div className="card-grid">
{visibleData.map(user => (
  <div className="user-card" key={user.id}>
    <h3>{user.name}</h3>
    <p>{user.body}</p>
    <small className="user-email">{user.email}</small>
  </div>
))}
</div>

</div>
  );
}

export default SearchUsers;