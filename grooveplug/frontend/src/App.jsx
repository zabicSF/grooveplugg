import { useState, useEffect } from "react";
import api from "./api"; // your axios instance
import CreateEvent from "./pages/CreateEvent";

function App() {
  const [page, setPage] = useState("login");
  const [form, setForm] = useState({});
  const [events, setEvents] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  useEffect(() => {
    if (token && user) setPage("browse");
  }, [token, user]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    try {
      const res = await api.post("/auth/register", {
        email: form.email,
        password: form.password,
        full_name: form.name,
      });
      alert("Registered! Please log in.");
      setPage("login");
    } catch (err) {
      console.error(err);
      alert("Registration failed!");
    }
  };

  const login = async () => {
    try {
      const res = await api.post("/auth/login", {
        email: form.email,
        password: form.password,
      });
      const fakeUser = { name: form.email.split("@")[0], email: form.email };
      setUser(fakeUser);
      setToken(res.data.access_token);
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(fakeUser));
      setPage("browse");
    } catch (err) {
      console.error(err);
      alert("Login failed!");
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setPage("login");
  };

  const browse = async () => {
    try {
      const res = await api.get("/events/browse");
      setEvents(res.data);
      setPage("list");
    } catch {
      alert("Could not load events");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      <header className="w-full flex justify-between items-center max-w-4xl mb-10">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
          GroovePLUG 🌌
        </h1>
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-fuchsia-400">
              Welcome, {user.name || "Groovist"}!
            </span>
            <button
              onClick={logout}
              className="px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 rounded-full"
            >
              Logout
            </button>
          </div>
        )}
      </header>

      {page === "register" && (
        <div className="bg-[#121212]/80 border border-gray-800 backdrop-blur p-6 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-3">
          <h2 className="text-2xl font-semibold mb-2">Create your account</h2>
          <input
            placeholder="Full Name"
            name="name"
            onChange={handleChange}
            className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
          />
          <input
            placeholder="Email"
            name="email"
            onChange={handleChange}
            className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
          />
          <input
            placeholder="Password"
            name="password"
            type="password"
            onChange={handleChange}
            className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
          />
          <button
            onClick={register}
            className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white py-2 rounded-full font-semibold hover:scale-105 transition"
          >
            Register
          </button>
          <p className="text-gray-400 text-sm text-center mt-2">
            Already have an account?{" "}
            <span
              className="text-fuchsia-400 cursor-pointer"
              onClick={() => setPage("login")}
            >
              Log in
            </span>
          </p>
        </div>
      )}

      {page === "login" && (
        <div className="bg-[#121212]/80 border border-gray-800 backdrop-blur p-6 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-3">
          <h2 className="text-2xl font-semibold mb-2">Log in</h2>
          <input
            placeholder="Email"
            name="email"
            onChange={handleChange}
            className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
          />
          <input
            placeholder="Password"
            name="password"
            type="password"
            onChange={handleChange}
            className="p-3 bg-[#1a1a1a] border border-gray-700 rounded-lg"
          />
          <button
            onClick={login}
            className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white py-2 rounded-full font-semibold hover:scale-105 transition"
          >
            Login
          </button>
          <p className="text-gray-400 text-sm text-center mt-2">
            No account?{" "}
            <span
              className="text-fuchsia-400 cursor-pointer"
              onClick={() => setPage("register")}
            >
              Register
            </span>
          </p>
        </div>
      )}

      {page === "browse" && (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to <span className="text-fuchsia-500">Groove</span>?
          </h2>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setPage("createEvent")}
              className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
            >
              + Create Event
            </button>
            <button
              onClick={browse}
              className="bg-gray-800 text-white px-6 py-3 rounded-full hover:bg-gray-700"
            >
              Browse Events
            </button>
          </div>
        </div>
      )}

      {page === "createEvent" && <CreateEvent />}

      {page === "list" && (
        <div className="events-grid w-full max-w-4xl mt-8">
          {events.length === 0 ? (
            <p className="text-gray-500">No events yet. Be the first!</p>
          ) : (
            events.map((e) => (
              <div
                key={e.id}
                className="event-card rounded-xl bg-[#181818] overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={`https://source.unsplash.com/random/400x200?party,${e.title}`}
                  className="event-img"
                />
                <div className="event-info p-4">
                  <h3 className="event-title text-lg font-bold text-fuchsia-400">
                    {e.title}
                  </h3>
                  <p className="event-location text-gray-400">{e.location}</p>
                  <p className="event-date text-gray-500">{e.date}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
