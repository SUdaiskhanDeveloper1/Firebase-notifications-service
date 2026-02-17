import React, { useEffect, useState } from "react";
import { messaging, generateToken } from "./firebase";
import { onMessage } from "firebase/messaging";
import toast, { Toaster } from "react-hot-toast";
import { IoMdNotifications } from "react-icons/io"; 
import "./App.css"; 

function App() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
   
    generateToken();

    
    onMessage(messaging, (payload) => {
      console.log("📩 Foreground FCM message:", payload);

      const newMsg = {
        title: payload?.notification?.title || "New Message",
        body: payload?.notification?.body || "",
        image: payload?.notification?.image || payload?.data?.image || null,
      };

     
      if (newMsg.body) {
        toast(newMsg.body);
      }

     
      if (Notification.permission === "granted") {
        new Notification(newMsg.title, {
          body: newMsg.body,
          icon: newMsg.image || undefined,
        });
      }

      
      setMessages((prev) => [newMsg, ...prev]);
    });
  }, []);

  return (
    <>
      <Toaster position="top-right" />

      <div className="container">
        <div className="messages-wrapper">
         
          {messages.length === 0 && (
            <IoMdNotifications className="section-icon" size={60} color="yellow" />
          )}

          {messages.length === 0 ? (
            <p className="empty">No Notifications</p>
          ) : (
            <div className="messages-list">
              {messages.map((msg, index) => (
                <div key={index} className="message-card">
                  
                  <div className="message-left">
                    {msg.image ? (
                      <img
                        src={msg.image}
                        alt="Notification"
                        className="message-img"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <IoMdNotifications
                        className="message-img"
                        size={40}
                        color="black"
                      />
                    )}
                  </div>

                 
                  <div className="message-right">
                    <h4 className="message-title">
                      <b>{msg.title}</b>
                    </h4>
                    <p className="message-body">{msg.body}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
