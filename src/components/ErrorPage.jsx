import { useRouteError } from "react-router-dom";

import "../styles/error.css"

function ErrorPage() {

    const error = useRouteError();

    return(
        <div className="error-page">

            <h1>OOps!</h1>

            <p> Something went wrong.</p>

            <p>{error?.message}</p>

        </div>
    )
}

export default ErrorPage