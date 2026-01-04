import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="bg-gray-700 py-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">Get to Know Us</h3>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:underline text-left">Careers</button></li>
                <li><button className="hover:underline text-left">Blog</button></li>
                <li><button className="hover:underline text-left">About Ecommerce</button></li>
                <li><button className="hover:underline text-left">Investor Relations</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Make Money with Us</h3>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:underline text-left">Sell products</button></li>
                <li><button className="hover:underline text-left">Become an Affiliate</button></li>
                <li><button className="hover:underline text-left">Advertise Your Products</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Ecommerce Payment Products</h3>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:underline text-left">Ecommerce Rewards Visa</button></li>
                <li><button className="hover:underline text-left">Shop with Points</button></li>
                <li><button className="hover:underline text-left">Reload Your Balance</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Let Us Help You</h3>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:underline text-left">Ecommerce and COVID-19</button></li>
                <li><button className="hover:underline text-left">Your Account</button></li>
                <li><button className="hover:underline text-left">Your Orders</button></li>
                <li><button className="hover:underline text-left">Shipping Rates & Policies</button></li>
                <li><button className="hover:underline text-left">Returns & Replacements</button></li>
                <li><button className="hover:underline text-left">Help</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-800 py-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <span className="text-2xl font-bold">Ecommerce</span>
          </div>
          <div className="flex justify-center space-x-6 text-sm">
            <button className="hover:underline">Conditions of Use</button>
            <button className="hover:underline">Privacy Notice</button>
            <button className="hover:underline">Interest-Based Ads</button>
          </div>
          <p className="text-xs mt-4">&copy; 1996-2026, Ecommerce.com, Inc. or its affiliates</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
