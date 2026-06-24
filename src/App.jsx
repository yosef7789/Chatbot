import { ChatMessages } from './Componets/ChatMessages';
import { ChatInput } from './Componets/ChatInput';
import { useState } from 'react';

function App() {

  const [message, setMessage] = useState([
    {
      message: 'hello',
      sender: 'user',
      id: 'id1'
    }, {
      message: 'Hello! How can i help you?',
      sender: 'bot',
      id: 'id2'
    }, {
      message: 'whats to days date',
      sender: 'user',
      id: 'id3'
    }, {
      message: 'Today date is September 27.',
      sender: 'bot',
      id: 'id4'
    }]);

  return (<div className="app">
    <ChatMessages message={message} />
    <ChatInput message={message} setMessage={setMessage} />
  </div>)
}
export default App