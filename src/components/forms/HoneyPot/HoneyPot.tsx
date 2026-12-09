import type { UseFormRegister } from 'react-hook-form';
import { useFormText } from '../FormText.tsx';

const HoneyPot = ({ register }: { register: UseFormRegister<any> }) => {
  const { t } = useFormText();
  return (
    <div className="visually-hidden" aria-hidden="true">
      <label htmlFor="honeypot">{t.honeypot}</label>
      <input
        type="text"
        id="honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register('honeypot')}
      />
    </div>
  );
};

export default HoneyPot;