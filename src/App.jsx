import Accardion from "./components/Accardion";
import Avatar from "./components/Avatar";
import Blackfonecard from "./components/Blackfonecard";
import Budge from "./components/Budge";
import Button from "./components/Button";
import Calendar from "./components/Calendar";
import Card3d from "./components/Card3d";
import Carusel from "./components/Carusel";
import Diff from "./components/Diff";
import Dock from "./components/Dock";
import Dropdown from "./components/Dropdown";
import Footer from "./components/Footer";
import Hovergalary from "./components/Hovergalary";
import Indicator from "./components/Indicator";
import List from "./components/List";
import Loading from "./components/Loading";
import Login from "./components/Login";
import Menu from "./components/Menu";
import Modal from "./components/Modal";
import Pagination from "./components/Pagination";
import Progres from "./components/Progres";
import Radial from "./components/Radial";
import Rating from "./components/Rating";
import Skeleton from "./components/Skeleton";
import Speeddial from "./components/Speeddial";
import Statis from "./components/Statis";
import Steps from "./components/Steps";
import Swap from "./components/Swap";
import Textrotate from "./components/Textrotate";
import Timeline from "./components/Timeline";
import Uicomponent from "./components/Uicomponent";

function App() {
  return (
    <>
      <div className="w-300 mx-auto flex gap-5 pt-10 ">
        <Uicomponent />
        <Blackfonecard />
        <Button />
        <Dropdown />
        <Modal />
        <Speeddial />
      </div>
      <div className="pt-10 flex gap-4 w-300 mx-auto">
        <Swap />
        <Accardion />
        <Avatar />
        <Budge />
        <Carusel />
      </div>
      <div className="pt-10 flex gap-4 w-300 mx-auto">
        <Diff />
        <Card3d />
        <Hovergalary />
        <Statis />
      </div>
      <div className="pt-10 flex gap-4 w-300 mx-auto">
        <List />
        <Textrotate />
        <Timeline />
      </div>
      <div className="pt-10 flex gap-4 w-300 mx-auto">
        <Dock />
        <Menu />
        <Pagination />
        <Steps />
        <Loading />
        <Progres />
        <Radial />
        <Skeleton />
      </div>
      <div className="pt-10 flex gap-7 w-300 mx-auto ">
        <Indicator />
        <Rating />
        <Login />
        <Calendar />
      </div>
      <div className="w-full pb-20 ">
        <Footer />
      </div>
    </>
  );
}

export default App;
