// import { useContext } from 'react';
// import { AllData } from './Data/AllData';

import AllCompo from "./componenets/AllCompo";
import Footer from "./componenets/Footer";
import Paner from "./Home/Paner";
import Featured from "./Home/Featured";
import VideoSection from "./Home/VideoSection";
import VideoContent from "./Home/VideoContent";
import FunFacts from "./Home/FunFacts";
import BestDeal from "./Home/BestDeal";
import PropirteHome from "./Home/PropirteHome";
import ContactHome from "./Home/ContactHome";
import ContactHomeContent from "./Home/ContactHomeContent";
function App() {
  // const data = useContext(AllData);
  return (
    <div>
<AllCompo />
<Paner />
<Featured />
<VideoSection />
<VideoContent />
<FunFacts />
<BestDeal />
<PropirteHome />
<ContactHome />
<ContactHomeContent />
 <Footer />
    </div>
  );
}

export default App;
