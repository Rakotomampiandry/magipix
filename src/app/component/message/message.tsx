"use client";
import Swal from "sweetalert2";
import "react-toastify/dist/ReactToastify.css";
import { BsInfoCircle } from "react-icons/bs"; 
import { ToastContainer, toast, ToastOptions } from "react-toastify";
import { Grid, Modal } from "antd";

interface AlertInfoProps {
    title?: string;
    text?: string;
    icon?: "success" | "error" | "warning" | "info" | "question";
    confirmText?: string;
}

// SWEET ALERTE
export function AlertInfo({ title, text, icon, confirmText = "OK", }: AlertInfoProps) {
    const showAlert = () => {
        Swal.fire({
            icon,
            title,
            text,
            confirmButtonText: confirmText,
        });
    };

    return { showAlert };
}

// MESSAGE PERSONNALISE
interface message {
    titre: string;
    text: string;
    ouvertM: boolean;
    fermeM: () => void;
}


const { useBreakpoint } = Grid;

export function MessageInfo({ titre, text, ouvertM, fermeM }: message) {
    const screens = useBreakpoint();
    const modalWidth = screens.lg ? 400 : screens.sm ? 500 : "90%";

    return (
        <div>
            <Modal
                title=""
                open={ouvertM}
                onCancel={fermeM}
                footer={null}
                width={modalWidth}
            >
                <div className="rounded-md h-[30vh] mt-[10%] lg:h-[33vh] md:h-[24vh]">
                    <div className="">
                        <BsInfoCircle className="text-[60px] text-blue-300 mx-auto"/>
                    </div>
                    <p className="text-center mt-[5%] font-semibold text-[20px] opacity-70">{titre}</p>
                    <p className="text-center mt-[3%] opacity-60">{text}</p>
                </div>
            </Modal>
        </div>
    )
}

export const showToast = (message: string, type: "success" | "error" | "info" | "warning" = "info", options?: ToastOptions) => {
    const defaultOptions: ToastOptions = {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        ...options,
    };

    switch (type) {
        case "success":
            toast.success(message, defaultOptions);
            break;
        case "error":
            toast.error(message, defaultOptions);
            break;
        case "warning":
            toast.warning(message, defaultOptions);
            break;
        default:
            toast.info(message, defaultOptions);
    }
};

export const CustomToastContainer = () => <ToastContainer />;