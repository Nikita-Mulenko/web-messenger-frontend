import React from "react";

interface SampleItemsProps {
    sample: string
    onClick: (sample: string) => void
}


class SampleItems extends React.Component<SampleItemsProps, {}> {
    render() {
        return (
            <div className="sample"
                onClick={() => this.props.onClick(this.props.sample)} >
                {this.props.sample}
            </div>
        )

    }
}
export default SampleItems