import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../client";
import CreatorCard from "../components/CreatorCard";

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCreators() {
    setLoading(true);
    const { data, error } = await supabase
      .from("creators")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error(error);
      alert("Error loading creators");
    } else {
      setCreators(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchCreators();
  }, []);

  // ✅ NEW: delete from Supabase + remove from UI
  async function handleDelete(id) {
    const ok = confirm("Delete this creator?");
    if (!ok) return;

    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error) {
      console.error(error);
      alert("Error deleting creator");
      return;
    }

    // remove from UI instantly
    setCreators((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div>
      <h1>Creatorverse</h1>

      <Link to="/creators/new">
        <button>Add Creator</button>
      </Link>

      {loading ? (
        <p>Loading...</p>
      ) : creators.length === 0 ? (
        <p>No creators yet. Add your first one!</p>
      ) : (
        <div style={{ marginTop: 16 }}>
          {creators.map((c) => (
            <CreatorCard key={c.id} creator={c} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
