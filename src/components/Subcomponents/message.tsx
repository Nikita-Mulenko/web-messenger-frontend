import React from "react";
interface Message {
  id: number;
  senderId: number;
  text: string;
  fromWho: string;
  datetime: string;
  chatId: number,
  photo?: string | null;
  saveAs?: "file" | null;
  login?: string;

}
interface MessageProps {
  msg: Message;
}

class RenderedMessage extends React.Component<MessageProps, {}> {


  render() {
    let messageTime = new Date(this.props.msg.datetime).toLocaleTimeString('ru-RU', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Kyiv',
    });

    let alignmentClass = this.props.msg.fromWho === 'user'
      ? 'alignment-class-left'
      : 'alignment-class-right';

    let isFile = this.props.msg.saveAs === 'file';

    let isTrueText = this.props.msg.text &&
      this.props.msg.text !== '*file*' &&
      this.props.msg.text !== '*photo*';

    let urlRegex = /\bhttps?:\/\/[^\s<>"']+/gi;
    let linkedText = (isTrueText)
      ? this.props.msg.text.replace(urlRegex, url => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`)
      : '';
    let messageClasses = `message ${this.props.msg.fromWho !== 'user'
      ? ' message-from-site'
      : ''}`;


    return (
      <div className={alignmentClass}>
        <div className={messageClasses}>
          {/* Фото */}
          {!isFile && this.props.msg.photo && (
            <img src={`https://messenger-serverts.kaprizulya.xyz/${this.props.msg.photo}`} className="chat-photo" alt="Фото" />
          )}
          {/* Текст */}
          {!isFile && isTrueText && (
            <div dangerouslySetInnerHTML={{ __html: linkedText }} />
          )}

          {/* Файл */}
          {isFile && this.props.msg.photo && (
            <div>
              <a href={`https://messenger-serverts.kaprizulya.xyz/${this.props.msg.photo}`} download className="file-message">
                <img


                  src={`https://messenger-serverts.kaprizulya.xyz/${this.props.msg.photo}`}
                  className="file-circle-pic"
                  alt="Файл"
                />
                <div className="file-name">
                  {this.props.msg.photo?.split("/").pop() || "Файл"}
                </div>
              </a>
              {isTrueText && (
                <div className="file-comment" dangerouslySetInnerHTML={{ __html: linkedText }} />
              )}
            </div>
          )}

          {/* Время */}
          <div className="messageTime">
            {this.props.msg.fromWho !== "user" ? `${this.props.msg.login} ` : ""}
            {messageTime}
          </div>
        </div>
      </div>
    );
  };

}

export default RenderedMessage