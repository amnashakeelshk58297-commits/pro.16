export default function Contact() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Contact Us</h1>

      <input placeholder="Name" /><br /><br />
      <input placeholder="Email" /><br /><br />
      <textarea placeholder="Message"></textarea><br /><br />

      <button>Send</button>
    </div>
  );
}