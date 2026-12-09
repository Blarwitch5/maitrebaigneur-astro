import { useState, useEffect, useRef } from "react";

import OptionsRadioBtn from "./OptionsRadioBtn.tsx";
import SwimmingForm from "./SwimmingForm.tsx";
import AquaversaryForm from "./AquaversaryForm.tsx";
import SurveillanceForm from "./SurveillanceForm.tsx";
import ContactForm from "./ContactForm.tsx";
import BabySwimmerForm from "./BabySwimmerForm.tsx";
import SwimminginstationForm from "./SwimmingInStationForm.tsx";

import optionsData from "../../assets/data/formOptions.json";
import { FormTextProvider, type FormLabels } from "./FormText.tsx";
import type { Locale } from "@i18n/index";

interface Option {
  option: string;
  value: string;
  slug: string;
  title: string;
  content: string;
  className: string;
  formComponent: string;
}

const STATION_SLUG = "lecons-de-natation-en-station";

const Form = ({
  stationPools,
  initialOption = "",
  locale = "fr",
  labels,
  contactPath = "/contact",
  legalHref = "/mentions-legales",
  poolsHref = "/bassins",
}: {
  stationPools?: React.ReactNode;
  initialOption?: string;
  locale?: Locale;
  labels: FormLabels;
  contactPath?: string;
  legalHref?: string;
  poolsHref?: string;
}) => {
  const t = labels;
  const knownOption = (slug: string) =>
    optionsData.some((item: Option) => item.slug === slug) ? slug : "";

  const [selectedOption, setSelectedOption] = useState(knownOption(initialOption));
  const [shouldScroll, setShouldScroll] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const readOption = () => {
    const option = new URLSearchParams(window.location.search).get("option") ?? "";
    const known = optionsData.some((item: Option) => item.slug === option);
    return known ? option : "";
  };

  useEffect(() => {
    const sync = () => setSelectedOption(readOption());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const updateURL = (slug: string) => {
    if (slug === selectedOption) return;
    window.history.pushState({ option: slug }, "", `${contactPath}?option=${slug}`);
    setSelectedOption(slug);
    setShouldScroll(true);
  };

  useEffect(() => {
    if (shouldScroll && formRef.current) {
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 50);
      setShouldScroll(false);
    }
  }, [shouldScroll, selectedOption]);

  // Define the type for renderFormComponent
  const renderFormComponent = (componentName: string): JSX.Element | null => {
    switch (componentName) {
      case "SwimminginstationForm":
        return null;
      case "BabySwimmerForm":
        return <BabySwimmerForm />;
      case "SwimmingForm":
        return <SwimmingForm />;
      case "SurveillanceForm":
        return <SurveillanceForm />;
      case "AquaversaryForm":
        return <AquaversaryForm />;
      case "ContactForm":
        return <ContactForm />;
      default:
        return null;
    }
  };

  return (
    <FormTextProvider value={{ locale, t, contactPath, legalHref, poolsHref }}>
      <fieldset className="form__group">
        <legend>{t.chooseLegend}</legend>
        <p className="form__hint">{t.chooseHint}</p>
        <div className="radio__group">
          {optionsData.map((option: Option) => (
            <div className="form__field" key={option.option}>
              <OptionsRadioBtn
                option={{ ...option, title: t.options[option.option as keyof FormLabels["options"]] ?? option.title }}
                isSelected={selectedOption === option.slug}
                onSelect={() => {
                  updateURL(option.slug);
                }}
              />
            </div>
          ))}
        </div>
      </fieldset>

      {optionsData
        .filter(
          (option: Option) =>
            selectedOption === option.slug && option.slug !== STATION_SLUG
        )
        .map((option: Option) => (
          <div key={option.slug} ref={formRef} className="form__selected">
            {renderFormComponent(option.formComponent)}
          </div>
        ))}

      <div
        hidden={selectedOption !== STATION_SLUG}
        ref={selectedOption === STATION_SLUG ? formRef : undefined}
        className={selectedOption === STATION_SLUG ? "form__selected" : undefined}
      >
        <SwimminginstationForm pools={stationPools} />
      </div>
    </FormTextProvider>
  );
};

export default Form;
