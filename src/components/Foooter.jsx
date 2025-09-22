const Foooter = () => {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content rounded p-10">
      <nav className="">
        <h2 className="font-bold text-xl"> Gadget Heaven</h2>
        <p className="text-[rgba(9,8,15,0.6)]">
          Leading the way in cutting-edge technology and innovation.
        </p>
      </nav>
      <nav className="grid  md:grid-cols-3 md:gap-36 text-[rgba(9,8,15,0.6)]">
        <ul>
          <h2 className="text-lg font-bold text-black">Services </h2>
          <li>Product Support </li>
          <li>Order Tracking </li>
          <li>Shipping & Delivery </li>
        </ul>
        <ul>
          <h2 className="text-lg font-bold text-black">Company </h2>
          <li>About Us</li>
          <li>Careers</li>
          <li>Contacts</li>
        </ul>
        <ul>
          <h2 className="text-lg font-bold text-black">Legal</h2>
          <li>Terms of Services</li>
          <li>Privacy Policy</li>
          <li>Cookie Policy</li>
        </ul>
      </nav>
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by Gadget
          Heaven
        </p>
      </aside>
    </footer>
  );
};

export default Foooter;
