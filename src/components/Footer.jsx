import React, { useState } from 'react';

// --- Data Structure for Footer Links ---
const footerSections = [
    {
        title: 'Shop and Learn',
        links: [
            { text: 'Store', url: '#' },
            { text: 'Mac', url: '#' },
            { text: 'iPad', url: '#' },
            { text: 'iPhone', url: '#' },
            { text: 'Watch', url: '#' },
            { text: 'AirPods', url: '#' },
            { text: 'TV & Home', url: '#' },
            { text: 'AirTag', url: '#' },
            { text: 'Accessories', url: '#' },
            { text: 'Gift Cards', url: '#' },
        ],
    },
    // The rest of the sections from the Apple footer structure
    {
        title: 'Apple Wallet',
        links: [
            { text: 'Wallet', url: '#' },
            { text: 'Apple Pay', url: '#' },
        ],
    },
    {
        title: 'Account',
        links: [
            { text: 'Manage Your Apple ID', url: '#' },
            { text: 'Apple Store Account', url: '#' },
            { text: 'iCloud', url: '#' },
        ],
    },
    {
        title: 'Entertainment',
        links: [
            { text: 'Apple One', url: '#' },
            { text: 'Apple TV+', url: '#' },
            { text: 'Apple Music', url: '#' },
            { text: 'Apple Arcade', url: '#' },
            { text: 'Apple Podcasts', url: '#' },
            { text: 'Apple Books', url: '#' },
            { text: 'App Store', url: '#' },
        ],
    },
    {
        title: 'Apple Store',
        links: [
            { text: 'Find a Store', url: '#' },
            { text: 'Genius Bar', url: '#' },
            { text: 'Today at Apple', url: '#' },
            { text: 'Apple Camp', url: '#' },
            { text: 'Financing', url: '#' },
            { text: 'Order Status', url: '#' },
            { text: 'Shopping Help', url: '#' },
        ],
    },
    {
        title: 'For Business',
        links: [
            { text: 'Apple and Business', url: '#' },
            { text: 'Shop for Business', url: '#' },
        ],
    },
    {
        title: 'For Education',
        links: [
            { text: 'Apple and Education', url: '#' },
            { text: 'Shop for Education', url: '#' },
            { text: 'Shop for University', url: '#' },
        ],
    },
    {
        title: 'For Healthcare',
        links: [
            { text: 'Apple in Healthcare', url: '#' },
            { text: 'Health on Apple Watch', url: '#' },
        ],
    },
    {
        title: 'For Government',
        links: [
            { text: 'Shop for Government', url: '#' },
            { text: 'Apple and Government', url: '#' },
        ],
    },
    {
        title: 'Apple Values',
        links: [
            { text: 'Accessibility', url: '#' },
            { text: 'Education', url: '#' },
            { text: 'Environment', url: '#' },
            { text: 'Privacy', url: '#' },
            { text: 'Supplier Responsibility', url: '#' },
        ],
    },
    {
        title: 'About Apple',
        links: [
            { text: 'Newsroom', url: '#' },
            { text: 'Apple Leadership', url: '#' },
            { text: 'Career Opportunities', url: '#' },
            { text: 'Investors', url: '#' },
            { text: 'Ethics & Compliance', url: '#' },
            { text: 'Contact Apple', url: '#' },
        ],
    },
];

