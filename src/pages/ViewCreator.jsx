import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../client";

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
        alert("Creator not found");
      } else {
        setCreator(data);
      }
    }
    fetchCreator();
  }, [id]);

  if (!creator) return <p>Loading...</p>;

  return (
    <div>
      <Link to="/">← Back</Link>
      <h2>{creator.name}</h2>
      <p>{creator.description}</p>
      <p>
        <a href={creator.url} target="_blank" rel="noreferrer">
          {creator.url}
        </a>
      </p>

      {creator.imageURL ? (
        <img
          src={creator.imageURL}
          alt={creator.name}
          style={{ width: 280, maxWidth: "100%", borderRadius: 10 }}
        />
      ) : null}

      <div style={{ marginTop: 14 }}>
        <Link to={`/creators/${creator.id}/edit`}>
          <button>Edit</button>
        </Link>
      </div>
    </div>
  );
}
