import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null);
  const [latestMessages, setLatestMessages] = useState("");
  const [messages, setMessages] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socket.onopen = () => {
      console.log("Connected");
      setSocket(socket);
    };

    socket.onmessage = (message) => {
      console.log("Received Message: ", message.data);
      setLatestMessages(message.data);
    };

    return () => {
      socket.close();
    };
  }, []);

  if (!socket) {
    return <div>Connecting to socket server...</div>;
  }

  const handleSendMessage = () => {
    socket.send(messages);
  };

  return (
    <>
      <input
        onChange={(e) => {
          setMessages(e.target.value);
        }}
        id="message"
      />
      <button onClick={handleSendMessage}>Send</button>
      <h1>{latestMessages}</h1>
    </>
  );
}

export default App;
