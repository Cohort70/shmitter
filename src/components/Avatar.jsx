import {useDispatch, useSelector} from "react-redux";
import {changeAvatar, changeName} from "../features/user/userSlice.js";

const Avatar = ({size}) => {
    const {name, avatar} = useSelector(state => state.user)
    const dispatch = useDispatch();

    return (
        <img
            onClick={() => {
                const url = prompt('Enter a new avatar URL');
                dispatch(changeAvatar(url));
            }}
            onContextMenu={e => {
                e.preventDefault();
                const name = prompt('Enter a new username');
                dispatch(changeName(name));
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar} alt={name}
        />
    );
};

export default Avatar;