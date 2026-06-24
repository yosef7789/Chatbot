import { Chatbot } from 'supersimpledev'
import { useState } from 'react';
import './ChatInput.css'

export function ChatInput({ message, setMessage }) {

  const [value, setValue] = useState('');

  function getValue(event) {
    setValue(event.target.value);
  }

  function sendMessage() {
    if (value != '') {
      const newMessage = [...message, {
        message: value,
        sender: 'user',
        id: crypto.randomUUID()
      }];

      const response = Chatbot.getResponse(value);
      setMessage([...newMessage, {
        message: response,
        sender: 'bot',
        id: crypto.randomUUID()
      }]);

      setValue('');

    }
  }



  return (<div className='container'>
    <input className='input' onChange={getValue} value={value} type="text" placeholder="enter a message" size={30} />
    <button className='btn' onClick={sendMessage}>Send</button>
  </div>)
}