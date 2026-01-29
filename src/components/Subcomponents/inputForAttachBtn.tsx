import React from "react";


class InputAttachBtn extends React.Component<{}, {}> {
    private fileInputRef: React.RefObject<HTMLInputElement | null>;
    constructor(props: {}) {
        super(props)
        this.fileInputRef = React.createRef();
    }


    handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                this.setState({ preview: ev.target?.result as string });
            };
            reader.readAsDataURL(file);
        }
    };
    render() {
        return (
            <input
                type="file"
                ref={this.fileInputRef}
                style={{ display: "none" }}
                onChange={this.handleFileChange}
            />
        )

    }
}

export default InputAttachBtn