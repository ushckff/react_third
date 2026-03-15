import "./UserProfile.css";

const UserProfile = ({ user }) => {
  return (
    <div className="profile">
      <img src={user.avatarUrl} alt="аватар" className="profile__img" />
      <div className="profile__info">
        <h1 className="profile__name">{user.name}</h1>
        <p className="profile__mail">Ваша почта: {user.email}</p>
        <p className="profile__bio">О себе: {user.bio}</p>
      </div>
    </div>
  );
};

export default UserProfile;
