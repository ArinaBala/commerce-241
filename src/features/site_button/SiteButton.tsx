import { useContext } from "react";
import type React from "react";
import AppContext from "../context/model/lib/AppContext";
import "./ui/SiteButton.css";

const ButtonTypes = {
    primary: "primary",
    secondary: "secondary",
    danger: "danger",
    disabled: "disabled",
} as const;

type ButtonTypes = typeof ButtonTypes[keyof typeof ButtonTypes];

function SiteButton(
    { buttonType, title, action, className }:
    {
        buttonType?: ButtonTypes,
        title: string,
        action?: () => void,
        className?: string
    }
) {
    const { theme } = useContext(AppContext);
    buttonType ??= ButtonTypes.primary;

    const cs = theme?.colorScheme;

    return (
        <button
            style={{
                "--btn-bg":
                    buttonType == ButtonTypes.danger ? cs?.error
                    : buttonType == ButtonTypes.secondary ? cs?.secondary
                    : buttonType == ButtonTypes.disabled ? cs?.surfaceContainerHigh
                    : cs?.primary,
                "--btn-color":
                    buttonType == ButtonTypes.danger ? cs?.onError
                    : buttonType == ButtonTypes.secondary ? cs?.onSecondary
                    : buttonType == ButtonTypes.disabled ? cs?.onSurface
                    : cs?.onPrimary,
                "--btn-hover-bg":
                    buttonType == ButtonTypes.danger ? cs?.errorContainer
                    : buttonType == ButtonTypes.secondary ? cs?.secondaryContainer
                    : buttonType == ButtonTypes.disabled ? cs?.surfaceContainerHigh
                    : cs?.primaryFixedDim,
                "--btn-hover-color":
                    buttonType == ButtonTypes.danger ? cs?.onErrorContainer
                    : buttonType == ButtonTypes.secondary ? cs?.onSecondaryContainer
                    : buttonType == ButtonTypes.disabled ? cs?.onSurface
                    : cs?.onPrimaryFixed,
            } as React.CSSProperties}
            className={`site-button site-button-${buttonType} ${className ?? ''}`}
            onClick={() => {
                if (action && buttonType != ButtonTypes.disabled) action();
            }}
        >
            {title}
        </button>
    );
}

export { ButtonTypes, SiteButton };
