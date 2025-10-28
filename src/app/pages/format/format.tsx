import { useTranslation } from "react-i18next";
import Navbar from "../../component/navbar/navbar";
import { useRef, useState } from "react";
import { HiDownload, HiOutlinePhotograph, HiOutlineShare } from "react-icons/hi";
import { Button } from "antd";
import { MdOutlineDeleteOutline, MdOutlineDesignServices, MdOutlineSlowMotionVideo } from "react-icons/md";
import Resultat from "../../component/resultat/resultat";
import { BsLightbulb } from "react-icons/bs";
import { CgOptions, CgTime } from "react-icons/cg";
import Employe from "../../component/employe/employe";
import Footer from "../../component/footer/footer";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { backendFormat, DownloadFormat, inpute } from "../../logique/format/logiqueFormatImage";
import ModalCompression, { ModalCompression2 } from "../../component/modal/modalCompression";
import { ModalFormat } from "../../component/modal/modalFormat";
import { Spiner } from "../../component/spiner/spiner";
import { AlertInfo, MessageInfo, showToast } from "../../component/message/message";

interface ImageInfo {
    url: string | null;
    type: string;
    taille: string;
}

export default function Format() {
    /* état de l’onglet actif : "single" ou "multiple"*/
    const [activeTab, setActiveTab] = useState<"single" | "multiple">("single");

    const [files, setFiles] = useState<File[] | null>(null);
    const [results, setResults] = useState<(string | null)[]>([]);
    const [previews, setPreviews] = useState<string[] | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [infos, setInfos] = useState<{ type: string; taille: string }[]>([]);
    const [resultas, setResultas] = useState<ImageInfo[]>([]);
    const [progress, setProgress] = useState(0);
    const [showImage, setShowImage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [targetFormat, setTargetFormat] = useState<string>("jpeg");

    // Modal
    const [ouvert, setOuvert] = useState(false)
    const [mivoha, setMivoha] = useState(false)
    const mihidy = () => { setMivoha(false) }
    const ferme = () => { setOuvert(false) }
    const [ouvert2, setOuvert2] = useState(false)
    const ferme2 = () => { setOuvert2(false) }
    const [ouvertM, setOuvertM] = useState(false)
    const fermeM = () => { setOuvertM(false) }
    const [selectedImage, setSelectedImage] = useState<{
        url: string;
        type: string;
        taille: string;
    } | null>(null);

    //Transaction
    const { t } = useTranslation();

    // next et preuve
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentIndexR, setCurrentIndexR] = useState(0);

    const handlePrev = () => {
        if (!previews) return;
        setCurrentIndex((prev) => (prev === 0 ? previews.length - 1 : prev - 1));
    };

    const handleNext = () => {
        if (!previews) return;
        setCurrentIndex((prev) => (prev === previews.length - 1 ? 0 : prev + 1));
    };

    const handlePrevR = () => {
        if (!resultas) return;
        setCurrentIndexR((prev) => (prev === 0 ? resultas.length - 1 : prev - 1))
    }

    const handleNextR = () => {
        if (!resultas) return;
        setCurrentIndexR((prev) => (prev === resultas.length - 1 ? 0 : prev + 1));
    };

    // SWEET ALERTE
    const { showAlert } = AlertInfo({
        title: `<p className="text-[6px]">Information sur le resultat</p>`,
        text: "L’image a été convertie en HEIF, prête à être téléchargée ou partagée, mais non affichable sur le navigateur.",
        icon: "info",
    });

    // Tosaty
    const handleSuccess = () => {
        showToast("L’image a été convertie en HEIF, prête à être téléchargée ou partagée, mais non affichable sur le navigateur !", "info");
    };

    // Message personnaliser

    // Imput image
    const handleButtonClick = () => fileInputRef.current?.click();
    const { handleFileChange } = inpute({
        setFiles,
        setResults,
        setPreviews,
        setInfos: (infosArray) => {
            const infosAvecTypeCourt = infosArray.map(info => ({
                type: info.type.split("/")[1] || "",
                taille: info.taille,
            }));
            setInfos(infosAvecTypeCourt);
        },
        setMivoha
    });

    // Traitement backend
    const { handleFormat } = backendFormat({
        files,
        setResultas,
        targetFormat,
        setProgress,
        setShowImage,
        setLoading,
        setOuvertM
    })

    // telechargement
    const { handleDownload } = DownloadFormat(resultas as any);

    return (
        <div className=" dark:bg-maintyfond transition duration-500">
            <header id="header" className="pb-[10%] lg:pb-[5%]">
                <Navbar />
            </header>

            <section id="debut" className="px-[5%]">
                <img src="../images/conversion/converter.jpg" alt="fond conversion du format" className="mt-[5vh] rounded-lg lg:w-[35%] lg:h-[50vh] mx-auto md:w-[60%]" />
                <h1 className="text-[14px] text-center px-[5%] font-bold text-maintso opacity-70 mt-[4%] lg:mt-[1%] lg:text-[16px] md:mt-[2%] dark:text-white transition duration-500">{t("conversion.title")} <span className="text-mena">{t("suppression.gratuit")}</span></h1>
                <h2 className="text-[11px] text-center px-[5%] mt-[1%] opacity-70 lg:text-[12px] lg:mt-0 lg:px-[35%] md:mt-0 md:px-[25%] dark:text-[#fafafa] transition duration-500">{t("suppression.sous_titre")}</h2>
            </section>

            <section id="corps" className="mt-[5%] px-[5%] lg:mt-[2%] md:mt-[-2%]">
                {/* Onglets */}
                <div className="flex justify-center space-x-[2%] mb-6 transition duration-300 mt-[4vh] opacity-70">
                    <button
                        className={`pb-2 ${activeTab === "single"
                            ? "text-mena border-b-2 border-mena font-bold transition duration-300 text-[12px] lg:text-[15px]"
                            : "text-black opacity-65 font-bold hover:text-gray-700 transition duration-300 text-[12px] lg:text-[15px] dark:text-white "
                            }`}
                        onClick={() => setActiveTab("single")}
                    >
                        {t("suppression.images")}
                    </button>

                    <div className="text-black opacity-40 dark:text-white transition duration-500">|</div>

                    <button
                        className={`pb-2 ${activeTab === "multiple"
                            ? "text-mena font-bold border-b-2 border-red-500 text-[12px] lg:text-[15px]"
                            : "text-black opacity-65 hover:text-gray-700 font-bold text-[12px] lg:text-[15px] dark:text-white"
                            }`}
                        onClick={() => setActiveTab("multiple")}
                    >
                        {t("suppression.videos")}
                    </button>
                </div>

                {/* Contenu selon l’onglet */}
                {activeTab === "single" && (
                    <>
                        <div className="flex space-x-1 md:space-x-3">
                            <div className="w-full h-full">
                                <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[48%] md:w-[80%] md:ml-[20%] dark:bg-mainty transition duration-500">
                                    {previews && previews.length > 0 ? (
                                        <>
                                            {/* Image courante */}
                                            <img
                                                src={previews[currentIndex]}
                                                alt={`Aperçu ${currentIndex + 1}`}
                                                className="object-contain w-full h-[20vh] lg:h-[32vh] transition-all duration-500 cursor-pointer"
                                                onClick={() => {
                                                    {
                                                        setOuvert(true)
                                                    };
                                                    setSelectedImage({
                                                        url: previews[currentIndex],
                                                        type: infos[currentIndex]?.type || "",
                                                        taille: infos[currentIndex]?.taille || "",
                                                    });
                                                }
                                                }
                                            />

                                            {/* Flèche gauche */}
                                            {previews.length > 1 && (
                                                <button
                                                    onClick={handlePrev}
                                                    className="absolute left-[7%] text-white bg-black/40 rounded-full p-1 hover:bg-black/70 md:left-[15%] md:p-2 lg:left-[27%] transition duration-150"
                                                >
                                                    <FaChevronLeft className="text-[8px] md:text-[10px]" />
                                                </button>
                                            )}

                                            {/* Flèche droite */}
                                            {previews.length > 1 && (
                                                <button
                                                    onClick={handleNext}
                                                    className="absolute right-[50%] text-white bg-black/40 rounded-full p-1 hover:bg-black/70 md:right-[52%] md:p-2 transition duration-150"
                                                >
                                                    <FaChevronRight className="text-[8px] md:text-[10px]" />
                                                </button>
                                            )}
                                        </>
                                    ) : (
                                        <HiOutlinePhotograph className="text-[12vh] opacity-10 lg:flex lg:flex-col dark:text-[#fafafa]" />
                                    )}
                                </div>

                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleFileChange}
                                />

                                <div className="flex space-x-1 opacity-70">
                                    <Button
                                        className="bg-maintso text-[12px] rounded-xl text-white font-semibold w-full mt-2 lg:w-[50%] lg:ml-[48%] lg:text-[14px] lg:mt-[2%] md:w-[80%] md:ml-[20%] dark:bg-black dark:border-none transition duration-500"
                                        onClick={handleButtonClick}
                                    >
                                        + {t("suppression.addImage")}
                                    </Button>
                                    <Button className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                                        <MdOutlineDeleteOutline className="" />
                                    </Button>
                                </div>
                            </div>

                            <ModalCompression
                                imgUrl={selectedImage?.url || ""}
                                ouvert={ouvert}
                                ferme={ferme}
                                type={selectedImage?.type || ""}
                                taille={selectedImage?.taille || ""}
                                titre="avant le traitement du conversion"
                            />

                            <ModalFormat
                                mivoha={mivoha}
                                mihidy={mihidy}
                                setTargetFormat={setTargetFormat}
                                onConfirm={handleFormat}
                            />

                            <div className="w-full">
                                <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[2%] md:w-[80%] dark:bg-mainty transition duration-500">
                                    {loading ? (
                                        <Spiner progress={progress} />
                                    ) : resultas && resultas.length > 0 ? (
                                        <>
                                            {/* Image courante */}
                                            <img
                                                src={resultas[currentIndexR]?.url || ""}
                                                alt={`Aperçu ${currentIndexR + 1}`}
                                                className={`object-contain w-full h-[20vh] lg:h-[32vh] cursor-pointer transition duration-500 ${showImage ? "opacity-100" : "opacity-0"
                                                    }`}
                                                onClick={() => {
                                                    setOuvert2(true);
                                                    setSelectedImage({
                                                        url: resultas[currentIndexR]?.url || "",
                                                        type: resultas[currentIndexR]?.type || "",
                                                        taille: resultas[currentIndexR]?.taille || "",
                                                    });
                                                }}
                                            />

                                            {/* Flèche gauche */}
                                            {resultas.length > 1 && (
                                                <button
                                                    onClick={handlePrevR}
                                                    className="absolute left-[7%] text-white bg-black/40 rounded-full p-1 hover:bg-black/70 md:left-[15%] md:p-2 lg:left-[52%] transition duration-150"
                                                >
                                                    <FaChevronLeft className="text-[8px] md:text-[10px]" />
                                                </button>
                                            )}

                                            {/* Flèche droite */}
                                            {resultas.length > 1 && (
                                                <button
                                                    onClick={handleNextR}
                                                    className="absolute right-[50%] text-white bg-black/40 rounded-full p-1 hover:bg-black/70 md:right-[27%] md:p-2 transition duration-150"
                                                >
                                                    <FaChevronRight className="text-[8px] md:text-[10px]" />
                                                </button>
                                            )}
                                        </>
                                    ) : (
                                        <HiOutlinePhotograph className="text-[12vh] opacity-10 lg:flex lg:flex-col dark:text-[#fafafa]" />
                                    )}
                                </div>

                                <ModalCompression2
                                    imgUrl2={selectedImage?.url || ""}
                                    ouvert2={ouvert2}
                                    ferme2={() => setOuvert2(false)}
                                    type2={selectedImage?.type || ""}
                                    taille2={selectedImage?.taille || ""}
                                    titre2="conversion"
                                    tableaux="convertie"
                                />

                                <div className="flex space-x-2 lg:ml-[2%]">
                                    <Button onClick={handleDownload} disabled={!resultas[currentIndexR]} className="mt-2 rounded-xl font-semibold text-[12px] border-1 text bg-blue-700 text-white lg:w-[42%] lg:text-[14px] lg:mt-[2%] md:w-[65%] dark:bg-mainty dark:text-white dark:border-none transition duration-500">
                                        <HiDownload className="hidden lg:block" />
                                        {t("suppression.download")}
                                    </Button>
                                    <Button onClick={()=>{setOuvertM(true)}} className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 dark:border-none">
                                        <HiOutlineShare />
                                    </Button>

                                    <MessageInfo titre="Information sur le resultat" text="L’image a été convertie en HEIF, prête à être téléchargée ou partagée, mais non affichable sur le navigateur."  ouvertM={ouvertM} fermeM={fermeM}/>
                                </div>
                            </div>
                        </div>
                    </>

                )}

                {activeTab === "multiple" && (
                    <>
                        <div className="flex space-x-1 md:space-x-3">
                            <div className="w-full h-full">
                                <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[48%] md:w-[80%] md:ml-[20%] dark:bg-mainty transition duration-500">
                                    {previews ? (
                                        <video src={"previews"} className="object-contain w-full h-[20vh] lg:h-[32vh]" />
                                    ) : (
                                        <MdOutlineSlowMotionVideo className="text-[12vh] opacity-10 dark:text-[#fafafa]" />
                                    )}
                                </div>


                                <input
                                    type="file"
                                    accept="videos/*"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleFileChange}
                                />

                                <div className="flex space-x-1 opacity-70">
                                    <Button
                                        className="bg-maintso text-[12px] rounded-xl text-white font-semibold w-full mt-2 lg:w-[50%] lg:ml-[48%] lg:text-[14px] lg:mt-[2%] md:w-[80%] md:ml-[20%] dark:bg-black dark:border-none transition duration-500"
                                        onClick={handleButtonClick}
                                    >
                                        + {t("suppression.addImage")}
                                    </Button>
                                    <Button className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                                        <MdOutlineDeleteOutline className="" />
                                    </Button>
                                </div>
                            </div>

                            <div className="w-full">
                                <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[2%] md:w-[80%] dark:bg-mainty transition duration-500">
                                    <MdOutlineSlowMotionVideo className="text-[12vh] opacity-10 dark:text-[#fafafa]" />
                                </div>

                                <div className="flex space-x-2 lg:ml-[2%]">
                                    <Button className="mt-2 rounded-xl font-semibold text-[12px] border-1 text bg-blue-700 text-white lg:w-[42%] lg:text-[14px] lg:mt-[2%] md:w-[65%] dark:bg-mainty dark:text-white dark:border-none transition duration-500">
                                        <HiDownload className="hidden lg:block" />
                                        {t("suppression.download")}
                                    </Button>
                                    <Button className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] transition duration-500 dark:bg-mainty dark:border-none dark:text-white ">
                                        <HiOutlineShare />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* Extrait d'image ou video selon l'onglet */}
                {activeTab === "single" && (
                    <div className="mt-3 lg:mt-[2%] md:mt-[5%]">
                        <p className="text-center font-bold text-[14px] dark:text-white transition duration-500 opacity-70"> {t("suppression.tryPhotos")}</p>
                        <div className="w-full justify-center  mt-2 flex space-x-1 py-1 px-1">
                            <img src="../images/compression/comp2.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'image, image 1" />
                            <img src="../images/compression/comp3.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'image, image 2" />
                            <img src="../images/compression/compression2.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'image, image 3" />
                        </div>
                    </div>
                )}

                {activeTab === "multiple" && (
                    <div className="mt-3 lg:mt-[2%] md:mt-[5%]">
                        <p className="text-center font-bold text-[14px] dark:text-white transition duration-500 opacity-70"> {t("suppression.tryVideos")}</p>
                        <div className="w-full justify-center  mt-2 flex space-x-1 py-1 px-1">
                            <img src="../images/compression/comp2.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'video, video 1" />
                            <img src="../images/compression/comp3.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'video, video 2" />
                            <img src="../images/compression/compression2.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'video, video 3" />
                        </div>
                    </div>
                )}
            </section>

            <section id="resultat" className="mt-[10%] px-[5%] lg:mt-[3%] mb-[10%] lg:mb-[3%] md:mt-[8%] md:mb-[0%]">
                <p className="text-[12px] font-bold lg:text-[14px] dark:text-white opacity-70 lg:text-center transition duration-500">{t("suppression.aboutResult")}</p>
                <div className="w-[25%] bg-maintyfond rounded-full h-[0.3vh] opacity-70 mb-[2vh] md:w-[10%] dark:bg-white lg:hidden"></div>
                <p className="text-[10px] lg:text-center lg:mt-2 lg:text-[12px] lg:px-[25%] lg:opacity-70 md:-mt-2 dark:text-[#fafafa] transition duration-500">{t("suppression.description")}</p>

                <div className="mt-[2%] grid grid-cols-2 gap-3 lg:grid-cols-4 lg:px-[15%] lg:mt-[-8%] lg:gap-3 lg:mb-[-8%] md:px-[15%] md:py-[10%] md:mt-[-5%] transition duration-500">
                    <Resultat icon={<BsLightbulb />} title={t("conversion.features.title")} description={t("conversion.features.description")} iconBg="#f2f67e" iconColor="#84880a" footerColor="#f2f67e" />
                    <Resultat icon={<CgTime />} title={t("conversion.features.title1")} description={t("conversion.features.description1")} iconBg="#94d39f" iconColor="#0e9e26" footerColor="#94d39f" />
                    <Resultat icon={<MdOutlineDesignServices />} title={t("conversion.features.title2")} description={t("conversion.features.description2")} iconBg="#959dcb" iconColor="#455ad2" footerColor="#959dcb" />
                    <Resultat icon={<CgOptions />} title={t("conversion.features.title3")} description={t("conversion.features.description3")} iconBg="#c778d2" iconColor="#8f13a0" footerColor="#c778d2" />
                </div>
            </section>

            <footer id="footer">
                <Employe />
                <Footer />
            </footer>
        </div>
    )
}