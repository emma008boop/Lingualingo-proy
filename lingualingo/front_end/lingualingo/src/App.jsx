import PublicLayout from "./layout/public/PublicLayout"
import Home from "./page/home-public/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthLayout from "./layout/public/Authentication"
import SignUp from "./page/authentication/sign-up/SingUp"
import Login from "./page/authentication/log-in/LogIn"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout/>}>
          <Route index element={<Home />} />
        </Route>
        <Route element={<AuthLayout/>}>
          <Route path="login" element={<Login />} />
          <Route path="sign-up" element={<SignUp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default App;
