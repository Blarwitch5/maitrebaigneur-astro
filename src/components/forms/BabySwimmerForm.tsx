import data from '../../assets/data/data.json';
import { useFormText } from './FormText.tsx';

const reservationLink = data.reservationLink;

const BabySwimmerForm = () => {
  const { t } = useFormText();
  return (
    <fieldset className="form__section no-inputs" id="baby">
      <legend>{t.babyLegend}</legend>

      <p>{t.babyText}</p>
      <a
        className="btn btn__regular"
        target="_blank"
        href={reservationLink}
        rel="noopener noreferrer"
      >
        {t.bookNow}
      </a>
    </fieldset>
  );
};

export default BabySwimmerForm;
