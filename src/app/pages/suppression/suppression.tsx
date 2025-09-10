import { MdOutlineDeleteOutline } from "react-icons/md";
import { HiDownload } from "react-icons/hi";
import { CgOptions } from "react-icons/cg";
import { MdOutlineDesignServices } from "react-icons/md";
import { CgTime } from "react-icons/cg";
import { BsLightbulb } from "react-icons/bs";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { HiOutlinePhotograph } from "react-icons/hi";
import { HiOutlineShare } from "react-icons/hi";
import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../component/navbar/navbar";
import { Button } from "antd";
import Resultat from "../../component/resultat/resultat";
import Employe from "../../component/employe/employe";
import Footer from "../../component/footer/footer";
import { useTranslation } from "react-i18next";
import { removeBg } from "../../api/image/suppression/apiImageSuppression";
import Detail, { Detail2 } from "../../component/modal/detail";

export default function Supression() {

    const [file, setFile] = useState<File | null>(null);
    useEffect(() => {
        if (file) handleRemoveBg();
    }, [file]);

    // declaration du variable
    const [activeTab, setActiveTab] = useState<"single" | "multiple">("single");
    const [preview, setPreview] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // modal detail image
    const [open, setOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState("");
    const [ouvert, setOuvert] = useState(false)
    const [selectedImage2, setSelectedImage2] = useState("")

    //Transaction
    const { t } = useTranslation();

    //IMAGES
    const handleButtonClick = () => fileInputRef.current?.click();
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
                setResult(null); // réinitialiser l'image traitée
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    // Envoi au backend pour supprimer le fond
    const handleRemoveBg = async () => {
        if (!file) return;
        try {
            const response = await removeBg(file);
            setResult(`http://127.0.0.1:8000${response.file_path}`);
            console.log("file_path:", response.file_path);
        } catch (err) {
            console.error("Erreur suppression fond:", err);
        }
    };

    // telecharge image apres action de suppression bg
    const handleDownload = () => {
        if (!result) return;

        fetch(result)
            .then(res => res.blob())
            .then(blob => {
                const link = document.createElement("a");
                link.href = window.URL.createObjectURL(blob);
                link.download = "image_sans_fond.png";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(link.href);
            })
            .catch(err => console.error("Erreur téléchargement:", err));
    };

    //VIDEO

    return (
        <div className=" dark:bg-maintyfond transition duration-500">
            <header id="header" className="pb-[10%] lg:pb-[5%]">
                <Navbar />
            </header>

            <section id="debut" className="px-[5%]">
                <img src="../images/suppression/remove.jpg" alt="fond suppression du fond" className="mt-[5vh] rounded-lg lg:w-[40%] lg:h-[40vh] mx-auto md:w-[60%]" />
                <h1 className="text-[14px] text-center px-[5%] font-bold text-maintso opacity-70 mt-[4%] lg:mt-[1%] lg:text-[16px] md:mt-[2%] dark:text-white transition duration-500">{t("suppression.titre")} <span className="text-mena">{t("suppression.gratuit")}</span></h1>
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
                    <div className="flex space-x-1 md:space-x-3">
                        {/* Sélection image */}
                        <div className="w-full h-full">
                            <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[48%] md:w-[80%] md:ml-[20%] dark:bg-mainty transition duration-500">
                                {preview ? (
                                    <div>
                                        <img
                                            src={preview}
                                            alt="Aperçu" className="cursor-pointer object-contain w-full h-[20vh] lg:h-[32vh]"
                                            onClick={() => {
                                                setSelectedImage(preview);
                                                setOpen(true);
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <HiOutlinePhotograph className="text-[12vh] opacity-10 lg:flex lg:flex-col dark:text-[#fafafa]" />
                                )}
                            </div>

                            <input type="file" accept="image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />

                            <div className="flex space-x-1 opacity-75">
                                <Button onClick={handleButtonClick} className="bg-maintso text-[12px] rounded-xl text-white font-semibold w-full mt-2 lg:w-[50%] lg:ml-[48%] lg:text-[14px] lg:mt-[2%] md:w-[80%] md:ml-[20%] dark:bg-black dark:border-none transition duration-500">
                                    + {t("suppression.addImage")}
                                </Button>
                                <Button
                                    onClick={() => {
                                        setPreview("");
                                        setResult("")
                                        setSelectedImage("");
                                    }}
                                    className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                                    <MdOutlineDeleteOutline />
                                </Button>
                            </div>

                            {/* Modal image */}
                            <Detail
                                imageUrl={selectedImage}
                                open={open}
                                onClose={() => setOpen(false)}
                                action={handleButtonClick}
                                onPreview={result ?? selectedImage}
                                ondelete={() => {
                                    setPreview("");
                                    setResult("")
                                    setSelectedImage("");
                                }
                                }
                            />
                        </div>

                        {/* Résultat */}
                        <div className="w-full">
                            <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[2%] md:w-[80%] dark:bg-mainty transition duration-500">
                                {result ? (
                                    <div className="bg-[url('../images/autre/fonde.png')] bg-cover bg-center">
                                        <img
                                            src={result}
                                            alt="Résultat" className="object-contain w-full h-[20vh] lg:h-[32vh] cursor-pointer"
                                            onClick={() => {
                                                setSelectedImage2(result);
                                                setOuvert(true)
                                            }}
                                        />
                                    </div>

                                ) : (
                                    <HiOutlinePhotograph className="text-[12vh] opacity-10 dark:text-[#fafafa]" />
                                )}
                            </div>

                            <div className="flex space-x-1 lg:ml-[2%] opacity-75">
                                <Button onClick={handleDownload} disabled={!result} className="mt-2 rounded-xl font-semibold text-[12px] border-1 text bg-blue-700 text-white lg:w-[42%] lg:text-[14px] lg:mt-[2%] md:w-[65%] dark:bg-mainty dark:text-white dark:border-none transition duration-500">
                                    <HiDownload className="hidden lg:block" />
                                    {t("suppression.download")}
                                </Button>
                                <Button className="mt-2 rounded-xl border-maintso opacity-70 lg:mt-[2%] dark:bg-mainty dark:text-white transition duration-500 mr-2 dark:border-none">
                                    <HiOutlineShare />
                                </Button>
                            </div>

                            <Detail2
                                imageUrl2={selectedImage2}
                                ouvert={ouvert}
                                onPreview2={preview ?? selectedImage2}
                                ferme={() => setOuvert(false)}
                                save={handleDownload}
                            />
                        </div>
                    </div>
                )}

                {activeTab === "multiple" && (
                    <>
                        <div className="flex space-x-1 md:space-x-3">
                            <div className="w-full h-full">
                                <div className="bg-[#fafafa] w-full h-[20vh] rounded-xl grid place-items-center lg:h-[35vh] lg:w-[50%] lg:ml-[48%] md:w-[80%] md:ml-[20%] dark:bg-mainty transition duration-500">
                                    {preview ? (
                                        <video src={preview} className="object-contain w-full h-[20vh] lg:h-[32vh]" />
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


                                <div className="flex space-x-1">
                                    <Button
                                        className="bg-maintso text-[12px] rounded-xl text-white font-semibold w-full mt-2 lg:w-[50%] lg:ml-[48%] lg:text-[14px] lg:mt-[2%] md:w-[80%] md:ml-[20%] dark:bg-black dark:border-none transition duration-500"
                                    // onClick={handleButtonClick}
                                    >
                                        + {t("suppression.addVideo")}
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

                                <div className="flex space-x-2 ml-[2%]">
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
                        <p className="text-center font-bold text-[14px] dark:text-white transition duration-500"> {t("suppression.tryPhotos")}</p>
                        <div className="w-full justify-center  mt-2 flex space-x-1 py-1 px-1">
                            <img src="../images/compression/comp2.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'image, image 1" />
                            <img src="../images/compression/comp3.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'image, image 2" />
                            <img src="../images/compression/compression2.jpg" className="rounded-md w-[15%] h-[6vh] lg:w-[4%] lg:h-[7vh] md:w-[7%] md:h-[4vh]" alt="essaye pour l'image, image 3" />
                        </div>
                    </div>
                )}

                {activeTab === "multiple" && (
                    <div className="mt-3 lg:mt-[2%] md:mt-[5%]">
                        <p className="text-center font-bold text-[14px] dark:text-white transition duration-500"> {t("suppression.tryVideos")}</p>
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
                    <Resultat icon={<BsLightbulb />} title={t("suppression.features.title")} description={t("suppression.features.description")} iconBg="#f2f67e" iconColor="#84880a" footerColor="#f2f67e" />
                    <Resultat icon={<CgTime />} title={t("suppression.features.title1")} description={t("suppression.features.description1")} iconBg="#94d39f" iconColor="#0e9e26" footerColor="#94d39f" />
                    <Resultat icon={<MdOutlineDesignServices />} title={t("suppression.features.title2")} description={t("suppression.features.description2")} iconBg="#959dcb" iconColor="#455ad2" footerColor="#959dcb" />
                    <Resultat icon={<CgOptions />} title={t("suppression.features.title3")} description={t("suppression.features.description3")} iconBg="#c778d2" iconColor="#8f13a0" footerColor="#c778d2" />
                </div>
            </section>

            <footer id="footer">
                <Employe />
                <Footer />
            </footer>
        </div>
    )
}