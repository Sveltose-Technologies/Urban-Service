import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css'; // 1. Import CSS
import { ToastContainer } from 'react-toastify'; // 2. Import Container
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import BannerSlider from './components/home/BannerSlider';
import Offers from './components/home/Offers';
import Categories from './components/home/Categories';
import FeaturedServices from './components/home/FeaturedServices';

function App() {
  return (
    <>
      <Header />
      <main>
        <BannerSlider />
        <Offers />
        <FeaturedServices />
        <Categories />
      </main>
      <Footer />
      
      {/* 3. Add ToastContainer here so it's available globally */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;