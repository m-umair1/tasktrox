import "@/components/TestimonialCard/TestimonialCard.scss";
import Image from "next/image";
import VideoImg from "./khotiImg.png";
const TestimonialCard = ({ quote, name, role, image, isVideo }) => {
  return (
    <div
      className={`testimonial-card  ${
        isVideo ? "testimonial-card--video" : ""
      }`}
    >
      {isVideo ? (
        <>
          <div className="testimonial-card__video-header ">
            <Image
              src={image}
              alt={name}
              height={40}
              width={40}
              className="testimonial-card__avatar"
            />
            <div>
              <h4 className="testimonial-card__name">{name}</h4>
              <p className="testimonial-card__role">{role}</p>
            </div>
          </div>
          <Image
            src={VideoImg}
            alt="video preview"
            height={423}
            width={392}
            className="testimonial-card__video-img"
          />
          {/* <img
            src={image}
            alt="video preview"
            className="testimonial-card__video-img"
          /> */}
          <div className="testimonial-card__play-button">▶</div>
        </>
      ) : (
        <>
          <p className="testimonial-card__quote">“{quote}”</p>
          <div className="testimonial-card__footer">
            <Image
              src={image}
              alt={name}
              height={40}
              width={40}
              className="testimonial-card__avatar"
            />
            <div>
              <h4 className="testimonial-card__name">{name}</h4>
              <p className="testimonial-card__role">{role}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TestimonialCard;
