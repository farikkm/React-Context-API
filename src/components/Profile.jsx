import React, { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  if (!user?.username) return <h3>You are not logged in</h3>;

  return (
    <>
      <h3>Username: {user.username}</h3>
    </>
  );
};

export default Profile;
