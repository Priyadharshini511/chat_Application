import { useEffect, useState } from "react";
import axios from "axios";
import socket from "./socket";
import "./App.css";


const users = ["Priya", "Keerthi", "Sweatha"];

function App() {
  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Load old messages + join room
  useEffect(() => {
    if (sender && receiver) {
      setMessages([]);

      socket.emit("joinRoom", { sender, receiver });

      axios
        .get(`http://localhost:5000/api/messages/${sender}/${receiver}`)
        .then((res) => setMessages(res.data));

      socket.on("receiveMessage", (data) => {
        setMessages((prev) => [...prev, data]);
      });
    }

    return () => socket.off("receiveMessage");
  }, [sender, receiver]);

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("sendMessage", {
      sender,
      receiver,
      message
    });

    setMessage("");
  };

  // return (
  //   <div style={{ padding: "20px", maxWidth: "600px" }}>
  //     <h2>Live Chat Application</h2>

  //     {/* Dropdowns */}
  //     <div style={{ marginBottom: "15px" }}>
  //       <select value={sender} onChange={(e) => setSender(e.target.value)}>
  //         <option value="">Select Sender</option>
  //         {users.map((u) => (
  //           <option key={u} value={u}>{u}</option>
  //         ))}
  //       </select>

  //       <select
  //         value={receiver}
  //         onChange={(e) => setReceiver(e.target.value)}
  //         style={{ marginLeft: "10px" }}
  //       >
  //         <option value="">Select Receiver</option>
  //         {users.filter((u) => u !== sender).map((u) => (
  //           <option key={u} value={u}>{u}</option>
  //         ))}
  //       </select>
  //     </div>

  //     {/* Chat UI */}
  //     {sender && receiver && (
  //       <>
  //         <h3>{sender} chatting with {receiver}</h3>

  //         <div
  //           style={{
  //             border: "1px solid #ccc",
  //             height: "300px",
  //             padding: "10px",
  //             overflowY: "auto",
  //             marginBottom: "10px"
  //           }}
  //         >
  //           {messages.map((m, i) => (
  //             <div
  //               key={i}
  //               style={{
  //                 textAlign: m.sender === sender ? "right" : "left",
  //                 margin: "6px 0"
  //               }}
  //             >
  //               <b>{m.sender}:</b> {m.message}
  //             </div>
  //           ))}
  //         </div>

  //         <input
  //           value={message}
  //           onChange={(e) => setMessage(e.target.value)}
  //           placeholder="Type message"
  //           style={{ width: "75%" }}
  //         />
  //         <button onClick={sendMessage} style={{ marginLeft: "10px" }}>
  //           Send
  //         </button>
  //       </>
  //     )}
  //   </div>
  // );
return (
  <div className="chat-container">
    <div className="chat-header">Live Chat Application</div>

    <div className="user-select">
      <select value={sender} onChange={(e) => setSender(e.target.value)}>
        <option value="">Select Sender</option>
        {users.map((u) => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>

      <select value={receiver} onChange={(e) => setReceiver(e.target.value)}>
        <option value="">Select Receiver</option>
        {users.filter((u) => u !== sender).map((u) => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>
    </div>

    {sender && receiver && (
      <>
        <div className="chat-title">
          {sender} chatting with {receiver}
        </div>

        <div className="chat-box">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`message ${
                m.sender === sender ? "sent" : "received"
              }`}
            >
              <b>{m.sender}</b><br />
              {m.message}
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type message"
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </>
    )}
  </div>
);

}

export default App;
