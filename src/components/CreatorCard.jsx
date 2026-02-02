import { Link } from "react-router-dom";

export default function CreatorCard({ creator, onDelete }) {
  return (
    <div className="creator-card">
      <h3>
        <Link to={`/creators/${creator.id}`}>{creator.name}</Link>
      </h3>

      <p className="creator-description">{creator.description}</p>

      <p>
        <a href={creator.url} target="_blank" rel="noreferrer">
          Visit channel
        </a>
      </p>

      {creator.imageURL && (
        <img src={creator.imageURL} alt={creator.name} className="creator-image" />
      )}

      <div className="creator-actions">
        <Link to={`/creators/${creator.id}`}>
          <button type="button">Details</button>
        </Link>

        <Link to={`/creators/${creator.id}/edit`}>
          <button type="button">Edit</button>
        </Link>

        {/* ✅ NEW Delete button */}
        <button
          type="button"
          onClick={() => onDelete(creator.id)}
          className="danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
