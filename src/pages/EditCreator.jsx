import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../client";

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: "",
  });

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
        alert("Creator not found");
        return;
      }

      setForm({
        name: data.name ?? "",
        url: data.url ?? "",
        description: data.description ?? "",
        imageURL: data.imageURL ?? "",
      });
    }
    load();
  }, [id]);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    const payload = {
      name: form.name.trim(),
      url: form.url.trim(),
      description: form.description.trim(),
      imageURL: form.imageURL.trim() || null,
    };

    const { error } = await supabase.from("creators").update(payload).eq("id", id);

    if (error) {
      console.error(error);
      alert("Error updating creator");
      return;
    }

    navigate(`/creators/${id}`);
  }

  async function onDelete() {
    const ok = confirm("Delete this creator?");
    if (!ok) return;

    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error) {
      console.error(error);
      alert("Error deleting creator");
      return;
    }

    navigate("/");
  }

  return (
    <div>
      <Link to={`/creators/${id}`}>← Back</Link>
      <h2>Edit Creator</h2>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10, maxWidth: 520 }}>
        <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
        <input name="url" placeholder="URL" value={form.url} onChange={onChange} required />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={onChange}
          required
          rows={4}
        />
        <input name="imageURL" placeholder="Image URL (optional)" value={form.imageURL} onChange={onChange} />

        <button type="submit">Save Changes</button>
        <button type="button" onClick={onDelete} style={{ marginTop: 6 }}>
          Delete
        </button>
      </form>
    </div>
  );
}
