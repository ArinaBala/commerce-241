import { useContext } from "react";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";
import AppContext from "../../features/context/model/lib/AppContext";

export default function About() {
    const { showModal } = useContext(AppContext);

    const onPrimaryClick = () => {
        showModal({
            title: "Primary modal",
            message: "This is a primary modal message",
            buttons: [
                { title: "Ok", type: ButtonTypes.primary },
            ],
        });
    };

    const onSecondaryClick = () => {
        showModal({
            title: "Secondary modal",
            message: "This is a secondary modal message",
            buttons: [
                {
                    title: "Confirm",
                    type: ButtonTypes.primary,
                    action: () => console.log("Confirmed!"),
                },
                {
                    title: "Cancel",
                    type: ButtonTypes.secondary,
                },
            ],
        });
    };

  const onDangerClick = () => {
    showModal({
        title: "Mixed buttons test",
        message: "Тестирование смешанного режима: IModalButton, SiteButton и стандартные JSX-элементы.",
        buttons: [
            
            {
                title: "Confirm (IModalButton)",
                type: ButtonTypes.danger,
                action: () => console.log("IModalButton clicked"),
            },
           
            <SiteButton
                title="SiteButton"
                buttonType={ButtonTypes.primary}
                action={() => console.log("SiteButton clicked")}
            />,
         
            <button
                type="button"
                onClick={() => console.log("Native button clicked")}
                style={{ padding: "8px 14px", borderRadius: "6px", cursor: "pointer" }}
            >
                Native button
            </button>,
         
            <a
                href="#details"
                onClick={(e) => {
                    e.preventDefault();
                    console.log("Link clicked");
                }}
                style={{ alignSelf: "center", color: "maroon", textDecoration: "underline" }}
            >
                Details link
            </a>,
        ],
    });
};


    return (
        <>
            <h1>ITSTEP University</h1>
            <SiteButton action={onPrimaryClick} buttonType={ButtonTypes.primary} title="Primary" />
            <SiteButton action={onSecondaryClick} buttonType={ButtonTypes.secondary} title="Secondary" />
            <SiteButton action={onDangerClick} buttonType={ButtonTypes.danger} title="Danger" />
            <SiteButton buttonType={ButtonTypes.disabled} title="Disabled" />
        </>
    );
}
