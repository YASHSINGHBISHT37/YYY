import { div } from "motion/react-client"
import React from "react"
import { Link, useLocation } from "react-router-dom"

const footerLinks = [
    {
        header: "Navigation",
        links: [
            { name: "Home", href: "/" },
            { name: "IPU Result", href: "/ipu-result" },
            { name: "Leaderboard", href: "/leaderboard" },
            { name: "Study Resources", href: "/study-resources" },
        ],
    },
    {
        header: "Support",
        links: [
            { name: "Contact", href: "/Contact" },
            { name: "About Us", href: "/About" },
            { name: "Privacy Policy", href: "/Privacy" },
            { name: "Terms of Service", href: "/Terms" },
        ],
    },
    {
        header: "Connect",
        links: [
            { name: "Email", href: "mailto:yashbisht0007@gmail.com" },
            { name: "Github", href: "https://github.com/yourusername" },
            { name: "Linkedin", href: "https://linkedin.com/in/yourusername" },
            { name: "Instagram", href: "https://instagram.com/yourusername" },
        ],
    },
]

export default function Footer() {
    return (
        <div className="relativ w-full flex flex-col justify-between p-4 fixed bottom-0 left-0 -z-1">
            <div className="border border-border-20 bg-muted-bg backdrop-blur-3xl p-4 rounded-3xl mt-20 relative">

                <div className="flex gap-2 md:gap-20 justify-around md:justify-end mb-7">
                    {footerLinks.map((item, i) => (
                        <div key={i} className="flex flex-col gap-1">
                            <h1 className="font-bold text-md md:text-2xl tracking-tight">{item.header}</h1>
                            <div className="flex flex-col text-sm tracking-tight text-muted-text md:text-xl">
                                {item.links.map((link, j) => (
                                    <Link key={j} to={link.href} className="cursor-pointer pointer-events-auto leading-5 md:leading-6">{link.name}</Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="w-full md:w-md text-left mb-6">
                    <p className="md:leading-6 tracking-tight leading-4.5 pb-6 md:pb-14 text-md  md:text-2xl">Keep in the loop with the myResult® newsletter.</p>
                    <input type="text" placeholder="Email Address" className="outline-0 capitalize border-b border-border-10 font-dot text-accent/90 w-full pb-1 pointer-events-auto font-bold md:text-lg" />
                </div>

                <div>
                    <div className="flex ">
                        <h1 className="text-[10vh] font-dot tracking-tight font-bold bg-linear-to-tr from-text via-accent to-text bg-clip-text text-transparent">myResult</h1>
                        <span className="text-4xl bg-linear-to-t from-text via-accent to-text bg-clip-text text-transparent">®</span>
                    </div>

                    <div className="flex justify-between md:justify-end gap-8 leading-4 w-full text-xs md:text-lg">
                        <div>
                            <h1 className="text-muted-text"><b className="text-text">Location:</b> Delhi, India</h1>
                            <h1>Developed with <b className="font-bold text-red-400">LOVE</b></h1>
                        </div>
                        <div>
                            <h1>© 2026 myResult</h1>
                            <h1>All rights reserved.</h1>
                        </div>
                    </div>
                </div>

            </div>
            {/* <div className="bg-transparent c1 blur-sm -z-1 bg-linear-to-t from-accent to-bg w-100 absolute -top-40 left-0 aspect-square rounded-full "></div> */}


        </div>
    )
}