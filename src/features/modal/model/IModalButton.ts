import type { ButtonTypes } from "../../site_button/SiteButton";

export default interface IModalButton {
    title: string;
    type?: ButtonTypes;
    action?: () => void;
}
