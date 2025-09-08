import { SiGmail } from "react-icons/si";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { Button, Input } from "antd";
import Modal from "../../component/modal/modal";

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="mt-[65%] justify-items-center relative dark:bg-maintyfond transition duration-500 md:mt-[35%] lg:mt-[20%]">
            {/* Premier div (superposé) */}
            <div className="bg-white rounded-b-xl w-[90%] mt-[-60%] p-3 z-10 absolute top-0 left-1/2 transform -translate-x-1/2 lg:mt-[-18%] lg:w-[70%] md:mt-[-32%] dark:bg-maintyfond transition duration-500">
                <div className="bg-maintso opacity-70 rounded-lg p-4 dark:bg-mainty transition duration-500">
                    <h1 className="text-center text-white font-bold lg:text-[20px]">
                        {t("contact.titre")}
                    </h1>
                    <h2 className="text-[14px] text-center text-white font-bold lg:text-[18px]">{t("contact.sous_titre")}</h2>
                    <hr className="my-2 mb-[7%] w-[50%] mx-auto lg:w-[10%] lg:mb-[2%] md:w-[20%] md:mb-[3%]" />
                    <div className="grid grid-cols-3 gap-2 lg:grid-cols-3 lg:px-[20%]">
                        <a href="https://www.facebook.com/micka.hasniaina" target="_blank" rel="noopener noreferrer">
                            <div className="flex items-center justify-center gap-2 text-[#fafafa] bg-emerald-950 px-2 py-2 rounded-full lg:py-3 dark:bg-[#434343] transition duration-500">
                                <FaFacebook className="text-[12px] mt-1 lg:text-[18px] lg:mt-0 md:text-[15px] md:mt-0" /> <span className="text-[11px] pt-1 lg:text-[14px] lg:font-semibold md:text-[12px] md:font-semibold">Facebook</span>
                            </div>
                        </a>

                        <div className="flex items-center justify-center gap-2 text-[#fafafa] bg-emerald-950 px-2 rounded-full dark:bg-[#434343] transition duration-500">
                             <a  href="https://www.linkedin.com/in/mickael-rakotomampiandry-888320312" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2"><FaLinkedin className="text-[12px] mt-1 lg:text-[18px] lg:mt-0 md:mt-0 md:text-[15px]" /> <span className="text-[11px] pt-1 lg:text-[14px] lg:font-semibold md:text-[12px] md:font-semibold">LinkedIn</span></a>
                        </div>

                         <div className="flex items-center justify-center gap-2 text-[#fafafa] bg-emerald-950 px-2 rounded-full dark:bg-[#434343] transition duration-500">
                            <a href="mailto:rakotomampiandry@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2"><SiGmail className="text-[12px] mt-1 ml-2 lg:text-[18px] lg:mt-0 md:mt-0 md:text-[15px]" /> <span className="text-[11px] pt-1 lg:text-[14px] lg:font-semibold md:text-[12px] md:font-semibold">Email</span></a>
                         </div>
                        
                        <div className="flex items-center justify-center gap-2 text-[#fafafa] bg-emerald-950 w-[320%] py-2 rounded-full lg:py-3 lg:w-[200%] lg:ml-[50%] md:w-[308%] dark:bg-[#434343] transition duration-500">
                            <a  href="https://wa.me/+261348984604" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2"><RiWhatsappFill className="text-[12px] mt-1 lg:text-[18px] lg:mt-0 md:mt-0 md:text-[15px]" /> <span className="text-[11px] pt-1 lg:text-[14px] lg:font-semibold md:text-[12px] md:font-semibold">WhatsApp</span></a>
                        </div>
                    </div>

                    <h2 className="text-[12px] text-center text-white font-bold mt-[10%] lg:text-[16px] lg:mt-[3%] md:mt-[4%]">{t("contact.newslettrer")}</h2>
                    <hr className="my-2 mb-[7%] w-[50%] mx-auto lg:w-[8%] lg:mb-[1%] md:w-[10%] md:mb-[2%]" />
                    <div className="flex lg:px-[30%] md:px-[20%]">
                        <Input className="rounded-full" placeholder="exmple@gmail.com" />
                        <Button className="bg-mena text-white rounded-full ml-1 border-none">{t("contact.envoyer")}</Button>
                    </div>
                </div>
            </div>

            {/* Deuxième div (fond) */}
            <div className="bg-maintso opacity-70 w-full z-0 relative dark:bg-mainty transition duration-500">
                <h3 className="pt-[35%] text-center text-white font-bold text-[12px] lg:pt-[7%] lg:text-[15px] md:pt-[12%]">{t("slogan")}</h3>
                <p className="px-[5%] text-center text-[10px] text-[#fafafa] lg:text-[12px]">{t("description")}</p>
                <div className="grid grid-cols-2 mt-[5%] px-[10%] space-x-4 mb-[9%] lg:grid-cols-4 lg:mt-[2%] lg:ml-[5%] lg:mb-[3%] md:grid-cols-4 md:mb-[4%]">
                    <div>
                        <h4 className="font-semibold text-white text-[12px] lg:text-[14px]">{t("metion.titre")}</h4>
                        <ul className="text-[11px] font-semibold text-[#c5c5c5] lg:text-[12px] cursor-pointer">
                            <li className="hover:underline transition duration-150">-{t("metion.editeur")}</li>
                            <li className="hover:underline transition duration-150">-{t("metion.hebergement")}</li>
                            <li className="hover:underline transition duration-150">-{t("metion.propriete")}</li>
                            <li className="hover:underline transition duration-150">-{t("metion.donnees")}</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white text-[12px] lg:text-[14px]">{t("condition.titre")}</h4>
                        <ul className="text-[11px] font-semibold text-[#c5c5c5] lg:text-[12px] cursor-pointer">
                            <li className="hover:underline transition duration-150">-{t("condition.titre")}</li>
                            <li className="hover:underline transition duration-150">-{t("condition.objet")}</li>
                            <li className="hover:underline transition duration-150">-{t("condition.acces")}</li>
                            <li className="hover:underline transition duration-150">-{t("condition.utilisation")}</li>
                            <li className="hover:underline transition duration-150">-{t("condition.fichies")}</li>
                        </ul>
                    </div>

                    <div className="mt-[15%] lg:mt-0 md:mt-0">
                        <h4 className="font-semibold text-white text-[12px] lg:text-[14px]">{t("politique.titre")}</h4>
                        <ul className="text-[11px] font-semibold text-[#c5c5c5] lg:text-[12px] cursor-pointer">
                            <li className="hover:underline transition duration-150">-{t("politique.titre")}</li>
                            <li className="hover:underline transition duration-150">-{t("politique.editeur")}</li>
                            <li className="hover:underline transition duration-150">-{t("politique.hebergement")}</li>
                            <li className="hover:underline transition duration-150">-{t("politique.propriete")}</li>
                        </ul>
                    </div>
                    <div className="mt-[15%] lg:mt-0 md:mt-0">
                        <h4 className="font-semibold text-white text-[12px] lg:text-[14px]">{t("propos.titre")}</h4>
                        <ul className="text-[11px] font-semibold text-[#c5c5c5] lg:text-[12px] cursor-pointer">
                            <li className="hover:underline transition duration-150">-{t("propos.titre")}</li>
                            <li className="hover:underline transition duration-150">-{t("propos.introduction")}</li>
                            <li className="hover:underline transition duration-150">-{t("propos.but")}</li>
                            <li className="hover:underline transition duration-150">-{t("propos.but")}</li>
                        </ul>
                    </div>
                </div>

                <div className="absolute mt-[-15%] ml-[80%] lg:mt-[-4%] lg:ml-[90%] md:mt-[-7%]">
                    <Modal/>
                </div>

                <p className="text-[8px] text-center text-white lg:pb-2 md:pb-[1%] lg:text-[10px]">magipix 2025 | la magie au service de vos pixel</p>
            </div>
        </footer>
    );
}