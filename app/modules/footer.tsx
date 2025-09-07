import Image from "next/image";
import Link from "next/link";
import {
  FaFacebook,
  FaPinterest,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full max-w-[1250px] px-[15px] pb-[55px] mx-auto mt-8">
      <div className="w-full flex flex-col xl:flex-row items-center xl:justify-between gap-6">
        <ul className="flex items-center gap-8">
          <li>
            <Link href="#">
              <FaFacebook className="w-[22px] h-[22px] hover:text-purple-500 transition duration-400" />
            </Link>
          </li>

          <li>
            <Link href="#">
              <FaXTwitter className="w-[22px] h-[22px] hover:text-purple-500 transition duration-400" />
            </Link>
          </li>

          <li>
            <Link href="#">
              <FaInstagram className="w-[22px] h-[22px] hover:text-purple-500 transition duration-400" />
            </Link>
          </li>

          <li>
            <Link href="#">
              <FaLinkedin className="w-[22px] h-[22px] hover:text-purple-500 transition duration-400" />
            </Link>
          </li>

          <li>
            <Link href="#">
              <FaPinterest className="w-[22px] h-[22px] hover:text-purple-500 transition duration-400" />
            </Link>
          </li>
        </ul>

        <Image
          src="/logo-morena-dark.png"
          width={170}
          height={25}
          alt="footr logo"
        />

        <ul className="flex gap-4">
          <li className="font-bold group">
            <Link href="#" className="group-hover:text-purple-500 duration-400">
              SEVICES
            </Link>

            <div className="groupHoverDiv bg-purple-500 " />
          </li>

          <li className="font-bold group">
            <Link href="#" className="group-hover:text-purple-500 duration-400">
              CONTACT
            </Link>

            <div className="w-0 h-[2px] bg-purple-500 group-hover:w-full duration-400" />
          </li>

          <li className="font-bold group">
            <Link href="#" className="group-hover:text-purple-500 duration-400">
              ABOUT
            </Link>

            <div className="w-0 h-[2px] bg-purple-500 group-hover:w-full duration-400" />
          </li>
        </ul>
      </div>

      <div className="w-full h-[1px] bg-gray-300 mt-8 mb-6" />

      <div className="text-center text-[16px]">
        <p>
          © 2025 Morena by{" "}
          <Link
            target="_blank"
            href="https://themeforest.net/user/fbtemplates/portfolio"
          >
            fbtemplates
          </Link>{" "}
          | All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
