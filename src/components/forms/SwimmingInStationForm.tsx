import type { ReactNode } from "react";

import data from '../../assets/data/data.json';
import "./Form.scss";
import { useFormText } from "./FormText.tsx";

const reservationLink = data.reservationLink;

const SwimmingInStationForm = ({ pools }: { pools?: ReactNode }) => {
  const { t, poolsHref } = useFormText();
  return (
    <fieldset className="form__section no-inputs" id="swimming-station">
      <legend>{t.stationLegend}</legend>

      <p>
        {t.stationBefore}{" "}
        <a href={poolsHref}>{t.stationLink}</a>
        {t.stationAfter}
      </p>
      <a
        className="btn btn__regular"
        target="_blank"
        href={reservationLink}
        rel="noopener noreferrer"
      >
        {t.bookNow}
      </a>
      {pools ? (
        <div className="pools">
          <h3>{t.stationPools}</h3>
          {pools}
        </div>
      ) : null}
    </fieldset>
  );
};

export default SwimmingInStationForm;
