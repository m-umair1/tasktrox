import Image from "next/image";
import "./Card.scss"

const Card = (props) => {
    return ( 
        <div className="card">
            <div className="card__header">
                <Image
                    src={props.ImgUrl}
                    alt="card-img"
                    width={284}
                    height={164}
                
                />
            </div>
            <div className="card__body">
                <h3 className="card__body__heading heading-s">
                    {props.heading}
                </h3>
                <p className="card__body__text text-m">
                    {props.para}
                </p>
            </div>
        </div>
     );
}
 
export default Card;