// --- Reusable Footer Column Component ---
const FooterColumn = ({ title, links }) => {
    // State to manage whether the column is open
    const [isOpen, setIsOpen] = useState(false);

    // Toggle logic, only active on mobile (window width check)
    const toggleAccordion = () => {
        // Tailwind's 'lg' breakpoint is 1024px
        if (window.innerWidth < 1024) {
            setIsOpen(!isOpen);
        }
    };

    // Dynamic Tailwind classes for height transition
    // Note: We use a large max-h value (like max-h-96 or max-h-screen) for the open state.
    const listHeightClass = isOpen ? 'max-h-screen' : 'max-h-0';
    const iconRotateClass = isOpen ? 'rotate-45' : 'rotate-0';

    return (
        <section className="footer-column border-t border-gray-300 py-3 lg:border-none lg:py-0">
            <h3
                className="column-title flex justify-between items-center text-sm font-semibold cursor-pointer select-none lg:cursor-default lg:text-xs"
                onClick={toggleAccordion}
            >
                {title}
                {/* Accordion icon, hidden on large screens (lg:hidden) */}
                <span className={`accordion-icon lg:hidden transition-transform duration-300 transform ${iconRotateClass}`}>+</span>
            </h3>

            {/* List of links, always visible on desktop, collapsible on mobile */}
            <ul className={`column-list list-none p-0 m-0 mt-2 overflow-hidden transition-[max-height] duration-300 ease-in-out ${listHeightClass} lg:!max-h-full lg:overflow-visible`}>
                {links.map((link, index) => (
                    <li key={index}>
                        <a href={link.url} className="block py-1 text-xs text-gray-600 hover:text-gray-900">
                            {link.text}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
};


// --- Main Footer Component ---
export const Footer = () => {
    // The previous implementation of toggleAccordion is now handled within FooterColumn

    // To match the 5-column layout of the original footer, we group sections here.
    // The number of columns must match the lg:grid-cols-5 setting below.
    const columns = [
        footerSections.slice(0, 1),    // Shop and Learn
        footerSections.slice(1, 3),    // Apple Wallet, Account
        footerSections.slice(3, 5),    // Entertainment, Apple Store
        footerSections.slice(5, 9),    // For Business, For Education, For Healthcare, For Government
        footerSections.slice(9, 11),   // Apple Values, About Apple
    ];

    return (
        <footer className="bg-gray-100 text-gray-700 font-sans">
            
            {/* Legal Disclaimers Section - Moved inside the main footer for correct background */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 text-gray-500 text-[10px] md:text-xs">
                <p>◊Instant cashback is available with the purchase of an eligible product with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001 applies. Click here to see instant cashback amounts and eligible devices. Instant cashback is available for up to two orders per rolling 90-day period with an eligible card. Card eligibility is subject to terms and conditions between you and your card issuer. Total transaction value is calculated after any trade-in credit or eligible discount is applied. Any subsequent order adjustment(s) or cancellation(s) may result in instant cashback being recalculated, and any refund may be adjusted to account for instant cashback clawback; this may result in no refund being made to you. Offer may be revised or withdrawn at any time without any prior notice. Additional terms apply. Instant cashback is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Multiple separate orders cannot be combined for instant cashback.</p>
                <p className="mt-2">‡No Cost EMI is available with the purchase of an eligible product made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions. Minimum order spend applies as per your card issuer’s threshold. No Cost EMI is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. Terms apply.</p>
                <p className="mt-2">1. Testing conducted by Apple in July 2025 using AirPods Pro 3 paired with iPhone 16 with pre-release AirPods firmware and iOS 26. Noise reduction was tested in accordance with IEC 60268-24. Comparison made against the best-selling wireless in-ear headphones commercially available at the time of testing. Performance depends on device settings, environment and many other factors.</p> 
                <p className="mt-2">A subscription is required for Apple TV+.</p>
                <p className="mt-2 pb-3">Features are subject to change. Some features, applications and services may not be available in all regions or all languages.</p>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-300 pt-3 pb-6">
                
                {/* Footer Links Container: Grid for desktop (lg:), column stacking for mobile */}
                <div className="footer-links border-b border-gray-300 pb-4 lg:grid lg:grid-cols-5 lg:gap-6 lg:border-none">
                    {/* Map through the columns array to render sections in the desired desktop groupings */}
                    {columns.map((colGroup, colIndex) => (
                        <div key={colIndex} className="lg:flex lg:flex-col lg:gap-3">
                            {colGroup.map((section, sectionIndex) => (
                                <FooterColumn 
                                    key={sectionIndex}
                                    title={section.title}
                                    links={section.links}
                                />
                            ))}
                        </div>
                    ))}
                </div>
                
                {/* More ways to shop / Contact / Country info */}
                <div className="footer-info pt-3 text-xs text-gray-600 border-b border-gray-300 pb-2">
                    <p>More ways to shop: <a href="#" className="text-blue-600 hover:underline">Find an Apple Store</a> or <a href="#" className="text-blue-600 hover:underline">other retailer</a> near you. Or call <a href="tel:0008000401966" className="text-blue-600 hover:underline">000800 040 1966</a>.</p>
                    <p className="mt-1">India</p>
                </div>

                {/* Legal / Copyright section */}
                <div className="footer-legal pt-3 text-xs text-gray-600 lg:flex lg:justify-between lg:items-center">
                    <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
                    <ul className="flex flex-wrap list-none p-0 m-0 mt-2 lg:mt-0 space-x-2">
                        {/* Legal links separated by a divider | (using border-r) */}
                        <li><a href="#" className="hover:underline pr-3 border-r border-gray-400">Privacy Policy</a></li>
                        <li><a href="#" className="hover:underline px-3 border-r border-gray-400">Terms of Use</a></li>
                        <li><a href="#" className="hover:underline px-3 border-r border-gray-400">Sales Policy</a></li>
                        <li><a href="#" className="hover:underline px-3 border-r border-gray-400">Legal</a></li>
                        <li><a href="#" className="hover:underline pl-3">Site Map</a></li>
                    </ul>
                </div>

            </div>
        </footer>
    );
};

export default Footer;