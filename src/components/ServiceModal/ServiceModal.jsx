import "./ServiceModal.css";

function ServiceModal({ selected, close }) {

  if (!selected) return null;

  return (
    <div className="modal-bg" onClick={close}>
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={selected.image}
          alt={selected.title}
        />

        <h2>{selected.title}</h2>

        <p>{selected.description}</p>

        <button onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
}

export default ServiceModal;