import { RiMenu4Line } from "react-icons/ri";
import React, { useState } from 'react';
import { Drawer, Button } from 'antd';
import { Link, NavLink } from "react-router-dom";
import { FiSun, FiMoon } from 'react-icons/fi';
import Logo from "../logo/logo";
import { RxMagicWand } from "react-icons/rx";
import Langue from "../langue/langue.tsx";
import { useTranslation } from "react-i18next";

const Navbar = () => {
    // mode sombre et claire
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const toggleTheme = () => {
        const newTheme: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };

    //changement de langue
    const { t } = useTranslation();

    // lien chaque projet 
    const [open, setOpen] = useState(false);
    const menuItems = [
        { label: t("menu.home"), to: "/" },
        { label: t("menu.removeBg"), to: "/suppression" },
        { label: t("menu.compress"), to: "/compression" },
        { label: t("menu.convert"), to: "/format" },
        { label: t("menu.optimize"), to: "/web" },
        { label: t("menu.about"), to: "/propos" },
    ];

    return (
        <nav className="fixed transition-colors duration-500 top-0 left-0 w-full z-50 bg-white px-4 py-2 lg:px-20 lg:py-4 dark:bg-maintyfond">
            <div className="flex items-center justify-between">
                <Logo />

                <div className="flex items-center justify-between transition-colors duration-500 lg:bg-maintso opacity-70 lg:h-[9vh] lg:px-[2%] lg:rounded-full lg:w-[92%] lg:dark:bg-mainty dark:transition">
                    {/* Desktop Menu */}
                    <ul className="hidden lg:flex space-x-6 transition">
                        {menuItems.map(item => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `cursor-pointer border-dotted transition-colors hover:transition
                                        ${isActive ? "bg-emerald-900 rounded-full text-emerald-300 px-4 py-2 dark:bg-[#545454] dark:text-white" : "text-zinc-200 hover:text-white hover:border-b-2 hover:border-white"}`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Inscription et langue */}
                    <div className="flex space-x-2">
                        <p className="hidden lg:block lg:bg-[#ffffff] rounded-md text-maintso cursor-pointer text-[15px] px-5 pt-1">Se connecter</p>
                        <Langue />

                        {/* open nav et mode sombre */}
                        <div className="flex">
                            <button
                                onClick={toggleTheme}
                                className="text-maintso bg-[#fafafa] py-[1vh] px-[1.5vh] transition-transform duration-500 lg:rounded-md rounded-md mr-[1vh] md:py-[0.8vh] md:px-[1vh] dark:text-[#fafafa] dark:bg-mainty lg:dark:bg-[#fafafa] lg:dark:text-maintso"
                                aria-label="Toggle Theme"
                            >
                                {theme === 'light' ? <FiMoon /> : <FiSun />}
                            </button>
                            <Button className="lg:hidden bg-maintso opacity-70 border-none text-white hover:bg-black transition dark:text-[#fafafa] dark:bg-mainty" icon={<RiMenu4Line />} onClick={() => setOpen(true)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Drawer for Mobile */}
            <Drawer
                title="Menu"
                placement="right"
                onClose={() => setOpen(false)}
                open={open}
                closeIcon={<span className="text-maintso text-xl dark:text-[#fafafa]">×</span>}
                rootClassName="custom-drawer"
            >
                <ul className="flex flex-col space-y-4 items-center">
                    {menuItems.map(item => (
                        <li key={item.to}>
                            <Link
                                to={item.to}
                                className="cursor-pointer text-maintso hover:border-b-2 hover:border-maintso border-dotted transition-colors hover:transition dark:text-white"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="justify-items-center mt-8">
                    <RxMagicWand className="text-[1000%] text-gray-100 dark:text-mainty" />
                </div>
            </Drawer>
        </nav>
    );
};

export default Navbar;