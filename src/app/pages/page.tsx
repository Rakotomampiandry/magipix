import { AiOutlineCheckCircle } from "react-icons/ai";
import { TbBrandTailwind } from "react-icons/tb";
import { FaFigma } from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import { TbBrandTypescript, TbCodeDots } from "react-icons/tb";
import { BiCodeAlt } from "react-icons/bi";
import { FaReact } from "react-icons/fa";
import { MdScreenshotMonitor } from "react-icons/md";
import { GrTechnology } from "react-icons/gr";
import { FaGithub } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { AiOutlineHtml5 } from "react-icons/ai";
import { IoLogoGithub, IoLogoNodejs } from "react-icons/io";
import { SiGmail, SiJavascript } from "react-icons/si";
import { TbBrandJavascript } from "react-icons/tb";
import { SiMysql } from "react-icons/si";
import { SiPostgresql } from "react-icons/si";
import { SiNestjs } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { CgFigma } from "react-icons/cg";
import { SiTailwindcss } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
"use client"
import React, { useEffect, useState } from 'react';
import 'aos/dist/aos.css';
import Navbar from "../navbar/navbar";
import Link from 'antd/es/typography/Link';
import { Tooltip } from "antd";
import { Link as Linke } from "react-router-dom";
import { DiCss3Full } from "react-icons/di";
import { DiJsBadge } from "react-icons/di";
import { BsArrowRight, BsFacebook, BsGithub, BsLinkedin } from "react-icons/bs";
import Footer from "../footer/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { RiWhatsappFill } from "react-icons/ri";

