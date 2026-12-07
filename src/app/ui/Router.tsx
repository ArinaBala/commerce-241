import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "../../pages/about/About";
import Auth from "../../pages/auth/Auth";
import Contact from "../../pages/contact/Contact";
import Home from "../../pages/home/Home";
import NotFound from "../../pages/not_found/NotFound";
import Profile from "../../pages/profile/Profile";
import Section from "../../pages/section/Section";
import Layout from "../../widgets/layout/Layout";

export default function Router() {
    return <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index                element={<Home    />} />
          <Route path="about"         element={<About   />} />
          <Route path="auth"          element={<Auth    />} />
          <Route path="contact"       element={<Contact />} />
          <Route path="profile"       element={<Profile />} />
          <Route path="section/:slug" element={<Section />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>;
}


