import "../styles/card.css";

export default function Card({ title, description, link, textoLink }) {
  return (
    <div className="card">
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      <a href={link} target="_blank" rel="noopener noreferrer">
        {textoLink}
      </a>
    </div>
  );
}
