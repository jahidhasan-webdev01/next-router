'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();

    const navLinks = [
        {
            path: "/",
            name: "Home"
        },
        {
            path: "/about",
            name: "About"
        },
        {
            path: "/dashboard",
            name: "Dashboard"
        }
    ]
    return (
        <div className="bg-amber-100 pt-10 pb-5 px-2">
            <div className="container mx-auto flex justify-between items-end">
                <div>
                    <Link href="/">
                        <h1 className="font-bold text-3xl">NextJS</h1>
                    </Link>
                </div>
                <div>
                    <ul className="flex gap-3">
                        {
                            navLinks.map((nav, index) =>
                                <li
                                    key={index}
                                    className={`${nav.path == pathname ? "text-purple-500" : ""}  font-medium text-sm`}
                                >
                                    <Link href={nav.path}>{nav.name}</Link>
                                </li>)
                        }
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;