import type React from "react";
import type IModalButton from "./IModalButton";

export default interface IModal {
    title?: string;
    message: string;
    buttons?: Array<IModalButton | React.JSX.Element>;
}
