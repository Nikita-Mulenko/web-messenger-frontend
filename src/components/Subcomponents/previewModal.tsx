import React from "react";
import ReactDOM from "react-dom";
import { sendMessage } from "../Functions";

interface PreviewModalProps {
    token: string
    apiUrl: string
    chatId: number
    managerId: number
    managerLogin: string;
    closeModal: () => void;
    isModulOpen: boolean;
    file: File | null
}


class PreviewModal extends React.Component<PreviewModalProps, {}> {
    private imputModalRef: React.RefObject<HTMLInputElement | null>;
    constructor(props: PreviewModalProps) {
        super(props)
        this.imputModalRef = React.createRef()
    }

    closeModalWindow = () => {
        this.props.closeModal()
    }


    sendPhotoFile = (as: string) => {
        if (this.props.file && this.imputModalRef.current) {
            let text = this.imputModalRef.current.value
                ? this.imputModalRef.current.value
                : (as == "photo"
                    ? "*photo*"
                    : "*file*")
            let file = this.props.file;
            if (file && file.type.startsWith("image/")) {
                let reader = new FileReader();
                reader.onload = async (e) => {
                    let currentBase64 = e.target?.result as string;
                    sendMessage(this.props.token,
                        this.props.apiUrl,
                        this.props.chatId,
                        this.props.managerId,
                        this.props.managerLogin,
                        text,
                        currentBase64,
                        as,

                    )
                };
                reader.readAsDataURL(file);


            }
        }
    }

    render() {
        let previewUrlImg = this.props.file
            ? URL.createObjectURL(this.props.file)
            : ''


        return (
            <div className={`modal ${this.props.isModulOpen ? 'active' : ''}`} id="previewModal">
                <div className="modal-content">
                    <div className="modal-header">
                        <div className="modal-title">Предпросмотр изображения</div>
                        <button type="button" onClick={this.closeModalWindow} className="btn-close">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <div className="modal-body">
                        <img id="previewImage" src={previewUrlImg} />
                    </div>
                    <div className="modal-footer">

                        <input type="text"
                            id="modalImageTextInput"
                            placeholder="Введите текст к изображению..."
                            ref={this.imputModalRef}
                        />

                        <button id="sendAsPhotoBtn" onClick={() => {
                            this.sendPhotoFile('photo');
                            this.props.closeModal();
                        }}>
                            Отправить как фото
                        </button>

                        <button id="sendAsFileBtn" onClick={() => {
                            this.sendPhotoFile('file');
                            this.props.closeModal();
                        }}>
                            Отправить как файл
                        </button>
                    </div>
                </div>
            </div>
        )
    }
}



export default PreviewModal