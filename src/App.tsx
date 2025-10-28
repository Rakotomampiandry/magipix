import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Acceuil from "./app/pages/acceuil/acceuil";
import Compression from "./app/pages/compression/compression";
import Format from "./app/pages/format/format";
import Propos from "./app/pages/propos/propos";
import Supression from "./app/pages/suppression/suppression";
import Web from "./app/pages/web/web";
import Navbar from "./app/component/navbar/navbar";
import Footer from "./app/component/footer/footer";
import Logo from "./app/component/logo/logo";
import Boutton from "./app/component/boutton/boutton";
import Employe from "./app/component/employe/employe";
import Qualite from "./app/component/qualite/qualite";
import Modal from "./app/component/modal/modal";
import Resultat from "./app/component/resultat/resultat";
import { BsLightbulb } from "react-icons/bs";
import Login from "./app/login/login";
import Detail from "./app/component/modal/detail";
import { Spiner } from "./app/component/spiner/spiner";
import { CustomToastContainer } from "./app/component/message/message";

function App({ children }) {
  return (
    <>
    <Router>
      <Routes>
        {/* page */}
        <Route path="/" element={<Acceuil />} />
        <Route path="/compression" element={<Compression />} />
        <Route path="/format" element={<Format />} />
        <Route path="/propos" element={<Propos />} />
        <Route path="/suppression" element={<Supression />} />
        <Route path="/web" element={<Web />} />
        <Route path="/login" element={<Login />} />

        {/* composant */}
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/logo" element={<Logo />} />
        <Route path="/modal" element={<Modal />} />
        <Route path="/employe" element={<Employe />} />
        <Route path="/resultat" element={<Resultat  icon={<BsLightbulb />} title="" description="" iconBg="" iconColor="" footerColor=""/>} />
        <Route path="/qualite" element={<Qualite label1="" label2="" lable3=""/>} />
         {/* <Route path="/spiner" element={<Spiner />} /> */}
        {/* <Route path="/boutton" element={<Boutton />} /> */}
        {/* <Route path="/detail" element={<Detail imageUrl="" open="" onClose=""/>} /> */}
      </Routes>
    </Router>

        
         
      {children}
      <CustomToastContainer />
    </>

  );
}

export default App;