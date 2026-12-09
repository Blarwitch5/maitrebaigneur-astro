import "./SubmitBtn.scss";
import { useFormText } from "./FormText.tsx";

interface SubmitBtnProps {
  isSubmitting?: boolean;
}

const SubmitBtn = ({ isSubmitting = false }: SubmitBtnProps) => {
  const { t } = useFormText();
  return (
    <button
      className="btn btn__regular"
      type="submit"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
    >
      {isSubmitting ? t.submitting : t.submit}
    </button>
  );
};
export default SubmitBtn;
