import Header from "../../sections/header-publ/Header.jsx";
import { Outlet } from "react-router-dom";

function PublicLayout(){
    return(
        <div className="app-layout">
            <Header/>
            <main>
                <Outlet />
            </main>
            <footer></footer>
        </div>
    );
}
export default PublicLayout;