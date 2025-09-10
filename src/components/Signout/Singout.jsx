import { auth, signOut } from '../../config/firebase';

function Singout() {
    let logout = () => {
        signOut(auth).then(() => {
            console.log("User signed out");
        }).catch((error) => {
            console.log(error);
        });
    }
    return (
        <button onClick={logout}>logout</button>
    )
}

export default Singout