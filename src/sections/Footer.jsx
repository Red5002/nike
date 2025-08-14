import { copyrightSign } from "../assets/icons";
import {footerLogo} from "../assets/images"
import {socialMedia, footerLinks} from "../constants"
const Footer = () => {
  return <footer className="max-container ">
    <div className="flex justify-center items-start gap-20 flex-wrap max-lg:flex-col">
      <div className="flex flex-col items-start">
        <a href="/">
        <img src={footerLogo} alt="home" width={115} height={46} />
        </a>
        <p className="text-white mt-6 text-base leading-7 font-montserrat sm:max-w-sm ">Get shoes ready for the new term at your nearest Nike store. Find your perfect Size in Store. Get Rewards.</p>
        <div className="flex items-center gap-5 mt-8">
           {socialMedia.map((socials)=>(
            <div key={socials.alt} className="flex justify-center items-center w-12 h-12 bg-white rounded-full">
              <img src={socials.src} alt={socials.alt} width={24} height={24}/>
            </div>
           ))}
        </div>
      </div>
      <div className="flex flex-1 justify-between lg:gap-10 gap-20 flex-wrap">
        {footerLinks.map((section)=>(
         <div key={section.title}>
          <h4 className="text-white-400 font-montserrat text-2xl leading-normal font-medium mb-6">{section.title}</h4>
          <ul>
            {section.links.map((link)=>(
              <li key={link.name} className="text-white mt-3 font-montserrat text-base leading-normal hover:text-slate-gray cursor-pointer">
                <a href={link.link}>{link.name}</a>
              </li>
            ))}
          </ul>
         </div>
        ))}
      </div>
    </div>
    <div className="flex justify-between text-white-400 mt-24 max-sm:flex-col max-sm:items-center">
      <div className="flex flex-1 justify-start items-center font-montserrat gap-2 cursor-pointer">
         <img 
         src={copyrightSign} 
         alt="copyright" 
         width={24} 
         height={24}
          className="rounded-full m-0"/>
          <p>Copyright. All rights reserved.</p>
      </div>
         <p className="font-montserrat cursor-pointer">Terms and Conditions</p>
    </div>
  </footer>;
};

export default Footer;
