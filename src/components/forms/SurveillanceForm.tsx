import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMemo, useState } from 'react';

import SubmitBtn from './SubmitBtn.tsx';
import HoneyPot from '@components/forms/HoneyPot/HoneyPot.tsx';
import SubmissionStatusModal from '@components/forms/SubmissionStatusModal/SubmissionStatusModal.tsx';
import { makeSchemas, type Schemas } from './schema.ts';
import { languageField, useFormText } from './FormText.tsx';
import { FORMCARRY_ENDPOINTS, hasFormEndpoint, submitIfHuman } from '../../utils/formcarry.ts';

type SurveillanceInput = z.input<Schemas['surveillance']>;
type SurveillanceOutput = z.output<Schemas['surveillance']>;

const SurveillanceForm = () => {
  const { locale, t, legalHref } = useFormText();
  const schema = useMemo(() => makeSchemas(t.errors).surveillance, [t]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmissionSuccessful, setIsSubmissionSuccessful] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SurveillanceInput, unknown, SurveillanceOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      firstName: '',
      email: '',
      tel: '',
      info: '',
      honeypot: '',
      rgpd: false,
    },
  });

  const onSubmit = async (data: SurveillanceOutput) => {
    const status = await submitIfHuman(FORMCARRY_ENDPOINTS.EVENT, {
      ...data,
      ...languageField(locale),
    });
    setIsSubmissionSuccessful(status !== 'failed');
    if (status !== 'failed') reset();
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  if (!hasFormEndpoint('EVENT')) {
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
        aria-labelledby="surveillance-legend"
        autoComplete="on"
      >
        <fieldset className="form__section" id="events">
          <legend id="surveillance-legend">{t.eventLegend}</legend>

          <div className={`form__field ${errors.name ? 'error' : ''}`}>
            <label htmlFor="name">
              {t.name} <span className="required">*</span>
            </label>
            <input
              id="name"
              type="text"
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

          <div className={`form__field ${errors.firstName ? 'error' : ''}`}>
            <label htmlFor="firstName">
              {t.firstName} <span className="required">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              aria-required="true"
              aria-invalid={!!errors.firstName}
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              {...register('firstName')}
              autoComplete="given-name"
            />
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

          <div className={`form__field col-100 ${errors.info ? 'error' : ''}`}>
            <label htmlFor="info">
              {t.eventMessage} <span className="required">*</span>
            </label>
            <textarea
              id="info"
              rows={3}
              aria-required="true"
              aria-invalid={!!errors.info}
              aria-describedby={`info-hint${errors.info ? ' info-error' : ''}`}
              {...register('info')}
              autoComplete="off"
            />
            <small id="info-hint">{t.eventHint}</small>
            {errors?.info?.message && (
              <p id="info-error" className="error-message" role="alert">
                {errors.info.message}
              </p>
            )}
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
export default SurveillanceForm;