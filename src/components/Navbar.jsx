"use client";

import { useState } from "react";
import Link from "next/link";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { navLinks } from "@/Data";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MdNotifications } from "react-icons/md";
import { HiUser } from "react-icons/hi2";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <nav className="w-full fixed top-0 left-0 z-10">
        {/*========== TOP NAV ==========*/}
        <div className="text-center border-b border-grey bg-white py-3 px-2">
            <h3 className="text-sm font-normal font-sora leading-5 tracking-[-3%] text-secondary"><span className="font-bold">Nama AI </span> rasised <span className="font-bold">30M USD</span> from Novastar Ventures, IFC, and Blckstone</h3>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 bg-white">
            <div className="flex justify-between items-center h-16">
                <div className="flex items-center gap-6">  
                    {/*========== LOGO ==========*/}
                    <Link href="/">
                        <Image src="/svgs/nama-logo.svg" width={105} height={19} alt="Nama logo" />
                    </Link>

                    {/*========== DESKTOP NAV LINKS ==========*/}
                    <ul className="hidden 2xl:flex space-x-6">
                        {navLinks.map((link) => (
                            <li className="relative group" key={link.id}>
                                <Link
                                    href={link.path}
                                    className={`font-sora text-sm transition-colors duration-300 ${
                                    isActive(link.path)
                                        ? "text-primary font-semibold"
                                        : "text-black1 font-normal hover:text-primary"
                                    }`}
                                >
                                    {link.name}
                                </Link>

                                {/* underline effect */}
                                <span
                                    className={`absolute left-0 -bottom-2 h-0.5 w-full bg-primary transform transition-transform duration-300 ease-out ${
                                    isActive(link.path)
                                        ? "scale-x-100"
                                        : "scale-x-0 group-hover:scale-x-100"
                                    }`}
                                ></span>
                            </li>
                        ))}
                    </ul>

                </div>

                {/*========== NAV RIGHT RIGHT SIDE ==========*/}
                <div className="hidden 2xl:flex items-center gap-7">

                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2">
                            <span  className="text-sm font-sora text-black1 font-semibold leading-[145%]">Trial Mode</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-primary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                            </label>
                        </div>
                        <p className="text-sm font-sora text-black1 font-semibold leading-[145%]">Upgrade Plan</p>
                    </div>
                

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <MdNotifications className="cursor-pointer text-gray-1 w-5 h-6" />
                            <span className="absolute -top-1 -right-1 w-[15px] flex items-center justify-center rounded-full h-[15px] bg-primary text-white text-[10px]">4</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center">
                            <HiUser className="text-primary" />
                            </div>
                            <span className="text-black1 font-sora font-semibold text-xs leading-[145%]">Ibrahim Lawman</span>
                        </div>
                    </div>

                    
                </div>

                {/*========== MENU BUTTON ==========*/}
                <div className="2xl:hidden">
                    <button type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-black1 focus:outline-none cursor-pointer tansition duration-300">
                    <HiOutlineMenu size={24} />
                    </button>
                </div>
            </div>
        </div>

        {/*========== MOBILE NAV LINKS ==========*/}
        <div className={`fixed inset-0 bg-grey z-40 transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-y-0" : "-translate-y-full"}`}>

            <div className="px-6 py-6 flex flex-col space-y-5 relative">
                <div className="flex justify-between items-center">
                    <Image
                        src="/svgs/nama-logo.svg"
                        width={105}
                        height={19}
                        alt="Nama logo"
                    />

                    <button className="cursor-pointer group" type="button" onClick={() => setIsOpen(false)}> 
                       <HiX className="text-black1 text-xl group-hover:rotate-90 duration-500 transition-transform"/>
                    </button>
                </div>
    
                <ul className="flex flex-col justify-center items-center space-y-4 mt-6">
                    {navLinks.map((link) => (
                        <li key={link.id} className="relative group">
                            <Link
                                href={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`block text-base font-sora transition-colors duration-300 ${
                                isActive(link.path)
                                    ? "text-primary font-semibold"
                                    : "text-black1 font-normal hover:text-primary"
                                }`}
                            >
                                {link.name}
                            </Link>

                            <span
                                className={`absolute left-0 -bottom-1 h-0.5 w-full bg-primary transform transition-transform duration-300 ease-out ${
                                isActive(link.path)
                                    ? "scale-x-100"
                                    : "scale-x-0 group-hover:scale-x-100"
                                }`}
                            ></span>
                        </li>
                    ))}
                </ul>
    
            </div>
        </div>
    </nav>
  );
};

export default Navbar;