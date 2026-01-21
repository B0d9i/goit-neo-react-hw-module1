import css from './Profile.module.css';

const Profile = ({ name, tag, location, image, stats }) => {
    return (
        <div className={css.wrapper}>
            <div className={css.top}>
                <img
                    src={image}
                    alt={name}
                    className={css.img}
                />
                <p>{name}</p>
                <p>@{tag}</p>
                <p>{location}</p>
            </div>
            <ul>
                <li>
                    <span>Followers</span>
                    <span>{stats.followers}</span>
                </li>
                <li>
                    <span>Views</span>
                    <span>{stats.views}</span>
                </li>
                <li>
                    <span>Likes</span>
                    <span>{stats.likes}</span>
                </li>
            </ul>
        </div>
    )
}

export default Profile;