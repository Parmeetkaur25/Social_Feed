import { useLoaderData } from "react-router-dom";
import NewPost from "../components/NewPost";
import Feed from "../components/Feed";
import Sidebar from "../components/Sidebar";

import "../styles/home.css";

function Home() {
  const user = useLoaderData();

  return (
    <div className="home-layout">

    

      <div className="profile-card">

        <img
          src={user.image}
          alt={user.firstName}
        />

        <h2>
          {user.firstName} {user.lastName}
        </h2>

        <p>{user.email}</p>

        <p>{user.company.name}</p>

      </div>

     

    <div>

<NewPost/>

<Feed/>

</div>

     

      <Sidebar />
    </div>
  );
}

export default Home;