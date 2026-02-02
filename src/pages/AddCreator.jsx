import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../client";

export default function AddCreator() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: "",
  });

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

    const { error } = await supabase.from("creators").insert([payload]);

    if (error) {
      console.error(error);
      alert("Error adding creator");
      return;
    }

    navigate("/");
  }

  return (
    <div>
      <Link to="/">← Back</Link>
      <h2>Add Creator</h2>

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

        <button type="submit">Create</button>
      </form>
    </div>
  );
}
