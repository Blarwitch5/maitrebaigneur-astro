import type { ReactNode } from "react";

import data from '../../assets/data/data.json';
import "./Form.scss";

const reservationLink = data.reservationLink;

const SwimmingInStationForm = ({ pools }: { pools?: ReactNode }) => {
  return (
    <fieldset className="form__section no-inputs" id="swimming-station">
      <legend>Cours de natation en bassin d'apprentissage</legend>

      <p>
        Pour vous inscrire aux cours de natation dans un de{" "}
        <a href="/bassins">nos bassins d'apprentissage</a>, utilisez notre
        nouveau système de réservation en ligne.
      </p>
      <a
        className="btn btn__regular"
        target="_blank"
        href={reservationLink}
        rel="noopener noreferrer"
      >
        Je réserve maintenant
      </a>
      {pools ? (
        <div className="pools">
          <h3>Nos bassins d'apprentissage</h3>
          {pools}
        </div>
      ) : null}
    </fieldset>
  );
};

export default SwimmingInStationForm;
