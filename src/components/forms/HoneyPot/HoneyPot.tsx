import type { UseFormRegister } from 'react-hook-form';

const HoneyPot = ({ register }: { register: UseFormRegister<any> }) => {
  return (
    <div className="visually-hidden" aria-hidden="true">
      <label htmlFor="honeypot">Ne pas remplir ce champ</label>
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