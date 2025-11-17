import React from "react";

export default function DestCard({ dest }) {
  return (
    <article className="dest-card">
      <h3>{dest.name}</h3>
      <p className="meta"><strong>Region:</strong> {dest.region}</p>
      <p className="meta"><strong>Main attraction:</strong> {dest.attraction}</p>
      <p className="why">{dest.why}</p>
    </article>
  );
}
