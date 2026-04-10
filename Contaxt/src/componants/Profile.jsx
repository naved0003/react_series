import React,{useContext} from 'react'
import UserContext from '../context/UserContext';

const Profile = () => {

    const {user} = useContext(UserContext)

  return (
    <>
        <div>
            {!user ? 'Please Login' : `Welcome ${user}` }
        </div>
    </>
  )
}

export default Profile;