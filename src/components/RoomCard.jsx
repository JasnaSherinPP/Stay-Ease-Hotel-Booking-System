function RoomCard({ image, name, description, price, onBook }) {
  return (
    <div className="room-card">
      <img src={image} alt={name} />

      <div className="room-info">
        <h3>{name}</h3>

        <p>{description}</p>

        <h4>AED {price} / night</h4>

        <button onClick={() => onBook(name)}>
          Book Now
          </button>
      </div>
    </div>
  );
}

export default RoomCard;