import './App.css';
import { Routes , Route } from 'react-router-dom';

import Header from './components/HeaderComponent/Header.js';
import Home from './components/HomeComponent/Home.js';
import Service from './components/Services/Services.js';
import Login from './components/LoginComponent/Login.js';
import Feature from './components/FeatureComponent/Feature.js';
import Feedback from './components/FeedbackComponent/Feedback.js';
import Brand from './components/BrandComponent/Brand.js';
import Contact from './components/ContactComponent/Contact.js';
import Search from './components/SearchComponent/Search.js';
import Register from './components/RegisterComponent/Register.js';
import AdminHome from './components/AdminHomeComponent/AdminHome.js';
import UserHome from './components/UserHomeComponent/UserHome.js';
import Logout from './components/LogoutComponent/Logout.js';
import ManageUser from './components/ManageUsersComponent/ManageUser.js';
import CpAdmin from './components/CpAdminComponent/CpAdmin.js';
import EpAdmin from './components/EpAdminComponent/EpAdmin.js';
import CpUser from './components/CpUserComponent/CpUser.js';
import EpUser from './components/EpUserComponent/EpUser.js';
import AddCategory from './components/AddCategoryComponent/AddCategory.js';
import AddSubCategory from './components/AddSubCategoryComponent/AddSubCategory.js';
import ViewProductCategory from './components/ViewProductCategoryComponent/ViewProductCategory.js';
import ViewProductSubCategory from './components/ViewProductSubCategoryComponent/ViewProductSubCategory.js';
import AddProduct from './components/AddProductComponent/AddProduct.js';
import ViewProductComponent from './components/ViewProductComponent/ViewProductComponent'
import Bidproduct from './components/BidproductComponent/Bidproduct.js';
import Viewbid from './components/ViewbidComponent/Viewbid.js';
import ViewbidProduct from './components/ViewbidProductComponent/ViewbidProduct.js';
import Verifyuser from './components/VerifyuserComponent/Verifyuser.js';


function App() {
  return (
   <>

   <section id="home" className="welcome-hero">
			
			<Header/>
			{/* <Home/> */}

			</section>{/*/.welcome-hero*/}
		{/*welcome-hero end */}

			<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/home" element={<Home/>} ></Route>
    <Route path="/feedback" element={<Feedback />} ></Route>
    <Route path="/contact" element={<Contact />} ></Route>
    <Route path="/service" element={<Service />} ></Route>
    {/* <Route path="/feature" element={<Feature />} ></Route> */}
    <Route path="/brand" element={<Brand />} ></Route>
	  <Route path="/login" element={<Login />} ></Route>
	  <Route path="/search" element={<Search />} ></Route>
    <Route path="/register" element={<Register />} ></Route>
    <Route path="/verify/:email" element={ <Verifyuser/>} ></Route>
    <Route path="/admin" element={<AdminHome />} ></Route>
    <Route path="/manageuser" element={<ManageUser /> } ></Route>
    <Route path="/cpadmin" element={<CpAdmin />} ></Route>
    <Route path="/epadmin" element={<EpAdmin />} ></Route>
    <Route path="/user" element={<UserHome />} ></Route>
    <Route path='/viewpc' element={< ViewProductCategory />}></Route>
    <Route path='/viewpsc/:catnm' element={< ViewProductSubCategory />}></Route>
    <Route path="/viewp/:subcatnm" element={ <ViewProductComponent/>} ></Route>
    <Route path="/logout" element={<Logout />} ></Route>
    <Route path="/adminhome" element={<AdminHome />} ></Route>
    <Route path="/cpuser" element={<CpUser />} ></Route>
    <Route path="/epuser" element={<EpUser />} ></Route>
    <Route path="/addcategory" element={<AddCategory />} ></Route>
    <Route path="/addsubcategory" element={<AddSubCategory />} ></Route>
    <Route path='/addproduct' element={<AddProduct/>}></Route>
    <Route path='/bidp/:_id' element={<Bidproduct/>}></Route>
    <Route path='/viewbid/:p_id' element={<Viewbid/>}></Route>
    <Route path='/viewbidproduct' element={<ViewbidProduct/>}></Route>


    {/* <Route path="/viewp/:subcatnm" element={ <ViewProductComponent />} ></Route> */}
      

    

    
      </Routes>     
			
		

		
		<Contact/>
      </>
  );
}

export default App;
