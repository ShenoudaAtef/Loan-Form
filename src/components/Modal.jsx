import "../Styles/form.css";

export default function Modal({ msg, closeModal }) {
    const color = msg.includes("successfully") ? "green" : "red"; 
    return (
        <div id="modal" onClick={closeModal}>
            <div id="modal-content">
                <h1 style={{ color: color }}>{msg}</h1>
            </div>
        </div>
    );
}
