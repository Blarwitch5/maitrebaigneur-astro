import { useEffect, useMemo, useRef, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import frLevels, { getLevels } from '@assets/data/levels.ts';
import SubmitBtn from './SubmitBtn.tsx';
import Notice from '@components/ui/notice/Notice.tsx';
import HoneyPot from '@components/forms/HoneyPot/HoneyPot.tsx';
import SubmissionStatusModal from '@components/forms/SubmissionStatusModal/SubmissionStatusModal.tsx';
import { emptySwimmer, makeSchemas, MAX_SWIMMERS, todayIsoDate, type Schemas } from './schema.ts';
import { fmt, languageField, useFormText } from './FormText.tsx';
import { FORMCARRY_ENDPOINTS, hasFormEndpoint, submitIfHuman } from '../../utils/formcarry.ts';

const LEVEL_SLUGS = frLevels.map((level) => level.slug);

type SwimmingSchema = ReturnType<Schemas['swimming']>;
type SwimmingInput = z.input<SwimmingSchema>;
type SwimmingOutput = z.output<SwimmingSchema>;

// Le mail FormCarry est lu tel quel, en français : libellé du niveau plutôt que son slug.
function levelLabel(slug: string) {
  return frLevels.find((level) => level.slug === slug)?.name ?? slug;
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
  const { locale, t, legalHref } = useFormText();
  const schema = useMemo(() => makeSchemas(t.errors).swimming(LEVEL_SLUGS), [t]);
  const levels = useMemo(() => getLevels(locale), [locale]);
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
    setSwimmersAnnouncement(fmt(t.added, { n: swimmerCount + 1 }));
  };

  const handleRemoveSwimmer = (index: number) => {
    removeSwimmer(index);
    const remaining = swimmerCount - 1;
    setSwimmersAnnouncement(
      fmt(remaining > 1 ? t.removedMany : t.removedOne, { n: index + 1, remaining })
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
    const status = await submitIfHuman(FORMCARRY_ENDPOINTS.SWIMMING, {
      ...payload,
      ...languageField(locale),
    });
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
    return levels.find((l) => l.slug === slug) ?? null;
  };

  if (!hasFormEndpoint('SWIMMING')) {
    return (
      <div className="error-message">
        <p>{t.missingEndpoint}</p>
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
          <legend id="swimming-lessons-legend">{t.swimLegend}</legend>

          <div className={`form__field col-100 ${errors.name ? 'error' : ''}`}>
            <label htmlFor="name">
              {t.parentName} <span className="required">*</span>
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
              {t.children} <span className="required">*</span>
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
            <small id="firstName-hint">{t.childrenHint}</small>
            {errors?.firstName?.message && (
              <p id="firstName-error" className="error-message" role="alert">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.tel ? 'error' : ''}`}>
            <label htmlFor="tel">
              {t.tel} <span className="required">*</span>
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
            <small id="tel-hint">{t.telHint}</small>
            {errors?.tel?.message && (
              <p id="tel-error" className="error-message" role="alert">
                {errors.tel.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.email ? 'error' : ''}`}>
            <label htmlFor="email">
              {t.email} <span className="required">*</span>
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
              {t.address} <span className="required">*</span>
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
              {t.zipCode} <span className="required">*</span>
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
            <small id="zipCode-hint">{t.zipHint}</small>
            {errors?.zipCode?.message && (
              <p id="zipCode-error" className="error-message" role="alert">
                {errors.zipCode.message}
              </p>
            )}
          </div>

          <div className={`form__field ${errors.city ? 'error' : ''}`}>
            <label htmlFor="city">
              {t.city} <span className="required">*</span>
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
              {t.dispo}<span className="required">*</span>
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
            <small id="dispo-hint">{t.dispoHint}</small>
            {errors?.dispo?.message && (
              <p id="dispo-error" className="error-message" role="alert">
                {errors.dispo.message}
              </p>
            )}
          </div>
          <Notice
            className="col-100"
            type="info"
            message={t.notice}
          />
          <p id="swimmers-heading" className="swimmers-heading col-100">
            {t.swimmersHeading} <span>{fmt(t.swimmersMax, { max: MAX_SWIMMERS })}</span>
          </p>
          <div className="col-100 swimmers" role="group" aria-labelledby="swimmers-heading">
            {swimmerFields.map((field, index) => (
              <fieldset className="fieldgroup" key={field.id}>
                <legend className="fieldgroup__title">{fmt(t.swimmer, { n: index + 1 })}</legend>
                {swimmerCount > 1 && (
                  <button
                    type="button"
                    className="fieldgroup__remove"
                    onClick={() => handleRemoveSwimmer(index)}
                    aria-label={fmt(t.removeLabel, { n: index + 1 })}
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
                    <span>{t.remove}</span>
                  </button>
                )}
                <div className="fieldgroup__fields">
                  <div className={`form__field ${errors?.swimmers?.[index]?.name ? 'error' : ''}`}>
                    <label htmlFor={`swimmers.${index}.name`}>
                      {t.swimmerName} <span className="required">*</span>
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
                      {t.dob} <span className="required">*</span>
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
                      {t.level} <span className="required">*</span>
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
                      <option value="">{t.selectLevel}</option>
                      {levels.map((level) => (
                        <option key={level.slug} value={level.slug}>
                          {level.alias ? `${level.name} (${level.alias})` : level.name}
                        </option>
                      ))}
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
                            <span>{t.levelHelp}</span>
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
                            <p>
                              {t.quoteOpen}
                              {info.quote}
                              {t.quoteClose}
                            </p>
                          ) : (
                            info.desc && <p dangerouslySetInnerHTML={{ __html: info.desc }} />
                          )}
                          {'note' in info && info.note && <p>{info.note.text}</p>}
                          <span className="level-detail__label">{t.levelMatches}</span>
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
                {t.addSwimmer}
              </button>
            ) : (
              <p className="swimmers__limit">{fmt(t.limit, { max: MAX_SWIMMERS })}</p>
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
                {t.rgpdText}{' '}
                <a href={legalHref}>{t.rgpdLink}</a>.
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