// Animation aos 
const Page = () => {
  useEffect(() => {
    AOS.init({ duration: 200, once: false });

    return () => {
      AOS.refresh();
    }
  }, []);
  return (
    <div>
      <Navbar />
      <div className="">
        {/* Section Accueil */}
        <section id="home" className="min-h-screen flex flex-col justify-between bg-black text-white px-4 py-6">
          {/* Contenu centré verticalement */}
          <div className="flex flex-col items-center justify-center flex-grow text-center">
            <h1 className="font-bold text-[32px] mb-[1vh] lg:text-[36px]">Micka Rakotomampiandry</h1>
            <h3 className="text-[20px] px-[10%] mb-[1vh] font-semibold text-zinc-200">
              Développeur Frontend & Designer UI/UX
            </h3>
            <p className="px-[10%] mt-[5px] text-[15px] text-zinc-400 lg:px-[30%]">
              Passionné par la création d’interfaces modernes, performantes et intuitives.
              Capable de m’adapter également au développement Backend selon les besoins du projet.
            </p>

            <button className="bg-zinc-200 px-6 rounded-lg font-semibold hover:bg-slate-50 transition hover:scale-100 mt-[3vh] mb-[5vh]">
              <Link href="/cv_Mickael.pdf" download>
                <p className="text-black pt-4 lg:pt-5">Télécharger mon CV</p>
              </Link>
            </button>

            <div className="flex justify-center" >
              <a href="https://www.facebook.com/micka.hasniaina" target="_blank" rel="noopener noreferrer">
                <div className="text-zinc-200 cursor-pointer text-[150%] ml-1 mr-4">
                  <BsFacebook className="hover:text-blue-500 transition" />
                </div>
              </a>

              <a href="https://wa.me/+261348984604" target="_blank" rel="noopener noreferrer">
                <div className="text-zinc-200 cursor-pointer text-[170%] mr-4">
                  <RiWhatsappFill className="hover:text-green-500 transition" />
                </div>
              </a>

              <a href="https://www.linkedin.com/in/mickael-rakotomampiandry-888320312" target="_blank" rel="noopener noreferrer">
                <div className="text-zinc-200 cursor-pointer text-[150%] mr-4">
                  <BsLinkedin className="hover:text-blue-400 transition" />
                  {/* -888320312 miampy anio chifre io re ts mande io lien io*/}
                </div>
              </a>

              <a href="mailto:rakotomampiandry@gmail.com" target="_blank" rel="noopener noreferrer">
                <div className="text-zinc-200 cursor-pointer text-[170%] mr-4">
                  <SiGmail className="hover:text-gray-100 transition" />
                </div>
              </a>

              <a href="https://github.com/rakotomampiandry" target="_blank" rel="noopener noreferrer">
                <div className="text-zinc-200 cursor-pointer text-[170%] mr-4">
                  <BsGithub className="hover:text-zinc-400 transition" />
                </div>
              </a>

            </div>
          </div>

          {/* Icône React en bas */}
          <div className="w-full flex justify-center border-t-2 border-zinc-800 overflow-hidden">
            <div className="flex space-x-6">
              {/* Affiché sur mobile seulement */}
              <div className="lg:hidden text-zinc-800 text-2xl pt-2 flex px-2 items-center border-r-2 border-zinc-800">
                <FaReact className="text-[18px] mr-1" />
                <span className="text-[15px] pr-2">React</span>
              </div>
              <div className="text-zinc-800 text-2xl pt-2 flex px-2 items-center border-r-2 border-zinc-800">
                <TbBrandNextjs className="text-[18px] mr-1" /><span className="text-[15px] pr-2">NextJs</span>
              </div>
              <div className="text-zinc-800 text-2xl pt-2 flex px-2 items-center border-r-2 border-zinc-800">
                <SiNestjs className="text-[18px] mr-1" /><span className="text-[15px]">NestJs</span>
              </div>

              {/* Tous les icônes affichés sur écran large (≥ 1024px) */}
              <div className="hidden lg:flex">
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <FaReact className="text-[18px] mr-1" /><span className="text-[15px]">React</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <TbBrandNextjs className="text-[18px] mr-1" /><span className="text-[15px]">NextJs</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <SiTailwindcss className="text-[18px] mr-1" /><span className="text-[15px]">TailwindCss</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <CgFigma className="text-[18px] mr-1" /><span className="text-[15px]">Figma</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <FaCss3 className="text-[18px] mr-1" /><span className="text-[15px]">CSS3</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <AiOutlineHtml5 className="text-[18px] mr-1" /><span className="text-[15px]">Html5</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <IoLogoGithub className="text-[18px] mr-1" /><span className="text-[15px]">GitHub</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <SiJavascript className="text-[18px] mr-1" /><span className="text-[15px]">Javascript</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <TbBrandJavascript className="text-[18px] mr-1" /><span className="text-[15px]">JSX</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <TbBrandTypescript className="text-[18px] mr-1" /><span className="text-[15px]">TypeScript</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <SiMysql className="text-[18px] mr-1" /><span className="text-[15px]">MySql</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <SiPostgresql className="text-[18px] mr-1" /><span className="text-[15px]">PostgresSql</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <FaNodeJs className="text-[18px] mr-1" /><span className="text-[15px]">NodeJs</span>
                </div>
                <div className="text-zinc-800 text-2xl pt-2 flex px-4 items-center border-r-2 border-zinc-800">
                  <TbBrandTypescript className="text-[18px] mr-1" /><span className="text-[15px]">TypeScript</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Projets */}
        <section id="projects" className="min-h-screen pt-[8vh] pb-[15%] lg:pb-[5%] lg:pt-[12vh]">
          <div>
            <div className="justify-center flex">
              <hr className="w-[10%]" />
              <h1 className="mx-4 mt-[-11px] text-[18px] font-bold">Quelques projets</h1>
              <hr className="w-[10%]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 mt-5 lg:mt-10 px-4 lg:px-[15%] lg:gap-x-4">
              <div className="bg-white w-full h-auto rounded-3xl mb-[5%] lg:h-[70%]">
                <div className="flex justify-between py-4">
                  <p className="font-semibold text-[15px] ml-4 py-2">Mini-site e-commerce</p>
                  <div className="flex bg-[#fafafa] mr-5 text-zinc-900 space-x-3 rounded-xl px-2">
                    <Tooltip title="Lien GitHub" placement="top">
                      <FaGithub className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                    </Tooltip>
                    <div className="h-[15px] w-[2px] bg-zinc-500 opacity-45 mt-3"></div>
                    <Tooltip title="Les technologies" placement="top">
                      <GrTechnology className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                    </Tooltip>
                  </div>
                </div>
                <img src="../images/Home.png" alt="webb" className="rounded-t-2xl lg:h-[60%] lg:w-full" />

                <p className="float-left text-[15px] mt-[5%] ml-3 font-semibold lg:mt-[2%]"><span className="font-semibold underline">Rôle: </span>Développeur fullstack</p>
                <p className="mt-10 px-5 text-justify text-[12px] pb-4 pt-1 lg:mt-[6%]">Développement complet d'une application e-commerce avec une interface moderne et responsive,
                  couvrant l'ensemble du cycle de développement web, du design jusqu'à la mise en production. Projet réalisé à titre personnel.
                </p>
              </div>

              <div className="bg-white w-full h-auto rounded-3xl lg:h-[70%]">
                <div className="flex justify-between py-4">
                  <p className="font-semibold text-[15px] ml-4 py-2">Gestion de tâches</p>
                  <div className="flex bg-[#fafafa] mr-5 text-zinc-900 space-x-3 rounded-xl px-2">
                    <Tooltip title="Lien GitHub" placement="top">
                      <FaGithub className="cursor-pointer hover:text-neutral-500 transition lg:mt-[2vh] mt-3" />
                    </Tooltip>
                    <div className="h-[15px] w-[2px] bg-zinc-500 opacity-45 mt-3"></div>
                    <Tooltip title="Les technologies" placement="top">
                      <GrTechnology className="cursor-pointer hover:text-neutral-500 transition mt-3" />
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

              <div className="bg-white w-full h-auto rounded-3xl mt-[5%] lg:mt-[-32%]">
                <div className="flex justify-between py-4">
                  <p className="font-semibold text-[15px] ml-4 py-2">Gestion de laboratoire</p>
                  <div className="flex bg-[#fafafa] mr-5 text-zinc-900 space-x-3 rounded-xl px-2">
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

                <p className="float-left text-[15px] mt-[5%] ml-3 font-semibold lg:mt-[3%]"><span className="font-semibold underline">Rôle: </span>Developpeur fullstack | Designer UI/UX</p>
                <p className="mt-10 px-5 text-justify text-[12px] pb-4 pt-1 lg:mt-[8%]">Application web de gestion de laboratoire développée en équipe de 4,
                  pour digitaliser le CHU Tambohobe à Fianarantsoa. Elle centralise les données patients,
                  assure le suivi des analyses médicales et améliore la communication entre les acteurs du laboratoire.
                </p>
              </div>

              <div className="bg-white w-full h-auto rounded-3xl mt-[5%] lg:mt-[-32%]">
                <div className="flex justify-between py-4">
                  <p className="font-semibold text-[15px] ml-4 py-2">Dev HUb Acces Bank</p>
                  <div className="flex bg-[#fafafa] mr-5 text-zinc-900 space-x-3 rounded-xl px-2">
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

            <Linke to="projet">
              <div className="flex items-center text-black transition float-right mt-[1%] cursor-pointer pt-3 mr-[8%] lg:mr-[15%]">
                <span className="underline">Voir plus</span>
                <BsArrowRight />
              </div>
            </Linke>
          </div>
        </section>

        {/* Section À propos */}
        <section id="about" className="min-h-screen pt-[8vh] pb-[15%] lg:pb-[5%] lg:pt-[12vh]">
          <div>
            <div className="justify-center flex">
              <hr className="w-[10%]" />
              <h1 className="mx-4 mt-[-11px] text-[18px] font-bold">A propos de moi</h1>
              <hr className="w-[10%]" />
            </div>

            <div className="grid grid-cols-1 px-[8%] mt-[5%] lg:px-[10%]">
              <div className="mb-[3vh]">
                <h1 className="font-bold">Bonjour!</h1>
                <p className="text-justify opacity-90 mb-3 lg:text-[15px] text-[14px]">
                  Développeur frontend passionné par le monde du web et les technologies modernes. Mon parcours m’a permis d’acquérir
                  une solide expérience dans la création d’interfaces utilisateurs dynamiques, responsives et accessibles.
                </p>
                <p className="text-justify mb-3  lg:text-[15px] opacity-90 text-[14px]" >
                  Bien que mon cœur de métier soit le développement frontend, je me suis également formé au backend, notamment avec NestJS, ce qui
                  me permet d’avoir une vision complète d’une application, de l’interface utilisateur jusqu’à la logique serveur.
                  Cette polyvalence me permet de m’adapter facilement à divers projets, que ce soit côté client ou côté serveur.
                </p>
                <p className="text-justify  lg:text-[15px] opacity-90 text-[14px]">
                  Attiré par l’aspect visuel et ergonomique des interfaces, je m’intéresse aussi à l’UI/UX design.
                  J’accorde une grande importance à l’expérience utilisateur, en veillant à créer des interfaces non
                  seulement fonctionnelles mais aussi esthétiques et intuitives.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-[2%]">
                <div className="h-auto bg-[#fafafa] rounded-md justify-items-center pb-[7%] lg:mt-[5%]">
                  <MdScreenshotMonitor className="bg-yellow-200 px-[2%] text-[220%] text-yellow-500 rounded-lg opacity-80 mt-[6%] mb-[1%]" />
                  <p className="font-semibold mb-[2%]">Frontend</p>
                  <p className="px-[4%] text-center text-[12px] text-zinc-600">Je développe des interfaces responsives en appliquant les principes de clean code, avec des composants réutilisables et une architecture claire.</p>
                  <div className="flex space-x-[2%] ml-[-15%] mt-[5%]">
                    <p className="flex items-center bg-zinc-200 rounded-lg px-[3%] py-[3%] text-zinc-600"><FaReact className="mr-1 text-[120%]" /><span>React</span></p>
                    <p className="flex items-center bg-zinc-200 rounded-lg px-[3%] py-[3%] text-zinc-600"><TbBrandNextjs className="mr-1 text-[120%]" /><span>NextJs</span></p>
                    <p className="flex items-center bg-zinc-200 rounded-lg px-[3%] py-[3%] text-zinc-600"><SiTailwindcss className="mr-1 text-[120%]" /><span>TailwindCss</span></p>
                  </div>
                </div>

                <div className="h-auto bg-[#fafafa] rounded-md justify-items-center pb-[7%] mt-[5%]">
                  <BiCodeAlt className="bg-slate-300 text-slate-600 px-[2%] text-[220%] rounded-lg opacity-80 mt-[6%] mb-[1%]" />
                  <p className="font-semibold mb-[2%]">Backend</p>
                  <p className="px-[4%] text-[12px] text-zinc-600 text-center">J’écris un code structuré, sécurisé et maintenable, en respectant les bonnes pratiques de développement et les principes SOLID............</p>
                  <div className="flex space-x-[2%] ml-[-15%] mt-[5%]">
                    <p className="flex items-center bg-zinc-200 rounded-lg px-[3%] py-[3%] text-zinc-600"><FaNodeJs className="mr-1 text-[120%]" /><span>NodeJs</span></p>
                    <p className="flex items-center bg-zinc-200 rounded-lg px-[3%] py-[3%] text-zinc-600"><SiNestjs className="mr-1 text-[120%]" /><span>NestJs</span></p>
                    <p className="flex items-center bg-zinc-200 rounded-lg px-[3%] py-[3%] text-zinc-600"><TbBrandTypescript className="mr-1 text-[120%]" /><span>Typescript</span></p>
                  </div>
                </div>

                <div className="h-auto bg-[#fafafa] rounded-md justify-items-center pb-[7%] mt-[5%]">
                  <MdOutlineDesignServices className="bg-green-300 text-green-800 px-[2%] text-[220%] rounded-lg opacity-80 mt-[6%] mb-[1%]" />
                  <p className="font-semibold mb-[2%]">Design UI/UX</p>
                  <p className="px-[4%] text-[12px] text-zinc-600 text-center">Je conçois des interfaces intuitives, cohérentes et modernes, avec une attention particulière à l'expérience utilisateur sur tous les supports.</p>
                  <div className="mt-[5%] bg-zinc-200 flex items-center px-[32%] rounded-lg py-[2%] text-zinc-600">
                    <CgFigma className="text-[120%]" /><span>Figma</span>
                  </div>
                </div>
              </div>

              <div className="mt-[3vh]">
                <h1 className="font-bold flex">
                  <span>Mon univers tech</span><TbCodeDots className="text-[26px] ml-1" />
                </h1>

                <div className="grid grid-cols-2 space-y-4 lg:grid-cols-7 lg:space-x-3">
                  <div className="flex text-zinc-800 text-[15px] items-center"><FaReact className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>React</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><TbBrandNextjs className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Nextjs</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><TbBrandTailwind className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Tailwind css</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><FaFigma className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Figma</span></div>

                  <div className="flex text-zinc-800 text-[15px] items-center"><IoLogoNodejs className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Node js</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><SiMysql className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>MySql</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><SiPostgresql className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>PostgreSql</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><SiNestjs className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Nestjs</span></div>

                  <div className="flex text-zinc-800 text-[15px] items-center"><TbBrandTypescript className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Typescript</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><DiJsBadge className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Jsx</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><TbBrandJavascript className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Javascript</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><BsGithub className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>GitHUb</span></div>

                  <div className="flex text-zinc-800 text-[15px] items-center"><AiOutlineHtml5 className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>Html5</span></div>
                  <div className="flex text-zinc-800 text-[15px] items-center"><DiCss3Full className="text-[30px] ml-1 mr-2 lg:text-[50px]" /><span>CSS</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Contact */}
        {/* <section id="contact" className="min-h-screen flex items-center justify-center">

        </section> */}
        <Footer />
      </div>
    </div>
  );

};

export default Page;