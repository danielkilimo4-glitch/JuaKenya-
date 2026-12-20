import { useState } from "react";
import {
  MapPin, Search, Compass, CalendarDays, Wallet,
  Menu, X, Plane, Mountain, Waves, TreePine,
  Landmark, ArrowRight, MessageCircle, Bookmark,
  Trash2, Heart, Send
} from "lucide-react";

type Destination = {
  name: string;
  county: string;
  category: string;
  description: string;
  image: string;
  budget: string;
};

const destinations: Destination[] = [
  {
    name: "Maasai Mara",
    county: "Narok",
    category: "Wildlife",
    description: "Experience Kenya's incredible wildlife and beautiful savannah landscapes.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1000",
    budget: "From KSh 8,000"
  },
  {
    name: "Diani Beach",
    county: "Kwale",
    category: "Beach",
    description: "Enjoy white sandy beaches and the beautiful Indian Ocean coastline.",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000",
    budget: "From KSh 5,000"
  },
  {
    name: "Mount Kenya",
    county: "Kirinyaga",
    category: "Adventure",
    description: "Discover mountain scenery, forests and unforgettable outdoor experiences.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
    budget: "From KSh 6,000"
  },
  {
    name: "Lake Nakuru",
    county: "Nakuru",
    category: "Nature",
    description: "Explore a beautiful Rift Valley destination known for birdlife and wildlife.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000",
    budget: "From KSh 4,000"
  },
  {
    name: "Lamu Old Town",
    county: "Lamu",
    category: "Culture",
    description: "Discover Swahili architecture, heritage and island life.",
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1000",
    budget: "From KSh 5,000"
  },
  {
    name: "Nairobi",
    county: "Nairobi",
    category: "City",
    description: "Explore Kenya's capital, its food, culture and city attractions.",
    image: "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=1000",
    budget: "From KSh 3,000"
  },
  {
    name: "Hell's Gate",
    county: "Nakuru",
    category: "Adventure",
    description: "Enjoy dramatic landscapes and outdoor activities in the Rift Valley.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
    budget: "From KSh 3,000"
  },
  {
    name: "Kakamega Forest",
    county: "Kakamega",
    category: "Nature",
    description: "Explore a unique tropical rainforest with rich birdlife and nature trails.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000",
    budget: "From KSh 2,500"
  }
];

const counties = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet",
  "Embu", "Garissa", "Homa Bay", "Isiolo", "Kajiado",
  "Kakamega", "Kericho", "Kiambu", "Kilifi", "Kirinyaga",
  "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu",
  "Machakos", "Makueni", "Mandera", "Marsabit", "Meru",
  "Migori", "Mombasa", "Murang'a", "Nairobi", "Nakuru",
  "Nandi", "Narok", "Nyamira", "Nyandarua", "Nyeri",
  "Samburu", "Siaya", "Taita-Taveta", "Tana River",
  "Tharaka-Nithi", "Trans Nzoia", "Turkana", "Uasin Gishu",
  "Vihiga", "Wajir", "West Pokot"
];

