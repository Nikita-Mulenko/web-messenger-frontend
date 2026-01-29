import React, { Component } from "react";
import SampleItems from "./sampleItem";





interface TemplatesPanelProps {
    apiUrl: string;
    token: string;
    samples: string[]
    getAllSample: () => void
    handleSampleClick: (sample: string) => void



}

interface TemplatesPanelState {
    isPanelOpen: boolean;
    message: string

}

class TemplatesPanel extends React.Component<TemplatesPanelProps, TemplatesPanelState> {
    constructor(props: TemplatesPanelProps) {
        super(props)
        this.state = {
            isPanelOpen: false,
            message: "",
        }
    }

    togglePanel = () => {
        this.setState(
            prewState => ({ isPanelOpen: !prewState.isPanelOpen }), () => {
                if (this.state.isPanelOpen === true) {
                    this.props.getAllSample()
                }
            }
        );
    }

    render() {

        let panel = this.state.isPanelOpen
            ? "templates-panel templates-panel-visible"
            : "templates-panel"




        return (
            <div className={panel}>
                <div className="open-close-templates-panel" onClick={this.togglePanel}><i className="fa-solid fa-comment-dots"></i></div>
                <div id="sampleTxt" className="sampleTxt">
                    {this.props.samples.map((samp, index) => (
                        <SampleItems
                            key={index}
                            sample={samp}
                            onClick={this.props.handleSampleClick} />
                    )

                    )}




                </div>
            </div>
        )

    }

}

export default TemplatesPanel