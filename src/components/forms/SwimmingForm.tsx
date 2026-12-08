import { useEffect, useRef, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import levels from '@assets/data/levels.ts';
import SubmitBtn from './SubmitBtn.tsx';
import Notice from '@components/ui/notice/Notice.tsx';
import HoneyPot from '@components/forms/HoneyPot/HoneyPot.tsx';
import SubmissionStatusModal from '@components/forms/SubmissionStatusModal/SubmissionStatusModal.tsx';
import { emptySwimmer, MAX_SWIMMERS, swimmingSchema, todayIsoDate } from './schema.ts';
import { FORMCARRY_ENDPOINTS, hasFormEndpoint, submitIfHuman } from '../../utils/formcarry.ts';

const LEVEL_SLUGS = [...levels.map((level) => level.slug), 'parent-enfant'] as const;
const schema = swimmingSchema(LEVEL_SLUGS);

type SwimmingInput = z.input<typeof schema>;
type SwimmingOutput = z.output<typeof schema>;

const PARENT_ENFANT = {
  slug: 'parent-enfant',
  name: 'Parent-enfant',
  desc: "Pour les enfants de moins de 3 ans accompagnés d'un parent. Découverte de l'eau en toute sécurité et complicité.",
  prerequisites: ['Mon enfant a moins de 3 ans', "Je souhaite accompagner mon enfant dans l'eau"],
};

// Le mail FormCarry est lu tel quel : libellé du niveau plutôt que son slug.
function levelLabel(slug: string) {
  if (slug === PARENT_ENFANT.slug) return PARENT_ENFANT.name;
  return levels.find((level) => level.slug === slug)?.name ?? slug;
}

// AAAA-MM-JJ (valeur de l'input date) → JJ/MM/AAAA.
function frenchDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-');
  return year && month && day ? `${day}/${month}/${year}` : isoDate;
}

function formatSwimmers(swimmers: { name: string; dob: string; level: string }[]) {
  return swimmers
    .map((swimmer, index) =>
      [
        `Baigneur ${index + 1}:`,
        `- Nom: ${swimmer.name}`,
        `- Date de naissance: ${frenchDate(swimmer.dob)}`,
        `- Niveau: ${levelLabel(swimmer.level)}`,
      ].join('\n')
    )
    .join('\n\n');
}

const SwimmingForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmissionSuccessful, setIsSubmissionSuccessful] = useState(false);

  const [swimmersAnnouncement, setSwimmersAnnouncement] = useState('');
  const addSwimmerRef = useRef<HTMLButtonElement>(null);
  const focusAddAfterRemove = useRef(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SwimmingInput, unknown, SwimmingOutput>({
    resolver: zodResolver(schema),
    shouldUnregister: true,
    defaultValues: {
      name: '',
      firstName: '',
      email: '',
      address: '',
      zipCode: '',
      city: '',
      tel: '',
      dispo: '',
      swimmers: [emptySwimmer],
      honeypot: '',
      rgpd: false,
    },
  });

  const {
    fields: swimmerFields,
    append: appendSwimmer,
    remove: removeSwimmer,
  } = useFieldArray({ control, name: 'swimmers' });

  const swimmerCount = swimmerFields.length;
  const canAddSwimmer = swimmerCount < MAX_SWIMMERS;
  const levelByIndex = (watch('swimmers') ?? []).map((swimmer) => swimmer?.level);

  const handleAddSwimmer = () => {
    if (!canAddSwimmer) return;
    // shouldFocus place le curseur dans le champ « Nom » de la nouvelle fiche.
    appendSwimmer(emptySwimmer, { shouldFocus: true, focusName: `swimmers.${swimmerCount}.name` });
    setSwimmersAnnouncement(`Baigneur ${swimmerCount + 1} ajouté.`);
  };

  const handleRemoveSwimmer = (index: number) => {
    removeSwimmer(index);
    const remaining = swimmerCount - 1;
    setSwimmersAnnouncement(
      `Baigneur ${index + 1} retiré. ${remaining} baigneur${remaining > 1 ? 's' : ''} restant${remaining > 1 ? 's' : ''}.`
    );
    // Le bouton retiré disparaît : le focus ira au bouton d'ajout, rendu après le retrait.
    focusAddAfterRemove.current = true;
  };

  useEffect(() => {
    if (!focusAddAfterRemove.current) return;
    focusAddAfterRemove.current = false;
    addSwimmerRef.current?.focus();
  }, [swimmerCount]);

  const onSubmit = async (data: SwimmingOutput) => {
    const payload = {
      ...data,
      numSwimmers: String(data.swimmers.length),
      swimmers: formatSwimmers(data.swimmers),
    };
    const status = await submitIfHuman(FORMCARRY_ENDPOINTS.SWIMMING, payload);
    setIsSubmissionSuccessful(status !== 'failed');
    if (status !== 'failed') {
      reset();
      setSwimmersAnnouncement('');
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const getLevelInfo = (slug: string) => {
    if (slug === 'parent-enfant') return PARENT_ENFANT;
    return levels.find((l) => l.slug === slug) ?? null;
  };

  if (!hasFormEndpoint('SWIMMING')) {
    return (
      <div className="error-message">
        <p>Configuration des endpoints FormCarry manquante. Veuillez contacter l'administrateur.</p>
      </div>
    );
  }

  return (
    <>
      <form
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="on"
        aria-labelledby="swimming-lessons-legend"
      >
        <fieldset className="form__section" id="swimming-lessons">
          <legend id="swimming-lessons-legend">Contact pour leçons de natation à domicile</legend>

          <div className={`form__field col-100 ${errors.name ? 'error' : ''}`}>
            <label htmlFor="name">
              Nom d'un parent <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              aria-required="true"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              {...register('name')}
              autoComplete="family-name"
            />
            {errors?.name?.message && (
              <p id="name-error" className="error-message" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className={`form__field col-100 ${errors.firstName ? 'error' : ''}`}>
            <label htmlFor="firstName">
              Prénom de ou des enfants <span className="required">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              aria-required="true"
              aria-invalid={!!errors.firstName}
              aria-describedby={`firstName-hint${errors.firstName ? ' firstName-error' : ''}`}
              {...register('firstName')}
              autoComplete="given-name"
            />
            <small id="firstName-hint">
              Dans le cas de plusieurs enfants, séparer les prénoms par une virgule
            </small>
            {errors?.firstName?.message && (
              <p id="firstName-error" className="error-message" role="alert">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.tel ? 'error' : ''}`}>
            <label htmlFor="tel">
              Numéro de téléphone <span className="required">*</span>
            </label>
            <input
              id="tel"
              type="tel"
              inputMode="tel"
              aria-required="true"
              aria-invalid={!!errors.tel}
              aria-describedby={`tel-hint${errors.tel ? ' tel-error' : ''}`}
              {...register('tel')}
              autoComplete="tel"
            />
            <small id="tel-hint">Exemple : 06 12 12 12 12 ou +33 6 12 12 12 12</small>
            {errors?.tel?.message && (
              <p id="tel-error" className="error-message" role="alert">
                {errors.tel.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.email ? 'error' : ''}`}>
            <label htmlFor="email">
              Adresse mail <span className="required">*</span>
            </label>
            <input
              id="email"
              type="email"
              spellCheck={false}
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
              autoComplete="email"
            />
            {errors?.email?.message && (
              <p id="email-error" className="error-message" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className={`form__field col-100 ${errors.address ? 'error' : ''}`}>
            <label htmlFor="address">
              Adresse de la piscine <span className="required">*</span>
            </label>
            <input
              id="address"
              type="text"
              aria-required="true"
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? 'address-error' : undefined}
              {...register('address')}
              autoComplete="street-address"
            />
            {errors?.address?.message && (
              <p id="address-error" className="error-message" role="alert">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.zipCode ? 'error' : ''}`}>
            <label htmlFor="zipCode">
              Code postal <span className="required">*</span>
            </label>
            <input
              id="zipCode"
              placeholder="13100"
              type="text"
              pattern="\d{5}"
              inputMode="numeric"
              maxLength={5}
              aria-required="true"
              aria-invalid={!!errors.zipCode}
              aria-describedby={`zipCode-hint${errors.zipCode ? ' zipCode-error' : ''}`}
              {...register('zipCode')}
              autoComplete="postal-code"
            />
            <small id="zipCode-hint">Intervention dans les départements 13 et 84 uniquement</small>
            {errors?.zipCode?.message && (
              <p id="zipCode-error" className="error-message" role="alert">
                {errors.zipCode.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.city ? 'error' : ''}`}>
            <label htmlFor="city">
              Ville <span className="required">*</span>
            </label>
            <input
              id="city"
              type="text"
              aria-required="true"
              aria-invalid={!!errors.city}
              aria-describedby={errors.city ? 'city-error' : undefined}
              {...register('city')}
              autoComplete="address-level2"
            />
            {errors?.city?.message && (
              <p id="city-error" className="error-message" role="alert">
                {errors.city.message}
              </p>
            )}
          </div>

          <div className={`form__field col-100 ${errors.dispo ? 'error' : ''}`}>
            <label htmlFor="dispo">
              Quand voudriez-vous réserver un cours ?<span className="required">*</span>
            </label>
            <textarea
              id="dispo"
              rows={5}
              aria-required="true"
              aria-invalid={!!errors.dispo}
              aria-describedby={`dispo-hint${errors.dispo ? ' dispo-error' : ''}`}
              {...register('dispo')}
              autoComplete="off"
            />
            <small id="dispo-hint">Veuillez nous fournir plusieurs dates et heures</small>
            {errors?.dispo?.message && (
              <p id="dispo-error" className="error-message" role="alert">
                {errors.dispo.message}
              </p>
            )}
          </div>
          <Notice
            className="col-100"
            type="info"
            message="Nous ne garantissons pas la réservation de vos créneaux mais nous
          ferons de notre mieux pour vous répondre favorablement."
          />
          <p id="swimmers-heading" className="swimmers-heading col-100">
            Baigneurs à inscrire <span>({MAX_SWIMMERS} maximum par demande)</span>
          </p>
          <div className="col-100 swimmers" role="group" aria-labelledby="swimmers-heading">
            {swimmerFields.map((field, index) => (
              <fieldset className="fieldgroup" key={field.id}>
                <legend className="fieldgroup__title">Baigneur {index + 1}</legend>
                {swimmerCount > 1 && (
                  <button
                    type="button"
                    className="fieldgroup__remove"
                    onClick={() => handleRemoveSwimmer(index)}
                    aria-label={`Retirer le baigneur ${index + 1}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                    <span>Retirer</span>
                  </button>
                )}
                <div className="fieldgroup__fields">
                  <div className={`form__field ${errors?.swimmers?.[index]?.name ? 'error' : ''}`}>
                    <label htmlFor={`swimmers.${index}.name`}>
                      Nom <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id={`swimmers.${index}.name`}
                      aria-required="true"
                      aria-invalid={!!errors?.swimmers?.[index]?.name}
                      aria-describedby={
                        errors?.swimmers?.[index]?.name ? `swimmer-${index}-name-error` : undefined
                      }
                      {...register(`swimmers.${index}.name`)}
                      autoComplete="name"
                    />
                    {errors?.swimmers?.[index]?.name && (
                      <p id={`swimmer-${index}-name-error`} className="error-message" role="alert">
                        {errors?.swimmers?.[index]?.name?.message ?? ''}
                      </p>
                    )}
                  </div>
                  <div className={`form__field ${errors?.swimmers?.[index]?.dob ? 'error' : ''}`}>
                    <label htmlFor={`swimmers.${index}.dob`}>
                      Date de naissance <span className="required">*</span>
                    </label>
                    <input
                      type="date"
                      id={`swimmers.${index}.dob`}
                      aria-required="true"
                      aria-invalid={!!errors?.swimmers?.[index]?.dob}
                      aria-describedby={
                        errors?.swimmers?.[index]?.dob ? `swimmer-${index}-dob-error` : undefined
                      }
                      max={todayIsoDate()}
                      {...register(`swimmers.${index}.dob` as const)}
                      autoComplete="bday"
                    />
                    {errors?.swimmers?.[index]?.dob && (
                      <p id={`swimmer-${index}-dob-error`} className="error-message" role="alert">
                        {errors.swimmers?.[index]?.dob?.message}
                      </p>
                    )}
                  </div>
                  <div className={`form__field ${errors?.swimmers?.[index]?.level ? 'error' : ''}`}>
                    <label htmlFor={`swimmers.${index}.level`}>
                      Niveau <span className="required">*</span>
                    </label>
                    <select
                      id={`swimmers.${index}.level`}
                      aria-required="true"
                      aria-invalid={!!errors?.swimmers?.[index]?.level}
                      aria-describedby={
                        errors?.swimmers?.[index]?.level
                          ? `swimmer-${index}-level-error`
                          : undefined
                      }
                      {...register(`swimmers.${index}.level` as const)}
                    >
                      <option value="">-- Sélectionner un niveau --</option>
                      {levels.map((level) => (
                        <option key={level.slug} value={level.slug}>
                          {level.name}
                        </option>
                      ))}
                      <option value="parent-enfant">Parent-enfant (moins de 3 ans)</option>
                    </select>
                    {errors?.swimmers?.[index]?.level && (
                      <p id={`swimmer-${index}-level-error`} className="error-message" role="alert">
                        {errors?.swimmers?.[index]?.level?.message ?? ''}
                      </p>
                    )}
                  </div>
                  {levelByIndex[index] &&
                    (() => {
                      const info = getLevelInfo(levelByIndex[index]!);
                      if (!info) return null;
                      return (
                        <details className="level-detail">
                          <summary className="level-detail__header">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 16v-4" />
                              <path d="M12 8h.01" />
                            </svg>
                            <span>Aide au choix du niveau</span>
                            <svg
                              className="level-detail__chevron"
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </summary>
                          {'quote' in info && info.quote ? (
                            <p>«&nbsp;{info.quote}&nbsp;»</p>
                          ) : (
                            info.desc && <p dangerouslySetInnerHTML={{ __html: info.desc }} />
                          )}
                          {'note' in info && info.note && <p>{info.note.text}</p>}
                          <span className="level-detail__label">Ce niveau correspond si :</span>
                          <ul className="level-detail__hints">
                            {info.prerequisites.map((hint) => (
                              <li key={hint}>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M18 6 7 17l-5-5" />
                                  <path d="m22 10-7.5 7.5L13 16" />
                                </svg>
                                {hint}
                              </li>
                            ))}
                          </ul>
                        </details>
                      );
                    })()}
                </div>
              </fieldset>
            ))}
            {canAddSwimmer ? (
              <button
                type="button"
                ref={addSwimmerRef}
                className="swimmers__add"
                onClick={handleAddSwimmer}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
                Ajouter un baigneur
              </button>
            ) : (
              <p className="swimmers__limit">
                Vous avez atteint le maximum de {MAX_SWIMMERS} baigneurs par demande.
              </p>
            )}
            <p className="visually-hidden" aria-live="polite">
              {swimmersAnnouncement}
            </p>
          </div>
        </fieldset>
        <fieldset className="form__section rgpd" id="rgpd-section">
          <div className={`form__field col-100 ${errors.rgpd ? 'error' : ''}`}>
            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                id="rgpd"
                aria-required="true"
                aria-invalid={!!errors.rgpd}
                aria-describedby={errors.rgpd ? 'rgpd-error' : undefined}
                {...register('rgpd')}
              />
              <label htmlFor="rgpd" className="rgpd-label">
                En soumettant ce formulaire, j'accepte que les informations saisies dans ce
                formulaire soient utilisées pour permettre de me recontacter. Lire les{' '}
                <a href="/mentions-legales">mentions légales</a>.
              </label>
            </div>
            {errors?.rgpd?.message && (
              <p id="rgpd-error" className="error-message" role="alert">
                {errors.rgpd.message}
              </p>
            )}
          </div>
        </fieldset>
        <HoneyPot register={register} />
        <SubmitBtn isSubmitting={isSubmitting} />
      </form>
      {isModalOpen && (
        <SubmissionStatusModal isSuccess={isSubmissionSuccessful} onClose={closeModal} />
      )}
    </>
  );
};

export default SwimmingForm;
