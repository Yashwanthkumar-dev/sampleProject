import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Homepage from "./Pages/Homepage";
import GardenComposting from "./Pages/GardenComposting";
import FoodWaste from "./Pages/FoodWaste";
import Gardern from "./Pages/Gardern";
import Gifts from "./Pages/Gifts";
import Home from "./Pages/Home";
import Blogs from "./Pages/Blogs";
import WaterSaving from "./Pages/WaterSaving";
import Footer from "./Component/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/composting" element={<GardenComposting />} />
          <Route path="/foodwastecomposting" element={<FoodWaste />} />
          <Route path="/gardening" element={<Gardern />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/home" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/watersaving" element={<WaterSaving />} />
        </Routes>
      </BrowserRouter>
    <Footer/>
    </>
  );
}

export default App;
