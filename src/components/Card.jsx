function Card({ value, onClick }) {
  return (
    <div
      className="card"
      onClick={onClick}
    >
      {value.flipped ? value.emoji : "?"}
    </div>
  );
}

export default Card;