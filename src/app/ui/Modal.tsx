import type React from 'react';
import { ButtonTypes, SiteButton } from '../../features/site_button/SiteButton';
import type IModal from '../../features/modal/model/IModal';
import './Modal.css';
import { useContext } from 'react';
import AppContext from '../../features/context/model/lib/AppContext';

export default function Modal({
    modal,
    setModal,
}: {
    modal: IModal;
    setModal: React.Dispatch<React.SetStateAction<IModal | undefined>>;
}) {
    const { theme } = useContext(AppContext);

    const closeClick = () => {
        setModal(undefined);
    };

    const bgClick = () => {
        closeClick();
    };

    return (
        <div
            className="app-modal"
            onClick={bgClick}
            style={{ backgroundColor:
                 theme?.colorScheme.surfaceDim }}
        >
            <div className="app-modal-content" onClick={(e) => e.stopPropagation()}>
                <span onClick={closeClick} className="material-symbols-outlined app-modal-close">
                    close
                </span>
                {modal.title && <h2 className="app-modal-title">{modal.title}</h2>}
                <p className="app-modal-message">{modal.message}</p>
                {modal.buttons && (
                    <div className="app-modal-buttons">
                        {modal.buttons.map((btn, idx) =>
                            'title' in btn ? (
                                <SiteButton
                                    key={idx}
                                    title={btn.title}
                                    buttonType={btn.type ?? ButtonTypes.primary}
                                    action={() => {
                                        btn.action?.call(btn);
                                        closeClick();
                                    }}
                                />
                            ) : (
                                <span key={idx} onClick={closeClick}>
                                    {btn}
                                </span>
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
