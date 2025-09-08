import Navbar from "../../component/navbar/navbar";
import Footer from "../../component/footer/footer";
import Employe from "../../component/employe/employe";
import Qualite from "../../component/qualite/qualite";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Acceuil() {
    const { t } = useTranslation();
    
    return (
        <div className=" dark:bg-maintyfond transition duration-500">
            <header id="header" className="pb-[10%] lg:pb-[0.5%] md:pb-[4%]">
                <Navbar />
            </header>

            <section id="debut" className="mt-[6%] px-[4%] mb-[10%] lg:mb-[1%] md:mb-[7%]">
                <div className="grid grid-cols-2 space-x-2 mb-[5%] lg:grid-cols-4 lg:space-x-4 md:space-x-3">
                    {/* Suppression d'arrère plan */}
                    <div className="space-y-2">
                        <div className="">
                            <img src="../images/suppression/remove1.jpg" alt="suppression d'arrière plna" className="rounded-lg h-[30vh] lg:h-[50vh] lg:w-[100%] md:w-[100%]" />
                        </div>

                        <div className="bg-[#fafafa] rounded-lg px-[4%] lg:h-[15vh] dark:bg-mainty transition duration-500">
                            <p className="text-[10px] mb-2 pt-1 font-semibold text-center lg:text-[14px] lg:pt-3 md:text-[12px] dark:text-white transition duration-500">{t("sections.suppression.title")}</p>
                            <p className="text-[9px] text-center opacity-70 pb-2 lg:text-[12px] dark:text-[#fafafa] transition duration-500">{t("sections.suppression.short")}<span className="text-mena font-bold">Tous sont gratuit</span></p>
                        </div>
                    </div>

                    {/* Compression d'image et video */}
                    <div className="space-y-2 mb-3">
                        <div className="space-y-2">
                            <div className="bg-[#fafafa] rounded-lg px-[4%] lg:h-[15vh] dark:bg-mainty transition duration-500">
                                <p className="text-[10px] mb-2 pt-1 font-semibold text-center lg:text-[14px] lg:pt-3 md:text-[12px] dark:text-white transition duration-500">{t("sections.compression.title")}</p>
                                <p className="text-[9px] text-center opacity-70 pb-2 lg:text-[12px] dark:text-[#fafafa] transition duration-500">{t("sections.compression.short")}<span className=" text-mena font-bold">Tous sont gratuit</span></p>
                            </div>
                            <div className="h-[30vh] bg-[#fafafa] rounded-lg lg:h-[50vh] dark:bg-mainty transition duration-500">
                                <img src="../images/compression/compression4.jpg" alt="remove" className="hidden lg:block rounded-lg h-[50vh] w-full" />
                            </div>
                        </div>
                    </div>

                    {/* Conversion du format */}
                    <div className="space-y-2">
                        <div className="">
                            <img src="../images/conversion/conv1.png" alt="conversion d'image" className="lg:hidden rounded-lg h-[30vh] lg:h-[50vh] md:w-[100%]" />
                            <img src="../images/conversion/converter2.jpg" alt="conversion d'image" className="hidden lg:block rounded-lg h-[30vh] lg:h-[50vh] md:w-[100%]" />
                        </div>

                        <div className="bg-[#fafafa] rounded-lg px-[4%] lg:h-[15vh] dark:bg-mainty transition duration-500">
                            <p className="text-[10px] mb-2 pt-1 font-semibold text-center lg:text-[14px] lg:pt-3 md:text-[12px] dark:text-white transition duration-500">{t("sections.conversion.title")}</p>
                            <p className="text-[9px] text-center opacity-70 pb-2 lg:text-[12px] dark:text-[#fafafa] transition duration-500">{t("sections.conversion.short")}<span className="  text-mena font-bold">Tous sont gratuit</span></p>
                        </div>
                    </div>

                    {/* Optimisation web */}
                    <div className="space-y-2">
                        <div className="space-y-2">
                            <div className="bg-[#fafafa] rounded-lg px-[4%] lg:h-[15vh] dark:bg-mainty transition duration-500">
                                <p className="text-[10px] mb-2 pt-1 font-semibold text-center lg:text-[14px] lg:pt-3 md:text-[12px] dark:text-white transition duration-500">{t("sections.optimisation.title")}</p>
                                <p className="text-[9px] text-center opacity-70 pb-2 lg:text-[12px] dark:text-[#fafafa] transition duration-500">{t("sections.optimisation.short")}<span className=" text-mena font-bold">Tous sont gratuit</span></p>
                            </div>
                            <div className="h-[30vh] bg-[#fafafa] rounded-lg lg:h-[50vh] dark:bg-mainty transition duration-500">
                                {/* <img src="../images/compression/comp.png" alt="remove" className="rounded-lg h-[30vh]" /> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="corps" className="px-[5%] mb-[10%] lg:mb-[5%]">
                {/* Suppression d'arrière plan */}
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="lg:px-[3%]">
                        <p className="text-[12px] font-bold lg:text-[14px] dark:text-white">{t("sections.suppression.title")}</p>
                        <div className="w-[25%] bg-maintyfond rounded-full h-[0.3vh] opacity-70 mb-[2vh] md:w-[10%] dark:bg-white"></div>

                        <p className="text-[11px] text-justify opacity-75 lg:px-[3%] lg:text-[12px] dark:text-[#fafafa]"> {t("sections.suppression.long")}</p>

                        <Qualite label1="Performance" label2="Clarté" lable3="Optimisation" />

                        <div className="hidden lg:block border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] hover:border-red-400 transition duration-400 cursor-pointer dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/suppression">
                              <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                        </div>
                    </div>

                    <div>
                        <img src="../images/suppression/remove3.jpg" alt="suppression d'arriere plan 2" className="mt-[3%] lg:h-[42%] lg:hidden" />
                        <img src="../images/suppression/remove5.jpg" alt="suppression d'arrière plan 3" className="hidden lg:block mt-[3%] lg:h-[77%] w-[100%]" />
                        <div className="border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] md:w-[94%]  lg:hidden dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/suppression">
                              <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Compression image video */}
                <div className="grid grid-cols-1 lg:grid-cols-2 mt-[10%] lg:mt-[2%]">
                    <div className="order-1 lg:order-2 lg:px-[3%]">
                        <div className="ml-[48%] lg:ml-[64vh] md:ml-[75%]">
                            <p className="text-[12px] font-bold lg:text-[14px] dark:text-white">{t("sections.compression.title")}</p>
                            <div className="w-[45%] bg-maintyfond rounded-full h-[0.3vh] opacity-70 mb-[2vh] ml-[53%] dark:bg-white"></div>
                        </div>

                        <p className="text-[11px] text-justify opacity-75 dark:text-[#fafafa]"> {t("sections.compression.long")}</p>
                        <Qualite label1="Performance" label2="Légèreté" lable3="Qualité" />
                        <div className="hidden lg:block border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] hover:border-red-400 transition duration-400 cursor-pointer dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/compression">
                              <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                        </div>
                    </div>

                    <div className="order-2 lg:order-1">
                        <img src="../images/compression/remove.png" alt="compression d'image 1" className="mt-[3%] lg:h-[40%] lg:hidden" />
                        <img src="../images/compression/comp6.png" alt="compression d'image 2" className="hidden lg:block h-[100%] w-[100%]" />
                        <div className="border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] lg:hidden dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/compression">
                              <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Conversion du format */}
                <div className="grid grid-cols-1 lg:grid-cols-2 mt-[10%] lg:mt-[3%]">
                    <div className="lg:px-[3%]">
                        <p className="text-[12px] font-bold lg:text-[14px] dark:text-white">{t("sections.conversion.title")}</p>
                        <div className="w-[25%] bg-maintyfond rounded-full h-[0.3vh] opacity-70 mb-[2vh] lg:w-[15%] md:w-[10%] dark:bg-white"></div>
                        <p className="text-[11px] text-justify opacity-75 lg:text-[12px] dark:text-[#fafafa]">{t("sections.conversion.long")}</p>
                        <Qualite label1="Compatibilité" label2="Flexibilité" lable3="Capacité" />
                        <div className="hidden lg:block border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] hover:border-red-400 transition duration-400 cursor-pointer dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/format">
                              <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                        </div>
                    </div>

                    <div>
                        <img src="../images/conversion/compress.jpg" alt="conversion du format d'image 1" className="mt-[3%]" />
                        <div className="border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] lg:hidden dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/format">
                              <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Optimisation du web */}
                <div className="grid grid-cols-1 lg:grid-cols-2 mt-[10%] lg:mt-[3%]">
                    <div className="order-1 lg:order-2 lg:px-[3%]">
                        <div className="ml-[65%] lg:ml-[79%] md:ml-[84%]">
                            <p className="text-[12px] font-bold lg:text-[14px] dark:text-white">{t("sections.optimisation.title")}</p>
                            <div className="w-[45%] bg-maintyfond rounded-full h-[0.3vh] opacity-70 mb-[2vh] ml-[50%] dark:bg-white"></div>
                        </div>

                        <p className="text-[11px] text-justify opacity-75 lg:text-[12px] dark:text-[#fafafa]">{t("sections.optimisation.long")}</p>
                        <Qualite label1="Responsive" label2="Automatique" lable3="Efficace" />
                        <div className="hidden lg:block border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] hover:border-red-400 transition duration-400 cursor-pointer dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="/web">
                                <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                            
                        </div>
                    </div>

                    <div className="order-2 lg:order-1">
                        <img src="../images/web/web.jpg" alt="optimisation d'image pour web" className="mt-[3%] lg:hidden" />
                        <div className="hidden lg:block w-[100%] h-[100%] bg-[#fafafa] dark:bg-mainty"></div>
                        <div className="border-2 rounded-full border-black text-center py-[2%] opacity-75 mt-[2%] lg:hidden dark:text-white dark:border-white dark:hover:border-mena">
                            <Link to="web">
                                <p className="text-[13px]">{t("cta")}</p>
                            </Link>
                            
                        </div>
                    </div>
                </div>
            </section>

            <footer id="footer">
                <Employe />
                <Footer />
            </footer>
        </div>
    )
}