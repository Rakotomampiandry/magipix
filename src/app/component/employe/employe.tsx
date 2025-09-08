import { RxMagicWand } from "react-icons/rx";
import { CgSketch } from "react-icons/cg";
import { MdOutlinePhotoCamera } from "react-icons/md";
import { SiWebflow } from "react-icons/si";
import { BiCodeAlt } from "react-icons/bi";
import { BiUser } from "react-icons/bi";
import { SiGooglemarketingplatform } from "react-icons/si";
import { MdOutlineDesignServices } from "react-icons/md";
import { useTranslation } from "react-i18next";

export default function Employe() {
    const { t } = useTranslation();

    return (
        <section className="px-[2%]">
            <div className="flex items-center justify-items-center mb-[3%] lg:mb-[1%] lg:space-x-3 lg:place-content-center md:place-content-center md:mb-[1%]">
                <hr className="w-[10%]" />
                <h3 className="text-[14px] font-bold opacity-80 text-center px-[10%] lg:text-[18px] lg:px-0 dark:text-white transition duration-500">{t("employe.titre")}</h3>
                <hr className="w-[10%]" />
            </div>

            <p className="text-[11px] opacity-80 text-center lg:text-[13px] lg:px-[20%] dark:text-[#fafafa] transition duration-500">{t("employe.description")}</p>

            <div className="px-[8%] mt-[5%] space-y-2 lg:grid lg:grid-cols-4 lg:mt-[1%] lg:gap-2 md:grid md:grid-cols-2 md:space-x-2 md:mt-[2%]">
                <div className="bg-[#fafafa] flex py-[4%] rounded-xl lg:mt-[2.5%] md:mt-[2.5%] md:ml-[2%] dark:bg-[#434343] dark:text-white transition duration-500">
                    <div className="bg-slate-300 rounded-lg p-[3%] ml-3">
                        <MdOutlineDesignServices className="text-gray-500" />
                    </div>
                    <p className="ml-2 mt-[2%] text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">
                        Webdesigners
                    </p>
                </div>

                <div className="bg-[#fafafa] flex py-[4%] rounded-xl lg:mt-[2.5%] dark:bg-[#434343] dark:text-white transition duration-500">
                    <div className="bg-violet-300 rounded-lg p-[3%] ml-3">
                        <MdOutlineDesignServices className="text-violet-500" />
                    </div>
                    <p className="ml-2 mt-[2%] text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">
                        Graphistes
                    </p>
                </div>

                <div className="bg-[#fafafa] flex py-[4%] rounded-xl dark:bg-[#434343] dark:text-white transition duration-500">
                    <div className="bg-red-200 rounded-lg p-[3%] ml-3">
                        <SiGooglemarketingplatform className="text-red-500" />
                    </div>
                    <p className="ml-2 mt-[2%] text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">
                        Responsables marketing
                    </p>
                </div>

                <div className="bg-[#fafafa] flex py-[4%] rounded-xl dark:bg-[#434343] dark:text-white transition duration-500">
                    <div className="bg-green-200 rounded-lg p-[3%] ml-3">
                        <BiCodeAlt className="text-green-500" />
                    </div>
                    <p className="ml-2 mt-[2%] text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">
                        Développeurs Web
                    </p>
                </div>

                <div className="bg-[#fafafa] flex py-[4%] rounded-xl dark:bg-[#434343] dark:text-white transition duration-500">
                    <div className="bg-orange-200 rounded-lg p-[3%] ml-3">
                        <BiUser className="text-orange-500" />
                    </div>
                    <p className="ml-2 mt-[2%] text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">
                        Community managers
                    </p>
                </div>

                <div className="lg:flex space-y-2 ">
                    <div className="flex bg-[#fafafa] rounded-xl w-[100%] py-[5%] items-center mr-1 dark:bg-[#434343] dark:text-white transition duration-500">
                        <div className="bg-yellow-200 rounded-md p-2 ml-3">
                            <MdOutlinePhotoCamera className="text-yellow-500" />
                        </div>
                        <p className="ml-2 text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">Photographes</p>
                    </div>
                </div>

                <div className="lg:flex space-y-2">
                    <div className="flex bg-[#fafafa] rounded-xl w-[100%] py-[5%] items-center mr-1 dark:bg-[#434343] dark:text-white transition duration-500">
                        <div className="bg-teal-200 rounded-md p-2 ml-3">
                            <SiWebflow className="text-teal-500" />
                        </div>
                        <p className="ml-2 text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">E-commerçant</p>
                    </div>
                </div>

                <div className="lg:flex space-y-2 dark:bg-[#434343] rounded-xl">
                    <div className="flex bg-[#fafafa] rounded-xl w-[100%] py-[5%] items-center mr-1 dark:bg-[#434343] dark:text-white transition duration-500">
                        <div className="bg-blue-200 rounded-md p-2 ml-3">
                            <CgSketch className="text-blue-500" />
                        </div>
                        <p className="ml-2 text-[12px] md:text-[14px] lg:text-[14px] font-semibold opacity-75">Startups</p>
                    </div>
                </div>
            </div>

         <div className="flex flex-col items-center mt-[10%] justify-items-center lg:mt-[5%]"> 
            <RxMagicWand className="text-[250%] text-maintso opacity-70 dark:text-[#fafafa] transition duration-500 lg:text-[350%]" />
            <h1 className="text-[150%] font-bold text-maintso opacity-70 dark:text-[#fafafa] transition duration-500 lg:text-[200%]">MagiPix</h1> 
          </div>
        </section>
    )
}