const categories = ["All", "Wildlife", "Beach", "Adventure", "Nature", "Culture", "City"];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedCounty, setSelectedCounty] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "Daniel",
      text: "Karibu Kenya! I'm Daniel, your Jua Kenya travel assistant. Where would you like to explore?"
    }
  ]);
  const [trip, setTrip] = useState({
    destination: "Maasai Mara",
    days: "3",
    budget: "10000"
  });
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("jua-saved") || "[]");
    } catch {
      return [];
    }
  });
  const [tripSaved, setTripSaved] = useState(false);

  const filtered = destinations.filter((place) => {
    const matchesSearch =
      `${place.name} ${place.county} ${place.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || place.category === category;

    const matchesCounty =
      selectedCounty === "All" || place.county === selectedCounty;

    return matchesSearch && matchesCategory && matchesCounty;
  });

  function toggleSaved(name: string) {
    const updated = saved.includes(name)
      ? saved.filter((item) => item !== name)
      : [...saved, name];

    setSaved(updated);
    localStorage.setItem("jua-saved", JSON.stringify(updated));
  }

  function sendMessage() {
    if (!message.trim()) return;

    const question = message.trim();

    setMessages((previous) => [
      ...previous,
      { from: "You", text: question },
      { from: "Daniel", text: getReply(question) }
    ]);

    setMessage("");
  }

  function getReply(question: string) {
    const q = question.toLowerCase();

    if (q.includes("budget") || q.includes("cost") || q.includes("cheap")) {
      return "You can plan a trip at different price levels. Consider transport, accommodation, meals and entry fees. Which county are you interested in?";
    }

    if (q.includes("beach")) {
      return "Diani, Watamu and Lamu are lovely coastal destinations. Remember to check local conditions and accommodation before travelling.";
    }

    if (q.includes("wildlife") || q.includes("safari")) {
      return "Maasai Mara, Amboseli and Lake Nakuru are popular wildlife destinations. Check park fees and book with a reputable operator.";
    }

    if (q.includes("eldoret") || q.includes("uasin gishu")) {
      return "You can explore Eldoret town, local food spots and the surrounding highland countryside. Naiberi is one place you could research.";
    }

    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hello! Welcome to Jua Kenya. Tell me what kind of trip you are planning.";
    }

    return "That sounds interesting! Tell me your preferred destination, travel dates and approximate budget, and I'll help you think through a travel plan.";
  }

  function saveTrip() {
    const plans = JSON.parse(localStorage.getItem("jua-trips") || "[]");
    plans.push({ ...trip, createdAt: new Date().toISOString() });
    localStorage.setItem("jua-trips", JSON.stringify(plans));
    setTripSaved(true);
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="bg-green-800 text-white p-2 rounded-xl">
              <Compass size={23} />
            </div>
            <div>
              <h1 className="text-xl font-black text-green-900">JUA KENYA</h1>
              <p className="text-[10px] tracking-widest text-slate-500">DISCOVER MORE</p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            <a href="#destinations">Destinations</a>
            <a href="#counties">Counties</a>
            <a href="#planner">Plan a trip</a>
            <a href="#guides">Travel guides</a>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden flex flex-col gap-4 p-5 border-t bg-white">
            <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
            <a href="#counties" onClick={() => setMenuOpen(false)}>Counties</a>
            <a href="#planner" onClick={() => setMenuOpen(false)}>Plan a trip</a>
            <a href="#guides" onClick={() => setMenuOpen(false)}>Travel guides</a>
          </nav>
        )}
      </header>

      <section className="relative min-h-[540px] flex items-center bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1800)"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto w-full px-6 py-24 text-white">
          <p className="uppercase tracking-[0.3em] text-sm text-yellow-300 font-bold mb-5">
            Welcome to Kenya
          </p>
          <h2 className="text-5xl md:text-7xl font-black max-w-3xl leading-tight">
            Your next adventure starts here.
          </h2>
          <p className="mt-6 text-lg text-slate-200 max-w-xl">
            Discover destinations, explore all 47 counties and plan a memorable Kenyan adventure.
          </p>
          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#destinations" className="bg-yellow-400 text-black px-7 py-4 rounded-xl font-bold">
              Explore Kenya <ArrowRight className="inline ml-2" size={18} />
            </a>
            <a href="#planner" className="border border-white px-7 py-4 rounded-xl font-bold">
              Plan your trip
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-16" id="destinations">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-8">
          <div>
            <p className="text-green-800 font-bold uppercase tracking-widest text-xs">Explore</p>
            <h2 className="text-3xl md:text-4xl font-black mt-2">Popular destinations</h2>
            <p className="text-slate-500 mt-2">Find a place that matches your next adventure.</p>
          </div>
          <div className="flex items-center bg-white border rounded-xl px-4 py-3 w-full md:w-80">
            <Search size={18} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations..."
              className="outline-none ml-3 w-full"
            />
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-7">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                category === item ? "bg-green-800 text-white" : "bg-white border text-slate-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((place) => (
            <article key={place.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border">
              <div className="h-52 relative">
                <img src={place.image} alt={place.name} className="w-full h-full object-cover" loading="lazy" />
                <button
                  onClick={() => toggleSaved(place.name)}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full"
                  aria-label="Save destination"
                >
                  <Heart size={19} fill={saved.includes(place.name) ? "red" : "none"} />
                </button>
              </div>
              <div className="p-5">
                <p className="text-xs text-green-800 font-bold uppercase">{place.category}</p>
                <h3 className="text-xl font-bold mt-2">{place.name}</h3>
                <p className="text-sm text-slate-500 mt-1">
                  <MapPin size={14} className="inline" /> {place.county} County
                </p>
                <p className="text-sm text-slate-600 mt-4">{place.description}</p>
                <div className="flex justify-between items-center mt-5">
                  <span className="text-sm font-bold">{place.budget}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + " Kenya")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-800 font-bold text-sm"
                  >
                    Explore <ArrowRight size={15} className="inline" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center py-12 text-slate-500">No destinations found. Try another search.</p>
        )}
      </section>

      <section id="counties" className="bg-green-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-5">
          <p className="text-yellow-300 uppercase tracking-widest text-xs font-bold">47 counties</p>
          <h2 className="text-3xl md:text-4xl font-black mt-2">Explore every corner of Kenya</h2>
          <p className="text-green-100 mt-3 max-w-2xl">
            Choose a county to discover places, culture, food and local experiences.
          </p>
          <select
            value={selectedCounty}
            onChange={(e) => {
              setSelectedCounty(e.target.value);
              setCategory("All");
              setSearch("");
            }}
            className="mt-7 w-full md:w-96 p-4 rounded-xl text-slate-900"
          >
            <option value="All">All counties</option>
            {counties.map((county) => <option key={county} value={county}>{county}</option>)}
          </select>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {counties.map((county) => (
              <button
                key={county}
                onClick={() => {
                  setSelectedCounty(county);
                  document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`border border-green-700 rounded-xl p-3 text-sm text-left hover:bg-green-800 ${
                  selectedCounty === county ? "bg-green-800" : ""
                }`}
              >
                <MapPin size={15} className="inline mr-1 text-yellow-300" />
                {county}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="planner" className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-green-800 font-bold uppercase tracking-widest text-xs">Your journey</p>
            <h2 className="text-4xl font-black mt-3">Plan your Kenyan adventure</h2>
            <p className="text-slate-600 mt-4">
              Start putting together your travel ideas. Your plan is saved in this browser.
            </p>
            <div className="space-y-5 mt-8">
              <div className="flex gap-4">
                <CalendarDays className="text-green-800" />
                <div><h3 className="font-bold">Choose your dates</h3><p className="text-sm text-slate-500">Decide how long you want to travel.</p></div>
              </div>
              <div className="flex gap-4">
                <Wallet className="text-green-800" />
                <div><h3 className="font-bold">Set a budget</h3><p className="text-sm text-slate-500">Think about transport, food and accommodation.</p></div>
              </div>
              <div className="flex gap-4">
                <Compass className="text-green-800" />
                <div><h3 className="font-bold">Explore places</h3><p className="text-sm text-slate-500">Research your destination before travelling.</p></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg border p-7">
            <h3 className="text-2xl font-black">Create your trip plan</h3>
            <label className="block text-sm font-semibold mt-6 mb-2">Destination</label>
            <select
              value={trip.destination}
              onChange={(e) => setTrip({ ...trip, destination: e.target.value })}
              className="w-full border rounded-xl p-3"
            >
              {destinations.map((place) => <option key={place.name}>{place.name}</option>)}
            </select>
            <label className="block text-sm font-semibold mt-5 mb-2">Number of days</label>
            <input
              type="number" min="1" max="60" value={trip.days}
              onChange={(e) => setTrip({ ...trip, days: e.target.value })}
              className="w-full border rounded-xl p-3"
            />
            <label className="block text-sm font-semibold mt-5 mb-2">Estimated budget (KSh)</label>
            <input
              type="number" min="0" value={trip.budget}
              onChange={(e) => setTrip({ ...trip, budget: e.target.value })}
              className="w-full border rounded-xl p-3"
            />
            <button onClick={saveTrip} className="w-full mt-7 bg-green-800 text-white rounded-xl p-4 font-bold">
              <Bookmark size={17} className="inline mr-2" /> Save my trip
            </button>
            {tripSaved && <p className="text-green-700 text-sm mt-4">Your trip plan has been saved on this device.</p>}
            <p className="text-xs text-slate-400 mt-4">Budget figures are estimates, not confirmed travel prices.</p>
          </div>
        </div>
      </section>

      <section id="guides" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-5">
          <p className="text-green-800 font-bold uppercase tracking-widest text-xs">Travel smarter</p>
          <h2 className="text-3xl font-black mt-2">Useful travel guides</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {[
              [Wallet, "Money & payments", "Understand Kenyan shillings, M-Pesa, cards and cash."],
              [Plane, "Getting around", "Learn about flights, trains, buses, matatus and taxis."],
              [Mountain, "Outdoor adventures", "Plan nature trips with suitable guides and safety checks."],
              [Waves, "Coastal Kenya", "Discover beaches, marine parks and coastal culture."],
              [TreePine, "Nature & wildlife", "Learn about parks, forests and conservation."],
              [Landmark, "Culture & heritage", "Explore Kenyan history, traditions and local etiquette."]
            ].map(([Icon, title, description]: any) => (
              <div key={title} className="border rounded-2xl p-6">
                <Icon size={27} className="text-green-800" />
                <h3 className="font-bold text-lg mt-4">{title}</h3>
                <p className="text-slate-500 text-sm mt-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-14">
        <h2 className="text-2xl font-black">Your saved destinations</h2>
        {saved.length === 0 ? (
          <p className="text-slate-500 mt-3">Save destinations using the heart icon and they will appear here.</p>
        ) : (
          <div className="flex flex-wrap gap-3 mt-5">
            {saved.map((name) => (
              <div key={name} className="bg-white border rounded-xl px-4 py-3 flex items-center gap-3">
                <span>{name}</span>
                <button onClick={() => toggleSaved(name)} aria-label="Remove saved destination">
                  <Trash2 size={16} className="text-red-500" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-black">JUA KENYA</h2>
            <p className="text-slate-400 mt-3 max-w-md">
              Helping travellers discover Kenya, explore its counties and plan meaningful journeys.
            </p>
          </div>
          <div className="md:text-right">
            <p className="font-bold">Created by Daniel</p>
            <p className="text-slate-400 text-sm mt-2">Discover Kenya. Experience more.</p>
            <p className="text-slate-500 text-xs mt-5">Check travel information with official providers before booking.</p>
          </div>
        </div>
      </footer>

      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 z-50 bg-green-800 text-white p-4 rounded-full shadow-xl"
        aria-label="Open travel assistant"
      >
        {chatOpen ? <X /> : <MessageCircle />}
      </button>

      {chatOpen && (
        <div className="fixed bottom-24 right-5 z-50 w-[min(360px,calc(100vw-40px))] bg-white rounded-2xl shadow-2xl border overflow-hidden">
          <div className="bg-green-900 text-white p-4">
            <h3 className="font-bold">Daniel | Jua Kenya Assistant</h3>
            <p className="text-xs text-green-100">Your travel planning companion</p>
          </div>
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((item, index) => (
              <div key={index} className={`p-3 rounded-xl text-sm max-w-[90%] ${
                item.from === "You" ? "bg-green-100 ml-auto" : "bg-slate-100"
              }`}>
                <p className="font-bold text-xs mb-1">{item.from}</p>
                {item.text}
              </div>
            ))}
          </div>
          <div className="p-3 border-t flex gap-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about travelling in Kenya..."
              className="flex-1 min-w-0 outline-none text-sm"
            />
            <button onClick={sendMessage} className="bg-green-800 text-white p-3 rounded-xl" aria-label="Send message">
              <Send size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
