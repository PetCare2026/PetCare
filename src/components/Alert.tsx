import iconSuccess from '../assets/icons/success.svg';
import iconClose from '../assets/icons/close.svg';
import './Alert.css';

type AlertProps = {
  title: string;
  children: string;
  onDismiss?: () => void;
};

/** PetCare/Alert (Success): role="status" para avisos no urgentes. */
export function Alert({ title, children, onDismiss }: AlertProps) {
  return (
    <div className="pc-alert" role="status">
      <img src={iconSuccess} alt="" width={24} height={24} />
      <div className="pc-alert__message">
        <p className="pc-alert__title">{title}</p>
        <p className="pc-alert__text">{children}</p>
      </div>
      {onDismiss && (
        <button type="button" className="pc-alert__dismiss" aria-label="Cerrar aviso" onClick={onDismiss}>
          <img src={iconClose} alt="" width={20} height={20} />
        </button>
      )}
    </div>
  );
}
