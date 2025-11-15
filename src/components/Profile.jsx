import React from 'react'
import { useSelector } from 'react-redux'
import EditProfile from './EditProfile';
import ViewProfile from './ViewProfile';

const Profile = () => {
  const user = useSelector((store)=> store.user);
  return (
    <>




     {user &&(
      <div>
      {/* <EditProfile user={user}/> */}
      <ViewProfile user={user}/>
    </div>
    )}
    </>
   
    
  )
}

export default Profile