import { useState, useEffect } from "react";
import { 
  Search, ShieldCheck, Calendar, User, MapPin, 
  History, Fingerprint, Globe, Cpu, Hash, Activity 
} from "lucide-react";

function Voter() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedVoter, setSelectedVoter] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`https://voter-server.vercel.app/voters/search?query=${encodeURIComponent(query)}`);
        const data = await res.json();
        setSuggestions(data);
      } catch (err) { console.error(err); } 
      finally { setIsLoading(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = async (id) => {
    setIsLoading(true);
    try {
      const res = await fetch(`https://voter-server.vercel.app/voters/${id}`);
      const data = await res.json();
      setSelectedVoter(data);
      setSuggestions([]);
      setQuery("");
      setRecentSearches(prev => [data, ...prev.filter(v => v.id !== data.id)].slice(0, 4));
    } catch (err) { console.error(err); }
    finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#020807] text-slate-300 font-sans selection:bg-yellow-500/40 overflow-x-hidden">
      
      {/* Advanced Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-yellow-900/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
        
        {/* Header - Industrial Luxury */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-16 border-b border-emerald-900/20 pb-8">
          <div className="flex items-center gap-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-500 blur-md opacity-20 group-hover:opacity-40 transition" />
              <div className="relative p-3 bg-gradient-to-b from-yellow-400 to-yellow-700 rounded-xl">
                <ShieldCheck className="text-black w-7 h-7" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">
                Secure<span className="text-yellow-500">Core</span>
              </h1>
              <p className="text-[10px] text-emerald-600 font-bold tracking-[0.3em] uppercase">Voter Management v4.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8 mt-6 md:mt-0">
            <StatMini icon={<Activity size={14}/>} label="System" value="Online" color="text-emerald-500" />
            <StatMini icon={<Cpu size={14}/>} label="Latency" value="12ms" color="text-yellow-500" />
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left: Command Center (5 Units) */}
          <div className="lg:col-span-5 space-y-10">
            <section>
              <h2 className="text-5xl font-black text-white mb-6 leading-[1.1] tracking-tight">
                Identify <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-700">Personnel.</span>
              </h2>

              <div className="relative group max-w-md">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-900/50 to-yellow-900/50 rounded-2xl blur opacity-20 group-hover:opacity-40 transition" />
                <div className="relative">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search encrypted records..."
                    className="w-full bg-[#051311] border border-emerald-900/40 py-5 pl-14 pr-6 rounded-2xl text-white placeholder:text-emerald-900/60 focus:border-yellow-500/50 outline-none transition-all shadow-inner"
                  />
                  <Search className="absolute left-5 top-5 text-emerald-800 group-focus-within:text-yellow-500 transition-colors" />
                </div>
                
                {/* Search Results Dropdown */}
                {suggestions.length > 0 && (
                  <div className="absolute w-full mt-3 bg-[#051311] border border-emerald-900/50 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden z-50 backdrop-blur-2xl">
                    {suggestions.map((v) => (
                      <button 
                        key={v.id}
                        onClick={() => handleSelect(v.id)}
                        className="w-full p-5 border-b border-emerald-900/10 hover:bg-yellow-500/5 flex justify-between items-center group/item transition"
                      >
                        <div className="text-left">
                          <p className="text-white font-bold group-hover/item:text-yellow-500 transition">{v.name}</p>
                          <p className="text-[10px] text-emerald-700 font-mono tracking-widest uppercase">Token: {v.voter_no}</p>
                        </div>
                        <div className="p-2 rounded-lg bg-emerald-950/50 text-emerald-500 opacity-0 group-hover/item:opacity-100 transition">
                           <Fingerprint size={16} />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Recent History Terminal */}
            {!query && recentSearches.length > 0 && (
              <section className="bg-black/20 p-6 rounded-3xl border border-emerald-900/10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <History className="w-4 h-4 text-yellow-600" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Access History</h3>
                  </div>
                  <div className="h-[1px] flex-grow mx-4 bg-emerald-900/20" />
                </div>
                <div className="space-y-3">
                  {recentSearches.map((v) => (
                    <div 
                      key={v.id} 
                      onClick={() => handleSelect(v.id)}
                      className="group flex items-center justify-between p-3 rounded-xl hover:bg-emerald-900/10 cursor-pointer border border-transparent hover:border-emerald-900/20 transition"
                    >
                      <span className="text-sm font-bold text-slate-400 group-hover:text-yellow-500">{v.name}</span>
                      <span className="text-[9px] font-mono text-emerald-900 uppercase">Authenticated</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right: The Profile Dossier (7 Units) */}
          <div className="lg:col-span-7">
            {selectedVoter ? (
              <div className="relative group animate-in zoom-in-95 duration-500">
                {/* Corner Accents */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-yellow-500/50 rounded-tl-xl" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-yellow-500/50 rounded-br-xl" />

                <div className="bg-[#051311] border border-emerald-900/30 rounded-[2rem] shadow-2xl overflow-hidden">
                  
                  {/* Top Header Card */}
                  <div className="relative p-10 bg-gradient-to-br from-[#081d1a] to-transparent border-b border-emerald-900/20">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                      <div className="relative">
                        <div className="w-32 h-32 bg-black rounded-full flex items-center justify-center border-2 border-emerald-900 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                          <User className="w-16 h-16 text-emerald-800" />
                          <div className="absolute inset-0 border-2 border-yellow-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
                        </div>
                      </div>

                      <div className="text-center md:text-left flex-grow">
                        <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                           <h2 className="text-4xl font-black text-white">{selectedVoter.name}</h2>
                           <div className="bg-emerald-500/20 p-1 rounded">
                             <ShieldCheck className="w-4 h-4 text-emerald-500" />
                           </div>
                        </div>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                          <Badge label="Status" value="Verified" color="emerald" />
                          <Badge label="ID Type" value="Citizen" color="yellow" />
                        </div>
                      </div>

                      {/* Prominent Voter ID Block */}
                      <div className="bg-black/40 p-5 rounded-2xl border border-emerald-900/30 text-center min-w-[140px]">
                        <p className="text-[10px] font-black text-emerald-700 uppercase mb-1">System ID</p>
                        <p className="text-2xl font-mono font-black text-yellow-500 tracking-tighter">#{selectedVoter.id}</p>
                      </div>
                    </div>
                  </div>

                  {/* Data Content */}
                  <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-12">
                    <DetailBlock label="Voter Token" value={selectedVoter.voter_no} icon={<Hash size={14}/>} />
                    <DetailBlock label="Lineage: Father" value={selectedVoter.father} />
                    <DetailBlock label="Lineage: Mother" value={selectedVoter.mother} />
                    <DetailBlock label="Occupation" value={selectedVoter.occupation} icon={<Globe size={14}/>} />
                    <DetailBlock label="Registration Date" value={new Date(selectedVoter.dob).toDateString()} icon={<Calendar size={14}/>} />
                    
                    <div className="md:col-span-2 space-y-3">
                       <div className="flex items-center gap-2 text-[10px] font-black text-emerald-800 uppercase tracking-widest">
                         <MapPin size={12} className="text-yellow-500" />
                         Registered Residence
                       </div>
                       <div className="bg-black/30 p-6 rounded-2xl border border-emerald-900/10 text-slate-300 font-medium leading-relaxed italic">
                         {selectedVoter.address}
                       </div>
                    </div>
                  </div>

                  {/* Footer Decoration */}
                  <div className="h-1 bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent" />
                </div>
              </div>
            ) : (
              <div className="h-[600px] rounded-[2.5rem] bg-emerald-950/5 border border-emerald-900/10 flex flex-col items-center justify-center text-center p-10">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-5" />
                  <Fingerprint className="w-24 h-24 text-emerald-900/20" />
                </div>
                <h3 className="text-2xl font-black text-emerald-900 uppercase tracking-widest">Awaiting Biometrics</h3>
                <p className="text-slate-600 max-w-xs mt-4 font-medium italic">Execute a search query to pull encrypted citizen data from the secure core.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Custom Sub-components for better organization
function StatMini({ icon, label, value, color }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-slate-600">{icon}</span>
      <span className="text-[10px] font-bold text-slate-500 uppercase">{label}:</span>
      <span className={`text-[10px] font-black uppercase ${color}`}>{value}</span>
    </div>
  );
}

function Badge({ label, value, color }) {
  const colors = {
    emerald: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30",
    yellow: "bg-yellow-500/10 text-yellow-500 border-yellow-500/30"
  };
  return (
    <div className={`px-3 py-1 rounded-md border ${colors[color]} flex items-center gap-2`}>
      <span className="text-[9px] font-black uppercase opacity-60">{label}</span>
      <span className="text-[10px] font-bold uppercase tracking-wider">{value}</span>
    </div>
  );
}

function DetailBlock({ label, value, icon }) {
  return (
    <div className="group border-l border-emerald-900/30 pl-6 hover:border-yellow-500/50 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        {icon && <span className="text-yellow-600">{icon}</span>}
        <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">{label}</p>
      </div>
      <p className="text-lg font-bold text-slate-200 group-hover:text-white transition-colors">{value}</p>
    </div>
  );
}

export default Voter;