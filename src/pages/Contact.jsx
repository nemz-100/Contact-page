

import Contactinfo from '../components/Contactinfo';
import Contactform from '../components/Contactform';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
  
      <div className="bg-[#111D2D] pt-10 pb-32 px-6 md:px-20 rounded-b-[50px]">

        <nav className="flex justify-between items-center max-w-7xl mx-auto mb-20">
          <div className="text-3xl font-serif text-white italic">Katy Fard</div>
          <ul className="hidden md:flex space-x-8 text-white font-medium">
            <li className="hover:text-orange-300 cursor-pointer">Home</li>
            <li className="hover:text-orange-300 cursor-pointer">About Us</li>
            <li className="hover:text-orange-300 cursor-pointer">Products</li>
            <li className="hover:text-orange-300 cursor-pointer">Blogs</li>
            <li className="border-b-2 border-orange-400 pb-1 cursor-pointer">Contact Us</li>
          </ul>
        </nav>


        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">
          <Contactinfo />

          <div className="relative z-10 md:mt-10 lg:-mb-64">
            <Contactform />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;