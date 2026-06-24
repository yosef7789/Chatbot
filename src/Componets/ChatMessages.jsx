import {ChatDisplay} from './ChatDisplay'
import { useEffect,useRef } from "react";
import './ChatMessages.css'
export function ChatMessages({ message }) {
    const chatmessageRef = useRef(null);

    useEffect(()=>{
        const containerElem = chatmessageRef.current;
            if(containerElem){
            containerElem.scrollTop = containerElem.scrollHeight;
        }
    });

  return (<div className='chat-box'ref={chatmessageRef}>
    {message.map((chat) => {
      return (
        <ChatDisplay className="chat-box" message={chat.message} sender={chat.sender} key={chat.id} />
      )
    })}
  </div>)
}