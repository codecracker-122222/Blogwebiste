import React from 'react';
import { assets } from '../assets/assets';
import { footer_data } from '../assets/assets';
const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-14 xl:px-24 2xl:px-32 bg-primary/40'>
      <div className='flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500'>
        
        {/* Logo + Description */}
        <div>
          <img src={assets.logo} alt="logo" className='w-32 sm:w-44' />
          <p className='max-w-[410px] mt-6'>
            A blog description is a short summary (~160 characters) that entices readers to click on your post by highlighting its value, topic, and keywords.
          </p>
        </div>

        {/* Footer Sections */}
        <div className='flex flex-wrap justify-between w-full md:w-[45%] gap-5'>
          {footer_data.map((section, index) => (
            <div key={index}>
              <h3 className='font-semibold text-base text-gray-900 md:mb-5 mb-2'>
                {section.title}
              </h3>
              <ul className='text-sm space-y-1'>
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className='hover:underline transition'>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      <p className='py-4 text-center text-sm md:text-base text-gray-500/80'>
        Copyright © 2026 FunBlog. All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
