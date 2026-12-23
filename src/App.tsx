import {useState} from "react";

interface Message{
    id: number;
    text :string;
    sender:string;
    time:string;
}

function App() {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<string[]>([]);

    const sendMessage = () => {
        if (message.trim() === "") return;

        const newMessage : Message = {
            id : Date.now(),
            text : message,
            sender : "you",
            time: new Date().toLocaleTimeString()
        };
        setMessages([...messages, newMessage])
        setMessage("");
    }

    const deleteMessage = (id: number) => {
        setMessages(messages.filter(msg => msg.id !== id));
    }

    const editMessage = (id: number) => {
        const selectedMessage = messages.find(msg => msg.id === id);

        if(!selectedMessage) return;

        const updatedText = prompt("Edit Message",selectedMessage.text);

        setMessage(messages.map(
            msg => msg.id === id ? {...msg, text:updatedText} : {msg}
        ));
    };

    return (
        <div>
            <h1>My Chat Application</h1>
            <input type="text"
                   placeholder="Type message..."
                   value={message}
                   onChange={(e) => setMessage(e.target.value)}/>

            <button onClick={sendMessage}>Send</button>
            <div>
                <h3>Messages</h3>

                {messages.map((msg, index) => (
                    <div key={msg.id}>
                        <p>{msg.text}</p>
                        <small>{msg.sender} | {msg.time}</small>
                        <button onClick={() => deleteMessage(msg.id)}>Delete</button>
                        <button onClick={() => editMessage(msg.id)}>Edit</button>
                    </div>
                ))}

            </div>


        </div>
    )
}

export default App;