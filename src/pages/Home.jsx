import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Home(){
    const { user, logout } = useContext(AuthContext);

    return(
        <div>
            <h2>Bienvenido, {user?.email}</h2>
            <p>Tu rol es: {user?.role}</p>

            <button onClick={logout}>Cerrar Sesión</button>
        </div>
    )

}
export default Home;