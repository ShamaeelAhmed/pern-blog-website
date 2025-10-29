import { blogBodyProviders } from "../constants/enums";
import { useEffect, useRef, useState } from "react";

const Section = ({ onChange, count, onFocus, type }) => {
  const [imageUrl, setImageUrl] = useState();
  const imgRef = useRef();

  useEffect(() => {
    console.log(imageUrl);
  }, [imageUrl]);

  useEffect(() => {
    if (type.type === blogBodyProviders.IMAGE && type.file) {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }

      const url = URL.createObjectURL(type.file);
      setImageUrl(url);
    }

    return () => {
      URL.revokeObjectURL(imageUrl);
    };
  }, [type.file, type.type]);
  return (
    <>
      {type.type === blogBodyProviders.SECTION ? (
        <section>
          <textarea
            name={`section${count[0]}`}
            placeholder="Write your message here..."
            onChange={onChange}
            onFocus={() => onFocus(count[0])}
          ></textarea>
        </section>
      ) : (
        imageUrl && (
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Section image"
            className="sectionImage"
            onClick={() => onFocus(count[0])}
          />
        )
      )}
    </>
  );
};

export default Section;
