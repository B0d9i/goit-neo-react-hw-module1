import './App.css'
import Profile from './components/Profile/Profile'
import FriendList from './components/FriendList/FriendList'
import TransactionHistory from './components/TransactionHistory/TransactionHistory'
import userData from './userData.json'
import friends from './friends.json'
import transactions from './transactions.json'

function App() {
  return (
    <div className="container">
      <Profile
        name={userData.username}
        tag={userData.tag}
        location={userData.location}
        image={userData.avatar}
        stats={userData.stats}
      />
      <FriendList friends={friends} />
      <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
        <TransactionHistory items={transactions} />
      </div>
    </div>
  )
}

export default App
