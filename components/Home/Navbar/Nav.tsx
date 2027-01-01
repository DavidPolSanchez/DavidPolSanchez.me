"use client";
import React from "react";
import Image from "next/image";
import { NavLinks } from "@/constants/constants";
import Link from "next/link";
import { HiBars3BottomRight } from "react-icons/hi2";
import { useI18n } from "@/i18n/I18nProvider";
import LanguageSwitcher from "./LanguageSwitcher";

type Props = {
  openNav: () => void;
};

export const Nav = ({ openNav }: Props) => {
  const { dict, href } = useI18n();
  const [navBg, setNavBg] = React.useState(false);

  React.useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      if (window.scrollY < 90) setNavBg(false);
    };

    window.addEventListener("scroll", handler);

    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      className={`transition-all ${
        navBg ? "bg-[#000000d9] shadow-md " : "fixed"
      } duration-200 h-[12vh] z-10000 fixed w-full`}  
    >
        {/* On desktop a 1fr | auto | 1fr grid keeps the links exactly centred,
            whatever the width of the logo or the buttons */}
        <div className="flex items-center h-full justify-between w-[90%] mx-auto lg:grid lg:grid-cols-[1fr_auto_1fr]">
            {/*LOGO*/}
            <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center flex-col">
                <Image
                src="/images/Logo.png"
                alt="Logo de mi sitio web"
                width={30}
                height={30}
                />
            </div>
            <h1 className="text-xl hidden sm:block md:text-2xl text-white font-bold">
                DavidPolSanchez
            </h1>
            </div>
            {/* navLinks*/}
            <div className="hidden lg:flex items-center space-x-10">
            {NavLinks.map((link) => {
                return (
                <Link
                    key={link.id}
                    href={href(link.url)}
                    className="text-base hover:text-green-300 text-white font-medium transition-all duration-200"
                >
                    <p>{dict.nav[link.key]}</p>
                </Link>
                );
            })}
            </div>
            {/*Buttons*/}
            <div className="flex items-center justify-self-end space-x-4">
            <LanguageSwitcher className="hidden sm:flex" />
            {/* Burguer Menu */}
            <HiBars3BottomRight
                onClick={openNav}
                aria-label={dict.nav.openMenu}
                className="w-8 h-8 cursor-pointer text-white lg:hidden"
            />
            </div>
        </div>
    </div>
  );
};

export default Nav;
