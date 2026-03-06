import React from 'react';

const Footer = () => {
    return (
        <footer className=" bg-neutral text-neutral-content  p-10 mt-10">
            <div className='flex md:flex-row flex-col justify-between gap-10'>
                <nav className='flex-2 text-justify'>
                    <h6 className="footer-title">CS — Ticket System</h6>
                    <a className="link link-hover">acts as the backbone of modern customer support, streamlining how technical issues are reported, tracked, and resolved. query is lost, allowing teams to prioritize urgent tickets and maintain high service standards.</a>
                </nav>
                <nav className='flex-1'>
                    <h6 className="footer-title">Company</h6>
                    <ul>
                        <li><a className="link link-hover">About us</a></li>
                        <li><a className="link link-hover">Our Mission</a></li>
                        <li><a className="link link-hover">Contact Saled</a></li>
                    </ul>
                </nav>
                <nav className='flex-1'>
                    <h6 className="footer-title">Services</h6>
                    <ul>
                        <li><a className="link link-hover">Products & Services</a></li>
                        <li><a className="link link-hover">Customer Stories</a></li>
                        <li><a className="link link-hover">Download Apps</a></li>
                    </ul>
                </nav>
                <nav className='flex-1'>
                    <h6 className="footer-title">Information</h6>
                    <ul>
                        <li><a className="link link-hover">Privacy Policy</a></li>
                        <li><a className="link link-hover">Terms & Conditions</a></li>
                        <li><a className="link link-hover">Join Us</a></li>
                    </ul>
                </nav>
                <nav className='flex-1'>
                    <h6 className="footer-title">Social Links</h6>
                    <ul>
                        <li><a className="link link-hover">@CS — Ticket System facebook</a></li>
                        <li><a className="link link-hover">@CS — Ticket System Linkdin</a></li>
                        <li><a className="link link-hover">@CS — Ticket System twiter</a></li>
                        <li><a className="link link-hover">support@cst.com</a></li>
                    </ul>
                </nav>
            </div>
            <hr className='text-gray-900 my-8' />
            <div className='text-center '>
                <p>&copy; 2026 CS — Ticket System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;