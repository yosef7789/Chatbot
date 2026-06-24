import Userimg from '../image/user.png'
import Botimg from '../image/bot.png'
import './ChatDisplay.css'


export function ChatDisplay({ message, sender }) {

  return (<div className= {sender === 'bot' ? 'chat-message-user' : 'chat-message-bot' }>
    {sender === 'bot' && <img src={Botimg} width={30} className="profile-img" />}
    <span className='msg'>{message}</span>
    {sender === 'user' && <img src={Userimg} width={30} className="profile-img" />}
  </div>)
}