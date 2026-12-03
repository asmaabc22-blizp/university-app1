import { Link } from "react-router-dom";
import "./NotFound.css";


function NotFound() {
    return (
        <section>
            <h1>404</h1>
            <p>Oups ! Cette page n'existe pas.</p>
            <Link to="/"> Retour a l'accueil</Link>
        </section>
    )
}
export default NotFound;