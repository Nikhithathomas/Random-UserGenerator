import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUser, clearUsers } from '../redux/userSlice'
import UserCard from '../components/UserCard'
function Home() {
const dispatch = useDispatch()
const { users, loading, error } = useSelector(
    state => state.users
  )
 return (
    <div className="container mt-4 bg-warning">
     <h2 className="text-center mb-4">
        Random User Profile Generator
      </h2>
      <div className="text-center mb-4">
        <button
          className="btn btn-primary me-2"
          onClick={() => dispatch(fetchUser())}
          disabled={loading}
        >
          {loading ? 'Loading.' : 'Generate Random User'}
        </button>
         <button
          className="btn btn-danger"
          onClick={() => dispatch(clearUsers())}
        >Clear Users </button>
        </div>
      {error && ( <p className="text-danger text-center">{error}</p>
      )
       }
      <div className="row">
        {users.map((user, index) => (
          <UserCard
            key={user.login.id}
            user={user}
            index={index}
          />
        ))}

      </div>

    </div>
  )
}
export default Home