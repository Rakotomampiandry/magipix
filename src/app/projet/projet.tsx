import { BsArrowLeftShort } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";
import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import 'aos/dist/aos.css';
import AOS from 'aos';
import { Tooltip } from "antd";
import { GrTechnology } from "react-icons/gr";
import { FaGithub } from "react-icons/fa";

export default function Projet() {
    return (
        <div className="bg-black w-full min-h-screen">
            <div className="text-white pt-[2%] ml-[2%] flex">
                <Link to="/">
                    <BsArrowLeftShort className="bg-maintykely text-[180%] rounded-full" />
                </Link>
                <p className="pt-[0.5vh] ml-[2vh] font-semibold underline">Projet</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 mt-5 lg:mt-10 px-4 lg:px-[15%] lg:gap-x-4">
                <div className="bg-[#0f0f0f] w-full h-auto rounded-3xl mb-[5%] lg:h-[70%]">
                    <div className="flex justify-between py-4">
                        <p className="font-semibold text-[15px] ml-4 py-2 text-white">Mini-site e-commerce</p>
                        <div className="flex bg-maintykely mr-5 text-zinc-900 space-x-3 rounded-xl px-2">
                            <Tooltip title="Lien GitHub" placement="top">
                                <FaGithub className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3 text-white" />
                            </Tooltip>
                            <div className="h-[15px] w-[2px] bg-zinc-500 opacity-45 mt-3"></div>
                            <Tooltip title="Les technologies" placement="top">
                                <GrTechnology className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3 text-white" />
                            </Tooltip>
                        </div>
                    </div>
                    <img src="../images/Home.png" alt="webb" className="rounded-t-2xl lg:h-[60%] lg:w-full" />

                    <p className="float-left text-[15px] mt-[5%] ml-3 font-semibold lg:mt-[2%] text-white"><span className="font-semibold underline">Rôle: </span>Développeur fullstack</p>
                    <p className="mt-10 px-5 text-justify text-[12px] pb-4 pt-1 lg:mt-[6%] text-white">Développement complet d'une application e-commerce avec une interface moderne et responsive,
                        couvrant l'ensemble du cycle de développement web, du design jusqu'à la mise en production. Projet réalisé à titre personnel.
                    </p>
                </div>

                <div className="bg-[#0f0f0f] w-full h-auto rounded-3xl lg:h-[70%] text-white">
                    <div className="flex justify-between py-4">
                        <p className="font-semibold text-[15px] ml-4 py-2">Gestion de tâches</p>
                        <div className="flex bg-maintykely mr-5 text-zinc-900 space-x-3 rounded-xl px-2">
                            <Tooltip title="Lien GitHub" placement="top">
                                <FaGithub className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3 text-white" />
                            </Tooltip>
                            <div className="h-[15px] w-[2px] bg-zinc-500 opacity-45 mt-3"></div>
                            <Tooltip title="Les technologies" placement="top">
                                <GrTechnology className="cursor-pointer hover:text-neutral-500 transition mt-3 text-white" />
                            </Tooltip>
                        </div>
                    </div>
                    <img src="../images/avo.png" alt="gestion de tache" className="rounded-t-2xl lg:h-[60%] lg:w-full" />

                    <p className="float-left text-[15px] mt-[5%] ml-3 font-semibold lg:mt-[2%]"><span className="font-semibold underline">Rôle: </span>Developpeur frontend | Designer UI/UX</p>
                    <p className="mt-10 px-5 text-justify text-[12px] pb-4 pt-1 lg:mt-[6%]">Une application web de gestion des tâches destinées à organiser
                        et suivre les missions des employées. L'objectif est d'améliorer l'efficacité et le transparence du travail
                        en repartissant les tâches. Réalisé en binôme.
                    </p>
                </div>

                <div className="bg-[#0f0f0f] w-full h-auto rounded-3xl mt-[5%] lg:mt-[-32%]">
                    <div className="flex justify-between py-4 text-white">
                        <p className="font-semibold text-[15px] ml-4 py-2">Gestion de laboratoire</p>
                        <div className="flex bg-maintykely mr-5 space-x-3 rounded-xl px-2 text-white">
                            <Tooltip title="Lien GitHub" placement="top">
                                <FaGithub className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                            </Tooltip>
                            <div className="h-[15px] w-[2px] bg-zinc-500 opacity-45 mt-3"></div>
                            <Tooltip title="Les technologies" placement="top">
                                <GrTechnology className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                            </Tooltip>
                        </div>
                    </div>
                    <img src="../images/logo.png" alt="laboratoire" className="rounded-t-2xl" />

                    <p className="float-left text-[15px] mt-[5%] ml-3 font-semibold lg:mt-[3%] text-white"><span className="font-semibold underline">Rôle: </span>Developpeur fullstack | Designer UI/UX</p>
                    <p className="mt-10 px-5 text-justify text-[12px] pb-4 pt-1 lg:mt-[8%] text-white">Application web de gestion de laboratoire développée en équipe de 4,
                        pour digitaliser le CHU Tambohobe à Fianarantsoa. Elle centralise les données patients,
                        assure le suivi des analyses médicales et améliore la communication entre les acteurs du laboratoire.
                    </p>
                </div>

                <div className="bg-[#0f0f0f] text-white w-full h-auto rounded-3xl mt-[5%] lg:mt-[-32%]">
                    <div className="flex justify-between py-4">
                        <p className="font-semibold text-[15px] ml-4 py-2">Dev HUb Acces Bank</p>
                        <div className="flex bg-maintykely mr-5 text-white space-x-3 rounded-xl px-2">
                            <Tooltip title="Lien GitHub" placement="top">
                                <FaGithub className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                            </Tooltip>
                            <div className="h-[15px] w-[2px] bg-zinc-500 opacity-45 mt-3"></div>
                            <Tooltip title="Les technologies" placement="top">
                                <GrTechnology className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                            </Tooltip>
                        </div>
                    </div>

                    <img
                        src="../images/banck.png"
                        alt="bank"
                        className="block lg:hidden w-full rounded-t-2xl mb-3"
                    />

                    {/* Image pour laptop et plus (lg+) */}
                    <img
                        src="../images/bancki.png"
                        alt="bank"
                        className="hidden lg:block w-full h-[44%] mb-3 mt-[4%] rounded-t-2xl "
                    />

                    <p className="float-left text-[15px] mt-[5%] ml-3 font-semibold lg:mt-[-1px]"><span className="font-semibold underline">Rôle: </span>Developpeur frontend | Designer UI/UX</p>
                    <p className="mt-10 px-5 text-justify text-[12px] pb-4 pt-1 lg:mt-[7%]">Participation au Dev HUb d'Access Bank au sein d'une équipe de 5 personnes. Réalisation d'une soution web de gestion d'achat.
                        Projet développé dans le cadre d'un hackathon visant à digitaliser le processus d'achat en entreprise
                    </p>
                </div>
            </div>
        </div>
    )
}