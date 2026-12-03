import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeUser } from '../redux/userSlice'
function SavedProfile() {
      const dispatch = useDispatch()
       const savedUsers = useSelector(
      state => state.users.savedUsers
  )
 return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Saved Profiles
      </h2>
     <div className="row">
       {savedUsers.map((user) => (
     <div className="col-md-4 mb-4" key={user.login.id}>
       <div className="card shadow text-center p-3">
             <img
                src={user.picture.large}
                className="rounded-circle mx-auto mb-3"
                width="100"
                height="100"
                alt="Profile"
              /> <h5>
                {user.name.first} {user.name.last}
              </h5>

              <button
                className="btn btn-danger"
                onClick={() => dispatch(removeUser(user.login.id))}
              >  Remove
              </button>

            </div>

          </div>

        ))}

      </div>
      {savedUsers.length === 0 && (
        <h5 className="text-center text-muted">
          No Saved Profiles
        </h5>
      )}

    </div>
  )
}

export default SavedProfile
