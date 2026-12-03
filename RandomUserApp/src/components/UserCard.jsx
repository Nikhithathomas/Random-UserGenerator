import React from 'react'
import { useDispatch } from 'react-redux'
import { saveUser } from '../redux/userSlice'
function UserCard({ user, index }) {
  const dispatch = useDispatch()
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100 text-center p-3">
        <h6>Sl. No: {index + 1}</h6>
        <img
          src={user.picture.large}
          className="rounded-circle mx-auto mb-3"
          width="100"
          height="100"
          alt="Profile"
        />

        <h5>
          {user.name.first} {user.name.last}
        </h5>
        <p>Email: {user.email}</p>
        <p>Gender: {user.gender}</p>
        <p>Country: {user.location.country}</p>
        <button
          className="btn btn-success"
          onClick={() => {
            dispatch(saveUser(user))
            alert('User Saved Successfully!')
          }}
        >
          Save
        </button>

      </div>

    </div>
  )
}

export default UserCard
